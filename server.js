const http = require('node:http');
const crypto = require('node:crypto');
const express = require('express');
const { Server } = require('socket.io');
const { Pool } = require('pg');
const QRCode = require('qrcode');
const { quizzes } = require('./questions');
const engine = require('./engine');

const PORT = Number(process.env.PORT || 3000);
const PLAYER_URL = String(process.env.PLAYER_URL || 'http://localhost:42037').replace(/\/+$/, '');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer, { cors: { origin: true, methods: ['GET', 'POST'] } });
const games = new Map();
const allowedEmojis = new Set(['😀','😎','🤩','🥳','😺','🐼','🦊','🐸','🐵','🦁','🐯','🐻','🐨','🐙','🦄','🐝','🦋','🐬','🦉','🐧','🍀','⭐','🔥','🎯','🚀','⚡','🎓','🎨','🎸','⚽','🏆','💎']);
const AUTO_NEXT_DELAY = 45000;   // natija oynasidan keyin avtomatik o‘tish (o‘yinchi "Keyingi" bosmasa)
const TIMEOUT_GRACE = 1500;      // tarmoq kechikishi uchun qo‘shimcha vaqt

app.use(express.json());
app.use(express.static('public'));
app.get('/api/qr', async (req, res) => {
  const link = String(req.query.url || '');
  if (!/^https?:\/\//i.test(link) || link.length > 700) return res.status(400).send('Invalid link');
  try {
    const svg = await QRCode.toString(link, { type: 'svg', width: 180, margin: 1, color: { dark: '#17243a', light: '#ffffff' } });
    res.type('image/svg+xml').set('Cache-Control', 'no-store').send(svg);
  } catch { res.status(500).send('QR generation failed'); }
});
app.get('/api/health', async (_req, res) => {
  try { await pool.query('SELECT 1'); res.json({ ok: true, service: 'bizneslab-live-quiz' }); }
  catch { res.status(503).json({ ok: false, service: 'database-unavailable' }); }
});
app.get('/api/quizzes', (_req, res) => res.json(quizzes.map(q => ({
  id: q.id, title: q.title, description: q.description, role: q.role, intro: q.intro,
  total: q.questions.length, minutes: q.minutes, questionSeconds: q.questionSeconds, teamSize: q.team.length
}))));

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS quiz_games (
      id UUID PRIMARY KEY, pin CHAR(6) NOT NULL, title TEXT NOT NULL, quiz_id TEXT NOT NULL DEFAULT 'learning-center',
      status TEXT NOT NULL CHECK (status IN ('lobby','active','finished')),
      current_question INTEGER NOT NULL DEFAULT -1, total_questions INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), started_at TIMESTAMPTZ, finished_at TIMESTAMPTZ
    );
    ALTER TABLE quiz_games ADD COLUMN IF NOT EXISTS quiz_id TEXT NOT NULL DEFAULT 'learning-center';
    CREATE INDEX IF NOT EXISTS quiz_games_pin_idx ON quiz_games(pin);
    CREATE TABLE IF NOT EXISTS quiz_questions (
      game_id UUID NOT NULL REFERENCES quiz_games(id) ON DELETE CASCADE,
      question_index INTEGER NOT NULL, title TEXT NOT NULL, scenario TEXT NOT NULL, category TEXT NOT NULL,
      choices JSONB NOT NULL, correct_index INTEGER NOT NULL, correct_owner TEXT NOT NULL,
      explanation TEXT NOT NULL, duration_seconds INTEGER NOT NULL,
      PRIMARY KEY(game_id, question_index)
    );
    ALTER TABLE quiz_questions ADD COLUMN IF NOT EXISTS choice_scores JSONB NOT NULL DEFAULT '[]';
    ALTER TABLE quiz_questions ADD COLUMN IF NOT EXISTS alt_owners JSONB NOT NULL DEFAULT '[]';
    CREATE TABLE IF NOT EXISTS quiz_players (
      id UUID PRIMARY KEY, game_id UUID NOT NULL REFERENCES quiz_games(id) ON DELETE CASCADE,
      nickname VARCHAR(24) NOT NULL, emoji TEXT NOT NULL DEFAULT '😀', score INTEGER NOT NULL DEFAULT 0,
      correct_count INTEGER NOT NULL DEFAULT 0, owner_correct_count INTEGER NOT NULL DEFAULT 0,
      answer_time_ms BIGINT NOT NULL DEFAULT 0, final_rank INTEGER,
      joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), UNIQUE(game_id, nickname)
    );
    ALTER TABLE quiz_players ADD COLUMN IF NOT EXISTS emoji TEXT NOT NULL DEFAULT '😀';
    ALTER TABLE quiz_players ADD COLUMN IF NOT EXISTS report JSONB;
    CREATE UNIQUE INDEX IF NOT EXISTS quiz_players_game_nickname_ci_idx ON quiz_players(game_id, lower(nickname));
    CREATE INDEX IF NOT EXISTS quiz_players_game_score_idx ON quiz_players(game_id, score DESC);
    CREATE TABLE IF NOT EXISTS quiz_answers (
      id BIGSERIAL PRIMARY KEY, game_id UUID NOT NULL REFERENCES quiz_games(id) ON DELETE CASCADE,
      player_id UUID NOT NULL REFERENCES quiz_players(id) ON DELETE CASCADE,
      question_index INTEGER NOT NULL, choice_index INTEGER, owner_name TEXT,
      decision_correct BOOLEAN NOT NULL, owner_correct BOOLEAN NOT NULL,
      elapsed_ms INTEGER NOT NULL, points INTEGER NOT NULL, answered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(player_id, question_index)
    );
    ALTER TABLE quiz_answers ADD COLUMN IF NOT EXISTS decision_points INTEGER NOT NULL DEFAULT 0;
    ALTER TABLE quiz_answers ADD COLUMN IF NOT EXISTS delegation_points INTEGER NOT NULL DEFAULT 0;
    ALTER TABLE quiz_answers ADD COLUMN IF NOT EXISTS speed_points INTEGER NOT NULL DEFAULT 0;
  `);
}

function makePin() { return String(crypto.randomInt(100000, 1000000)); }
async function uniquePin() {
  for (let attempt = 0; attempt < 20; attempt++) {
    const pin = makePin();
    const exists = await pool.query('SELECT 1 FROM quiz_games WHERE pin=$1 AND status <> $2 LIMIT 1', [pin, 'finished']);
    if (!exists.rowCount && !games.has(pin)) return pin;
  }
  throw new Error('Bo\'sh xona kodi topilmadi.');
}

function questionData(game, index, remainingSec) {
  const q = game.quiz.questions[index];
  return {
    index, total: game.quiz.questions.length, title: q.title, scenario: q.scenario, category: q.category,
    duration: remainingSec ?? q.duration, fullDuration: q.duration, choices: q.choiceObjs.map(c => c.text),
    quizTitle: game.quiz.title, role: game.quiz.role,
    team: game.quiz.team.map(({ name, role, tag, strength, weakness }) => ({ name, role, tag, strength, weakness }))
  };
}

function playerStatePayload(game, playerId) {
  const sim = game.sim.get(playerId);
  return { metrics: engine.publicMetrics(game.quiz, sim), problems: sim.problems.slice(-6), problemCount: sim.problems.length };
}

async function standings(gameId) {
  const result = await pool.query(`SELECT id, nickname, emoji, score, correct_count, owner_correct_count,
    answer_time_ms, joined_at FROM quiz_players WHERE game_id=$1
    ORDER BY score DESC, answer_time_ms ASC, correct_count DESC, owner_correct_count DESC, joined_at ASC, lower(nickname) ASC`, [gameId]);
  return result.rows.map((p, i) => ({ rank: i + 1, id: p.id, nickname: p.nickname, emoji: p.emoji, score: p.score,
    correct: p.correct_count, delegated: p.owner_correct_count, answerTimeMs: Number(p.answer_time_ms) }));
}

function emitToAdmin(game, event, data) { io.to(game.pin + ':host').emit(event, data); }
function sendStandings(game) { standings(game.id).then(rows => emitToAdmin(game, 'leaderboard', { standings: rows })).catch(console.error); }

function getPlayerSocket(game, playerId) {
  const player = game.players.get(playerId);
  if (!player || !player.socketId) return null;
  return io.sockets.sockets.get(player.socketId);
}

function emitPlayerProgress(game) {
  const progress = [...game.players.entries()].map(([id, p]) => {
    const state = game.playerState.get(id);
    return {
      playerId: id, nickname: p.nickname, emoji: p.emoji,
      currentQuestion: state ? state.questionIndex + 1 : 0,
      totalQuestions: game.quiz.questions.length,
      finished: game.playerFinished.has(id),
      connected: p.socketId != null
    };
  });
  emitToAdmin(game, 'player_progress', { players: progress, finished: game.playerFinished.size, total: game.players.size });
}

function clearPlayerTimers(state) {
  if (!state) return;
  clearTimeout(state.qTimer); clearTimeout(state.nextTimer);
  state.qTimer = null; state.nextTimer = null;
}

function sendQuestionToPlayer(game, playerId, questionIndex) {
  if (game.status !== 'active') return;
  clearPlayerTimers(game.playerState.get(playerId));
  if (questionIndex >= game.quiz.questions.length) {
    game.playerFinished.add(playerId);
    const sock = getPlayerSocket(game, playerId);
    if (sock) sock.emit('all_questions_done', { message: 'Barcha vaziyatlarni hal qildingiz! Yakuniy hisobot o‘yin tugagach chiqadi.', ...playerStatePayload(game, playerId) });
    emitPlayerProgress(game);
    checkAllFinished(game);
    return;
  }
  const q = game.quiz.questions[questionIndex];
  const state = { questionIndex, startedAt: Date.now(), answered: false, qTimer: null, nextTimer: null };
  state.qTimer = setTimeout(() => recordAnswer(game, playerId, { timedOut: true }).catch(console.error), q.duration * 1000 + TIMEOUT_GRACE);
  game.playerState.set(playerId, state);
  const sock = getPlayerSocket(game, playerId);
  if (sock) {
    sock.emit('player_state', playerStatePayload(game, playerId));
    sock.emit('question_started', questionData(game, questionIndex));
  }
  emitPlayerProgress(game);
}

// O'yin boshida har bir o'yinchiga umumiy vaziyat oynasi: o'yinchi o'zi "Boshlash"ni bosgach birinchi savol keladi.
function introData(game, playerId) {
  const q = game.quiz;
  return { title: game.title, role: q.role, intro: q.intro, description: q.description, total: q.questions.length,
    questionSeconds: q.questionSeconds,
    team: q.team.map(({ name, role, strength, weakness }) => ({ name, role, strength, weakness })),
    ...playerStatePayload(game, playerId) };
}

function sendIntro(game, playerId) {
  const sock = getPlayerSocket(game, playerId);
  if (!sock) return;
  sock.emit('player_state', playerStatePayload(game, playerId));
  sock.emit('game_intro', introData(game, playerId));
}

function advancePlayer(game, playerId) {
  const state = game.playerState.get(playerId);
  if (!state || !state.answered || state.advanced) return;
  state.advanced = true;
  sendQuestionToPlayer(game, playerId, state.questionIndex + 1);
}

// Javobni (yoki vaqt tugashini) baholaydi, saqlaydi va o‘yinchiga batafsil natija yuboradi.
async function recordAnswer(game, playerId, { choiceIndex = null, ownerName = null, timedOut = false }) {
  const state = game.playerState.get(playerId);
  if (!state || state.answered || game.status !== 'active') return { ok: false, error: 'Javobingiz qabul qilingan.' };
  state.answered = true;
  clearTimeout(state.qTimer);
  const questionIndex = state.questionIndex;
  const q = game.quiz.questions[questionIndex];
  const elapsed = Math.max(0, Math.min(q.duration * 1000, Date.now() - state.startedAt));
  const sim = game.sim.get(playerId);
  const r = engine.evaluate(game.quiz, q, sim, { choiceIndex, ownerName, elapsedMs: elapsed, timedOut });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`INSERT INTO quiz_answers(game_id,player_id,question_index,choice_index,owner_name,
      decision_correct,owner_correct,elapsed_ms,points,decision_points,delegation_points,speed_points)
      VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [game.id, playerId, questionIndex, timedOut ? null : choiceIndex, timedOut ? null : ownerName, r.decisionCorrect, r.ownerCorrect,
        elapsed, r.points, r.decisionPoints, r.delegationPoints, r.speedPoints]);
    await client.query(`UPDATE quiz_players SET score=score+$1, correct_count=correct_count+$2,
      owner_correct_count=owner_correct_count+$3, answer_time_ms=answer_time_ms+$4 WHERE id=$5`,
      [r.points, Number(r.decisionCorrect), Number(r.ownerCorrect), elapsed, playerId]);
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    console.error(error);
  } finally { client.release(); }

  const player = game.players.get(playerId);
  const sock = getPlayerSocket(game, playerId);
  if (sock) {
    sock.emit('answer_result', {
      questionIndex, timedOut, choiceIndex: timedOut ? null : choiceIndex, ownerName: timedOut ? null : ownerName,
      points: r.points, decisionPoints: r.decisionPoints, delegationPoints: r.delegationPoints, speedPoints: r.speedPoints,
      max: { decision: engine.DECISION_MAX, delegation: engine.DELEGATION_MAX, speed: engine.SPEED_MAX },
      elapsedMs: elapsed, fit: r.fit, bestIndex: q.correct, bestOwner: q.owner, altOwners: q.altOwners,
      choices: q.choiceObjs.map(c => ({ text: c.text, score: c.score, why: c.why })),
      ownerVerdict: r.ownerVerdict, deltas: r.deltas, newProblem: r.newProblem, resolved: r.resolved, lesson: q.lesson,
      isLast: questionIndex + 1 >= game.quiz.questions.length
    });
    sock.emit('player_state', playerStatePayload(game, playerId));
  }
  emitToAdmin(game, 'player_answered', {
    playerId, nickname: player?.nickname || '', emoji: player?.emoji || '',
    choiceIndex: timedOut ? null : choiceIndex, ownerName: timedOut ? '' : ownerName,
    decisionPoints: r.decisionPoints, delegationPoints: r.delegationPoints, points: r.points,
    elapsedMs: elapsed, questionIndex, timedOut
  });
  sendStandings(game);
  emitPlayerProgress(game);
  state.nextTimer = setTimeout(() => advancePlayer(game, playerId), AUTO_NEXT_DELAY);
  return { ok: true, points: r.points };
}

