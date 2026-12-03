// Simulyatsiya dvigateli: KPI ko‘rsatkichlari, delegatsiya, tezlik bonusi,
// yangi muammolar va o‘yinchining shaxsiy yakuniy hisoboti.

const DECISION_MAX = 60;
const DELEGATION_MAX = 30;
const SPEED_MAX = 10;
const QUESTION_MAX = DECISION_MAX + DELEGATION_MAX + SPEED_MAX;

// Qaror sifatiga qarab "eng yaxshi qaror ta’siri" (impact) qanchalik amalga oshadi.
// Zaif qarorlar ta’sirni teskari tomonga buradi — vaziyat yomonlashadi.
function impactFactor(score) {
  if (score >= 55) return 1;
  if (score >= 40) return 0.55;
  if (score >= 25) return 0.15;
  if (score >= 15) return -0.35;
  return -0.75;
}

function prepareQuiz(quiz) {
  quiz.metricMap = Object.fromEntries(quiz.metrics.map(m => [m.k, m]));
  quiz.teamMap = Object.fromEntries(quiz.team.map(p => [p.name, p]));
  quiz.questions.forEach(q => {
    q.choiceObjs = q.choices.map(([text, score, why, fx]) => ({ text, score, why, fx: fx || {} }));
    q.scores = q.choiceObjs.map(c => c.score);
    q.correct = q.scores.indexOf(Math.max(...q.scores));
    q.altOwners = q.alt || [];
    q.duration = q.duration || quiz.questionSeconds;
    for (const name of [q.owner, ...q.altOwners]) {
      if (!quiz.teamMap[name]) throw new Error(`${quiz.id}: "${q.title}" savolida noma’lum xodim ${name}`);
    }
  });
  return quiz;
}

function roundTo(value, dec = 0) {
  const p = 10 ** dec;
  return Math.round(value * p) / p;
}

function clampMetric(m, value) {
  let v = value;
  if (m.min != null) v = Math.max(m.min, v);
  if (m.max != null) v = Math.min(m.max, v);
  return roundTo(v, m.dec || 0);
}

function initState(quiz) {
  return {
    metrics: Object.fromEntries(quiz.metrics.map(m => [m.k, m.start])),
    problems: [...(quiz.startProblems || [])],
    answers: []
  };
}

function publicMetrics(quiz, state) {
  return quiz.metrics.map(m => ({ k: m.k, label: m.label, unit: m.unit || '', dir: m.dir, start: m.start, value: state.metrics[m.k], dec: m.dec || 0 }));
}

function addTo(target, source, mult = 1) {
  for (const [k, v] of Object.entries(source || {})) target[k] = (target[k] || 0) + v * mult;
}

function evaluate(quiz, q, state, { choiceIndex, ownerName, elapsedMs, timedOut }) {
  const choice = timedOut ? null : q.choiceObjs[choiceIndex];
  const fit = timedOut ? 0 : ownerName === q.owner ? 2 : q.altOwners.includes(ownerName) ? 1 : 0;
  const decisionPoints = choice ? choice.score : 0;
  const delegationPoints = fit === 2 ? DELEGATION_MAX : fit === 1 ? Math.round(DELEGATION_MAX / 2) : 0;
  const speedPoints = !timedOut && decisionPoints >= 40 && fit > 0
    ? Math.max(0, Math.round(SPEED_MAX * (1 - elapsedMs / (q.duration * 1000))))
    : 0;
  const points = decisionPoints + delegationPoints + speedPoints;

  // Ko‘rsatkichlarga ta’sir
  const raw = {};
  if (timedOut) {
    addTo(raw, q.impact, -0.5);
    addTo(raw, quiz.timeoutPenalty);
  } else {
    addTo(raw, q.impact, impactFactor(choice.score));
    addTo(raw, choice.fx);
    const keep = fit === 2 ? 1 : fit === 1 ? 0.6 : 0;
    for (const k of Object.keys(raw)) {
      const m = quiz.metricMap[k];
      if (m && raw[k] * m.dir > 0) raw[k] *= keep; // faqat ijobiy ta’sir delegatsiyaga bog‘liq
    }
    if (fit === 0) addTo(raw, quiz.wrongPenalty);
  }

  const deltas = [];
  for (const [k, change] of Object.entries(raw)) {
    const m = quiz.metricMap[k];
    if (!m || !change) continue;
    const from = state.metrics[k];
    const to = clampMetric(m, from + change);
    if (to !== from) {
      state.metrics[k] = to;
      deltas.push({ k, label: m.label, unit: m.unit || '', dir: m.dir, dec: m.dec || 0, from, to });
    }
  }

  let newProblem = null;
  if (timedOut) newProblem = `${q.fallout} (qaror vaqtida qabul qilinmadi)`;
  else if (fit === 0) newProblem = `${q.fallout} — vazifa ${ownerName}ga noto‘g‘ri topshirildi`;
  else if (decisionPoints < 25) newProblem = q.fallout;
  if (newProblem) state.problems.push(newProblem);

  let resolved = null;
  if (!timedOut && decisionPoints >= 55 && fit === 2 && state.problems.length > (quiz.startProblems || []).length) {
    resolved = state.problems.splice((quiz.startProblems || []).length, 1)[0];
  }

  const best = quiz.teamMap[q.owner];
  const picked = quiz.teamMap[ownerName];
  let ownerVerdict;
  if (timedOut) ownerVerdict = `Vazifa hech kimga topshirilmadi. Eng mos mas’ul — ${best.name} (${best.role}).`;
  else if (fit === 2) ownerVerdict = `${picked.name} — to‘g‘ri mas’ul. Kuchli tomoni (${picked.strength}) aynan shu vazifaga kerak edi.`;
  else if (fit === 1) ownerVerdict = `${picked.name} qisman mos: ish yarim bajariladi, natija sekinroq. Eng mos mas’ul — ${best.name} (${best.role}).`;
  else ownerVerdict = `${picked.name}: ${picked.misfit} Eng mos mas’ul — ${best.name} (${best.role}).`;

  state.answers.push({
    qi: quiz.questions.indexOf(q), title: q.title, choiceIndex: timedOut ? null : choiceIndex,
    choiceText: choice ? choice.text : null, owner: timedOut ? null : ownerName,
    decisionPoints, delegationPoints, speedPoints, points, fit, timedOut: Boolean(timedOut)
  });

  return {
    decisionPoints, delegationPoints, speedPoints, points, fit, deltas, newProblem, resolved, ownerVerdict,
    decisionCorrect: choiceIndex === q.correct && !timedOut, ownerCorrect: fit === 2
  };
}

function levelLabel(ratio) {
  if (ratio >= 0.8) return 'Yuqori';
  if (ratio >= 0.55) return 'O‘rta';
  if (ratio >= 0.3) return 'Boshlang‘ich';
  return 'Past';
}

function buildReport(quiz, state, totalScore) {
  const n = quiz.questions.length;
  const max = n * QUESTION_MAX;
  const byQ = new Map(state.answers.map(a => [a.qi, a]));
  const all = quiz.questions.map((q, qi) => byQ.get(qi) || { qi, title: q.title, points: 0, missing: true, decisionPoints: 0, delegationPoints: 0 });

  const comps = (quiz.competencies || []).map(name => {
    const qs = quiz.questions.map((q, qi) => ({ q, qi })).filter(({ q }) => (q.skills || []).includes(name));
    if (!qs.length) return null;
    const got = qs.reduce((s, { qi }) => s + all[qi].points, 0);
    const ratio = got / (qs.length * QUESTION_MAX);
    return { name, ratio: roundTo(ratio, 2), level: levelLabel(ratio) };
  }).filter(Boolean);
  const delegRatio = all.reduce((s, a) => s + a.delegationPoints, 0) / (n * DELEGATION_MAX);
  comps.push({ name: 'Delegatsiya', ratio: roundTo(delegRatio, 2), level: levelLabel(delegRatio) });
  const decRatio = all.reduce((s, a) => s + a.decisionPoints, 0) / (n * DECISION_MAX);
  comps.push({ name: 'Qaror sifati', ratio: roundTo(decRatio, 2), level: levelLabel(decRatio) });

  const sorted = [...comps].sort((a, b) => b.ratio - a.ratio);
  const answered = state.answers.filter(a => !a.timedOut);
  const bestAns = [...answered].sort((a, b) => b.points - a.points)[0] || null;
  const worstAns = [...all].sort((a, b) => a.points - b.points)[0] || null;
  const worstQ = worstAns ? quiz.questions[worstAns.qi] : null;

  const ratio = max ? totalScore / max : 0;
  const verdict = (quiz.verdicts || []).find(([min]) => ratio >= min) || [0, 'Yakunlandi', ''];
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];

  return {
    quizTitle: quiz.title,
    score: totalScore, max, percent: Math.round(ratio * 100),
    verdictTitle: verdict[1], verdictText: verdict[2],
    competencies: comps,
    best: bestAns ? { title: bestAns.title, choice: bestAns.choiceText, owner: bestAns.owner, points: bestAns.points } : null,
    worst: worstAns ? {
      title: worstAns.title, choice: worstAns.choiceText || null, missing: Boolean(worstAns.missing || worstAns.timedOut),
      points: worstAns.points, better: worstQ.choiceObjs[worstQ.correct].text, betterOwner: worstQ.owner, lesson: worstQ.lesson
    } : null,
    strength: strongest ? { name: strongest.name, text: (quiz.strengthTips || {})[strongest.name] || `Bu yo‘nalishda qarorlaringiz barqaror va asosli.` } : null,
    develop: weakest ? { name: weakest.name, text: (quiz.tips || {})[weakest.name] || 'Bu yo‘nalish bo‘yicha amaliy keyslarni ko‘proq tahlil qiling.' } : null,
    answered: answered.length, total: n,
    correctDecisions: answered.filter(a => a.choiceIndex === quiz.questions[a.qi].correct).length,
    correctOwners: answered.filter(a => a.fit === 2).length,
    metrics: publicMetrics(quiz, state),
    derived: quiz.derive ? quiz.derive(state.metrics) : [],
    problems: state.problems.slice(-8)
  };
}

module.exports = { prepareQuiz, initState, evaluate, buildReport, publicMetrics, QUESTION_MAX, DECISION_MAX, DELEGATION_MAX, SPEED_MAX };