async function checkAllFinished(game) {
  if (game.status !== 'active') return;
  if (game.playerFinished.size >= game.players.size) await finishGame(game);
}

async function forceFinishGame(game) {
  if (!game || game.status !== 'active') return;
  for (const [playerId] of game.players) {
    if (game.playerFinished.has(playerId)) continue;
    const state = game.playerState.get(playerId);
    if (state && !state.answered) await recordAnswer(game, playerId, { timedOut: true }).catch(console.error);
  }
  await finishGame(game);
}

async function finishGame(game) {
  if (!game || game.status === 'finished') return;
  game.status = 'finished';
  if (game.masterTimer) clearTimeout(game.masterTimer);
  if (game.timerInterval) clearInterval(game.timerInterval);
  for (const state of game.playerState.values()) clearPlayerTimers(state);
  await pool.query('UPDATE quiz_games SET status=$1, finished_at=NOW() WHERE id=$2', ['finished', game.id]);
  const rows = await standings(game.id);
  game.reports = new Map();
  for (const row of rows) {
    const sim = game.sim.get(row.id);
    const report = sim ? { ...engine.buildReport(game.quiz, sim, row.score), rank: row.rank, players: rows.length } : null;
    if (report) game.reports.set(row.id, report);
    await pool.query('UPDATE quiz_players SET final_rank=$1, report=$2::jsonb WHERE id=$3', [row.rank, report ? JSON.stringify(report) : null, row.id]);
  }
  for (const [playerId] of game.players) {
    const sock = getPlayerSocket(game, playerId);
    if (sock && game.reports.has(playerId)) sock.emit('personal_report', game.reports.get(playerId));
  }
  io.to(game.pin).emit('game_finished', { standings: rows, pin: game.pin, title: game.title, total: game.quiz.questions.length });
}

function broadcastRoomUpdate(game) {
  io.to(game.pin).emit('room_update', {
    count: game.players.size,
    players: [...game.players.values()].map(p => ({ nickname: p.nickname, emoji: p.emoji, connected: p.socketId != null }))
  });
}

io.on('connection', socket => {
  socket.on('host_create', async (payload = {}, ack = () => {}) => {
    try {
      const quiz = quizzes.find(item => item.id === payload.quizId);
      if (!quiz) return ack({ ok: false, error: 'O\'yinni tanlang.' });
      const title = quiz.title;
      const pin = await uniquePin();
      const id = crypto.randomUUID();
      await pool.query('INSERT INTO quiz_games(id,pin,title,status,total_questions,quiz_id) VALUES($1,$2,$3,$4,$5,$6)', [id, pin, title, 'lobby', quiz.questions.length, quiz.id]);
      for (const [questionIndex, q] of quiz.questions.entries()) {
        await pool.query(`INSERT INTO quiz_questions(game_id,question_index,title,scenario,category,choices,correct_index,correct_owner,explanation,duration_seconds,choice_scores,alt_owners)
          VALUES($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11::jsonb,$12::jsonb)`, [id, questionIndex, q.title, q.scenario, q.category,
          JSON.stringify(q.choiceObjs.map(c => c.text)), q.correct, q.owner, q.lesson, q.duration,
          JSON.stringify(q.scores), JSON.stringify(q.altOwners)]);
      }
      const game = { id, pin, title, quiz, status: 'lobby', hostSocket: socket.id,
        players: new Map(), playerState: new Map(), playerFinished: new Set(), sim: new Map(), reports: new Map(),
        masterTimer: null, timerInterval: null, endTime: 0, duration: 0 };
      games.set(pin, game); socket.join(pin); socket.join(pin + ':host'); socket.data.hostPin = pin;
      ack({ ok: true, pin, title, quizId: quiz.id, questions: quiz.questions.length, minutes: quiz.minutes, joinUrl: `${PLAYER_URL}/?join=${pin}` });
      broadcastRoomUpdate(game);
    } catch (error) { console.error(error); ack({ ok: false, error: 'Xona ochilmadi.' }); }
  });

  socket.on('player_join', async (payload = {}, ack = () => {}) => {
    try {
      const pin = String(payload.pin || '').replace(/\D/g, '').slice(0, 6);
      const nickname = String(payload.nickname || '').trim().replace(/\s+/g, ' ').slice(0, 24);
      const emoji = allowedEmojis.has(payload.emoji) ? payload.emoji : '😀';
      if (!/^\d{6}$/.test(pin)) return ack({ ok: false, error: '6 xonali xona kodini kiriting.' });
      if (nickname.length < 2) return ack({ ok: false, error: 'Ism kamida 2 ta belgidan iborat bo\'lsin.' });
      const game = games.get(pin);
      if (!game || game.status !== 'lobby') return ack({ ok: false, error: 'Bu xona topilmadi yoki o\'yin boshlangan.' });
      const playerId = crypto.randomUUID();
      await pool.query('INSERT INTO quiz_players(id,game_id,nickname,emoji) VALUES($1,$2,$3,$4)', [playerId, game.id, nickname, emoji]);
      const player = { id: playerId, nickname, emoji, socketId: socket.id };
      game.players.set(playerId, player);
      game.sim.set(playerId, engine.initState(game.quiz));
      socket.join(pin); socket.data.playerId = playerId; socket.data.pin = pin;
      ack({ ok: true, playerId, nickname, emoji, pin, title: game.title, role: game.quiz.role, intro: game.quiz.intro, questions: game.quiz.questions.length, questionSeconds: game.quiz.questionSeconds });
      broadcastRoomUpdate(game);
    } catch (error) {
      if (error.code === '23505') return ack({ ok: false, code: 'nickname_taken', error: 'Bu nik band — boshqa nik tanlang.' });
      console.error(error); ack({ ok: false, error: 'Xonaga qo\'shilishda xatolik yuz berdi.' });
    }
  });

  socket.on('player_rejoin', async (payload = {}, ack = () => {}) => {
    try {
      const pin = String(payload.pin || '');
      const playerId = String(payload.playerId || '');
      const game = games.get(pin);
      if (!game || !game.players.has(playerId)) return ack({ ok: false, error: 'O\'yin topilmadi.' });
      const player = game.players.get(playerId);
      player.socketId = socket.id;
      socket.join(pin);
      socket.data.playerId = playerId;
      socket.data.pin = pin;
      const base = { ok: true, pin, title: game.title, nickname: player.nickname, emoji: player.emoji, role: game.quiz.role, intro: game.quiz.intro, questions: game.quiz.questions.length, questionSeconds: game.quiz.questionSeconds };

      if (game.status === 'lobby') {
        ack({ ...base, status: 'lobby' });
        broadcastRoomUpdate(game);
      } else if (game.status === 'active') {
        const score = await pool.query('SELECT score FROM quiz_players WHERE id=$1', [playerId]);
        ack({ ...base, status: 'active', score: Number(score.rows[0]?.score || 0) });
        socket.emit('player_state', playerStatePayload(game, playerId));
        if (game.playerFinished.has(playerId)) {
          socket.emit('all_questions_done', { message: 'Barcha vaziyatlarni hal qildingiz! Yakuniy hisobot o‘yin tugagach chiqadi.', ...playerStatePayload(game, playerId) });
        } else {
          const state = game.playerState.get(playerId);
          if (!state) sendIntro(game, playerId);
          else if (state.answered) advancePlayer(game, playerId);
          else {
            const q = game.quiz.questions[state.questionIndex];
            const remaining = q.duration * 1000 - (Date.now() - state.startedAt);
            if (remaining > 1000) socket.emit('question_started', questionData(game, state.questionIndex, Math.ceil(remaining / 1000)));
          }
        }
      } else if (game.status === 'finished') {
        const rows = await standings(game.id);
        ack({ ...base, status: 'finished' });
        if (game.reports.has(playerId)) socket.emit('personal_report', game.reports.get(playerId));
        socket.emit('game_finished', { standings: rows, pin: game.pin, title: game.title, total: game.quiz.questions.length });
      }
    } catch (error) { console.error(error); ack({ ok: false, error: 'Qayta ulanishda xatolik.' }); }
  });

  socket.on('host_start', (payload = {}, ack = () => {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (!game || game.hostSocket !== socket.id || game.status !== 'lobby') return ack({ ok: false, error: 'Xonani boshlash imkoni yo\'q.' });
    if (game.players.size === 0) return ack({ ok: false, error: 'Avval kamida bitta o\'yinchi qo\'shilsin.' });
    const gameDuration = Math.max(1, Math.min(120, Number(payload.duration) || game.quiz.minutes || 15));
    game.status = 'active';
    game.duration = gameDuration;
    game.endTime = Date.now() + gameDuration * 60000 + 3000;
    pool.query('UPDATE quiz_games SET status=$1, started_at=NOW() WHERE id=$2', ['active', game.id]).catch(console.error);
    ack({ ok: true, duration: gameDuration });

    io.to(pin).emit('countdown', { seconds: 3, title: game.title, totalQuestions: game.quiz.questions.length });
    setTimeout(() => io.to(pin).emit('countdown_tick', { seconds: 2 }), 1000);
    setTimeout(() => io.to(pin).emit('countdown_tick', { seconds: 1 }), 2000);
    setTimeout(() => {
      io.to(pin).emit('countdown_tick', { seconds: 0 });
      for (const [playerId] of game.players) sendIntro(game, playerId);
      emitPlayerProgress(game);
    }, 3000);

    game.masterTimer = setTimeout(() => { forceFinishGame(game).catch(console.error); }, gameDuration * 60000 + 3000);
    game.timerInterval = setInterval(() => {
      const remaining = Math.max(0, game.endTime - Date.now());
      io.to(pin).emit('game_timer', { remaining });
      if (remaining <= 0) clearInterval(game.timerInterval);
    }, 1000);
  });

  socket.on('host_add_time', (payload = {}, ack = () => {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (!game || game.hostSocket !== socket.id || game.status !== 'active') return ack({ ok: false });
    const addMinutes = Math.max(1, Math.min(30, Number(payload.minutes) || 2));
    game.endTime += addMinutes * 60000;
    if (game.masterTimer) clearTimeout(game.masterTimer);
    const remaining = Math.max(0, game.endTime - Date.now());
    game.masterTimer = setTimeout(() => { forceFinishGame(game).catch(console.error); }, remaining);
    ack({ ok: true, remaining });
    io.to(pin).emit('game_timer', { remaining });
  });

  socket.on('host_stop', (payload = {}, ack = () => {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (!game || game.hostSocket !== socket.id || game.status !== 'active') return ack({ ok: false });
    ack({ ok: true });
    forceFinishGame(game).catch(console.error);
  });

  socket.on('submit_answer', async (payload = {}, ack = () => {}) => {
    const game = games.get(socket.data.pin);
    const playerId = socket.data.playerId;
    if (!game || game.status !== 'active' || !game.players.has(playerId)) return ack({ ok: false, error: 'Hozir javob qabul qilinmayapti.' });
    const state = game.playerState.get(playerId);
    if (!state) return ack({ ok: false, error: 'Savol topilmadi.' });
    if (state.answered) return ack({ ok: false, error: 'Javobingiz qabul qilingan.' });
    const q = game.quiz.questions[state.questionIndex];
    const choiceIndex = Number(payload.choiceIndex);
    const ownerName = String(payload.ownerName || '');
    if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= q.choiceObjs.length || !game.quiz.teamMap[ownerName])
      return ack({ ok: false, error: 'Qaror va mas\'ul xodimni tanlang.' });
    try { ack(await recordAnswer(game, playerId, { choiceIndex, ownerName })); }
    catch (error) { console.error(error); ack({ ok: false, error: 'Javobni saqlashda xatolik.' }); }
  });

  socket.on('player_begin', (payload = {}, ack = () => {}) => {
    const game = games.get(socket.data.pin);
    const playerId = socket.data.playerId;
    if (typeof ack !== 'function') ack = () => {};
    if (!game || game.status !== 'active' || !game.players.has(playerId)) return ack({ ok: false, error: "O'yin hali boshlanmagan." });
    if (!game.playerState.has(playerId) && !game.playerFinished.has(playerId)) sendQuestionToPlayer(game, playerId, 0);
    ack({ ok: true });
  });

  socket.on('player_next', () => {
    const game = games.get(socket.data.pin);
    if (game && game.status === 'active') advancePlayer(game, socket.data.playerId);
  });

  socket.on('host_standings', (payload = {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (game && game.hostSocket === socket.id) sendStandings(game);
  });

  socket.on('display_join', (payload = {}, ack = () => {}) => {
    const pin = String(payload.pin || '').replace(/\D/g, '').slice(0, 6);
    const game = games.get(pin);
    if (!game) return ack({ ok: false, error: 'Bu xona topilmadi.' });
    socket.join(pin);
    socket.join(pin + ':host');
    socket.data.displayPin = pin;
    ack({ ok: true, pin, title: game.title, status: game.status,
      playerCount: game.players.size, joinUrl: `${PLAYER_URL}/?join=${pin}` });
    broadcastRoomUpdate(game);
    if (game.status === 'active') {
      emitPlayerProgress(game);
      sendStandings(game);
      socket.emit('game_timer', { remaining: Math.max(0, game.endTime - Date.now()) });
    } else if (game.status === 'finished') {
      standings(game.id).then(rows => socket.emit('game_finished', { standings: rows, pin, title: game.title, total: game.quiz.questions.length }));
    }
  });

  socket.on('disconnect', () => {
    const pin = socket.data.pin, playerId = socket.data.playerId;
    const game = games.get(pin);
    if (game && playerId) {
      const player = game.players.get(playerId);
      if (player && player.socketId === socket.id) {
        player.socketId = null;
        if (game.status === 'lobby') broadcastRoomUpdate(game);
      }
    }
  });
});

initDb().then(() => httpServer.listen(PORT, '0.0.0.0', () => console.log(`BiznesLab Live Quiz listening on ${PORT}`)))
  .catch(error => { console.error('Database initialization failed:', error); process.exit(1); });

process.on('SIGTERM', async () => { await pool.end(); process.exit(0); });
