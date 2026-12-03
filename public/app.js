const socket=io();
const $=id=>document.getElementById(id);
const screens=['home','playerWait','intro','play','final'];
const emojiOptions=['😀','😎','🤩','🥳','😺','🐼','🦊','🐸','🐵','🦁','🐯','🐻','🐨','🐙','🦄','🐝','🦋','🐬','🦉','🐧','🍀','⭐','🔥','🎯','🚀','⚡','🎓','🎨','🎸','⚽','🏆','💎'];
let pin='',playerId='',nickname='',emoji='😀',selectedEmoji='😀',question=null,selectedChoice=null,selectedOwner='',answered=false,gameActive=false;
let score=0,qDeadline=0,qTick=null,lastReport=null,totalQuestions=10;

function showScreen(id){screens.forEach(screen=>$(screen).classList.toggle('hidden',screen!==id));window.scrollTo({top:0,behavior:'smooth'});}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function toast(message){$('toast').textContent=message;$('toast').classList.remove('hidden');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>$('toast').classList.add('hidden'),2600);}
function formatTime(ms){return `${(ms/1000).toFixed(1)}s`;}
function formatClock(ms){const t=Math.max(0,Math.ceil(ms/1000));return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;}
function clearError(){$('homeError').classList.add('hidden');}
function setError(message){$('homeError').textContent=message;$('homeError').classList.remove('hidden');}

// ── ko‘rsatkichlarni formatlash ──
function fmt(value,m){
  const v=Number(value);const unit=m.unit||'';
  const num=Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:m.dec||0});
  if(unit==='$')return `${v<0?'−':''}$${num}`;
  if(unit==='%')return `${v<0?'−':''}${num}%`;
  if(unit==='idx')return `${num}/100`;
  return `${v<0?'−':''}${num}${unit?' '+unit:''}`;
}
function deltaText(m,from,to){const d=to-from;const sign=d>0?'+':d<0?'−':'';const abs=Math.abs(d).toLocaleString('en-US',{maximumFractionDigits:m.dec||0});const u=m.unit==='$'?'$':m.unit==='%'?' p.p.':m.unit==='idx'?'':m.unit?' '+m.unit:'';return m.unit==='$'?`${sign}$${abs}`:`${sign}${abs}${u}`;}
function isGood(m,from,to){return (to-from)*m.dir>0;}
function trendCls(m,from,to){if(to===from||!m.dir)return '';return isGood(m,from,to)?'up':'down';}

function renderState(state){
  if(!state)return;
  $('kpiList').innerHTML=state.metrics.map(m=>{
    const change=m.value-m.start;const good=change*m.dir>0;const cls=trendCls(m,m.start,m.value);
    const bar=(m.unit==='idx'||m.unit==='%')?`<div class="kpi-bar"><i style="width:${Math.max(0,Math.min(100,m.value))}%" class="${m.dir<0?(m.value>60?'bad':m.value>35?'mid':'ok'):(m.value>=60?'ok':m.value>=35?'mid':'bad')}"></i></div>`:'';
    return `<div class="kpi"><div class="kpi-row"><span>${escapeHtml(m.label)}</span><b>${escapeHtml(fmt(m.value,m))}</b></div>${bar}${change?`<small class="kpi-change ${cls}">${!m.dir?'•':good?'▲':'▼'} ${escapeHtml(deltaText(m,m.start,m.value))} boshidan</small>`:''}</div>`;
  }).join('');
  $('problemCount').textContent=String(state.problemCount??state.problems.length);
  $('problemList').innerHTML=state.problems.length?state.problems.slice().reverse().map(p=>`<li>${escapeHtml(p)}</li>`).join(''):'<li class="none">Faol muammo yo‘q</li>';
}

window.addEventListener('beforeunload',event=>{if(pin&&playerId&&gameActive){event.preventDefault();event.returnValue='';}});

function applyBrief(r){
  if(r.role){$('waitRole').textContent=`Sizning rolingiz: ${r.role}`;$('kpiRole').textContent=r.role;}
  if(r.intro){$('waitIntro').textContent=r.intro;$('waitBrief').classList.remove('hidden');}
  if(r.questionSeconds)$('waitSeconds').textContent=r.questionSeconds;
  if(r.questions)totalQuestions=r.questions;
}

socket.on('connect',()=>{
  if(!(pin&&playerId))return;
  socket.emit('player_rejoin',{pin,playerId},response=>{
    if(!response?.ok){toast('O\'yin bilan aloqa uzildi.');showScreen('home');return;}
    nickname=response.nickname;emoji=response.emoji;applyBrief(response);
    $('playerAvatar').textContent=emoji;$('playerName').textContent=nickname;$('playerRoom').textContent=`Xona ${pin}`;
    if(response.status==='lobby'){
      $('waitPin').textContent=pin;$('waitAvatar').textContent=emoji;
      $('waitIdentity').textContent=`${emoji} ${nickname} · ${response.title}`;
      showScreen('playerWait');
    } else if(response.status==='active'){
      gameActive=true;score=response.score||0;$('myScore').textContent=String(score);showScreen('play');
    }
  });
});

$('emojiPicker').innerHTML=emojiOptions.map(value=>`<button class="emoji-option${value===selectedEmoji?' selected':''}" type="button" role="radio" aria-label="${value}" aria-checked="${value===selectedEmoji}" data-emoji="${value}">${value}</button>`).join('');
$('emojiPicker').addEventListener('click',event=>{const button=event.target.closest('[data-emoji]');if(!button)return;selectedEmoji=button.dataset.emoji;document.querySelectorAll('.emoji-option').forEach(item=>{const active=item===button;item.classList.toggle('selected',active);item.setAttribute('aria-checked',String(active));});});
$('joinPin').addEventListener('input',event=>{event.target.value=event.target.value.replace(/\D/g,'').slice(0,6);clearError();});
$('nickname').addEventListener('input',clearError);

function join(){
  clearError();$('joinGame').disabled=true;
  socket.emit('player_join',{pin:$('joinPin').value,nickname:$('nickname').value,emoji:selectedEmoji},response=>{
    $('joinGame').disabled=false;
    if(!response?.ok){setError(response?.error||'Xonaga kirib bo\'lmadi.');if(response?.code==='nickname_taken')$('nickname').focus();return;}
    pin=response.pin;playerId=response.playerId;nickname=response.nickname;emoji=response.emoji;applyBrief(response);
    $('waitPin').textContent=pin;$('waitAvatar').textContent=emoji;$('waitIdentity').textContent=`${emoji} ${nickname} · ${response.title}`;
    $('playerAvatar').textContent=emoji;$('playerName').textContent=nickname;$('playerRoom').textContent=`Xona ${pin}`;
    history.replaceState({},'',`/?join=${pin}`);showScreen('playerWait');
  });
}
$('joinGame').addEventListener('click',join);
$('nickname').addEventListener('keydown',event=>{if(event.key==='Enter')join();});

socket.on('room_update',data=>{$('waitCount').textContent=`${data.count} o'yinchi`;$('waitPlayers').innerHTML=(data.players||[]).map(person=>`<div class="wait-player-chip${person.connected===false?' disconnected':''}"><span>${escapeHtml(person.emoji)}</span><span>${escapeHtml(person.nickname)}</span></div>`).join('');});
socket.on('countdown',data=>{gameActive=true;$('countdownTitle').textContent=data.title;$('countdownNumber').textContent='3';$('countdownNumber').className='countdown-number pop';$('countdown').classList.remove('hidden');});
socket.on('countdown_tick',data=>{const element=$('countdownNumber');if(data.seconds>0){element.textContent=data.seconds;element.className='countdown-number';void element.offsetWidth;element.className='countdown-number pop';}else $('countdown').classList.add('hidden');});
socket.on('game_timer',data=>{$('gameClock').textContent=formatClock(data.remaining);$('gameClock').classList.toggle('urgent',data.remaining<60000);});
socket.on('player_state',renderState);

// ── o'yin boshidagi umumiy holat oynasi ──
socket.on('game_intro',d=>{
  gameActive=true;$('countdown').classList.add('hidden');
  $('introTitle').textContent=d.title;$('introRole').textContent=d.role||'';$('introText').textContent=d.intro||d.description||'';
  $('introSeconds').textContent=d.questionSeconds||60;$('introTotal').textContent=d.total;totalQuestions=d.total;
  $('introKpis').innerHTML=(d.metrics||[]).map(m=>`<div class="intro-kpi"><span>${escapeHtml(m.label)}</span><b>${escapeHtml(fmt(m.value,m))}</b></div>`).join('');
  $('introProblems').innerHTML=(d.problems||[]).length?d.problems.map(p=>`<li>${escapeHtml(p)}</li>`).join(''):'<li class="none">Hozircha muammo yo‘q</li>';
  $('introTeam').innerHTML=(d.team||[]).map(t=>`<div class="intro-member"><b>${escapeHtml(t.name)}</b><span>${escapeHtml(t.role)}</span>${t.strength?`<small class="team-trait plus">+ ${escapeHtml(t.strength)}</small>`:''}${t.weakness?`<small class="team-trait minus">− ${escapeHtml(t.weakness)}</small>`:''}</div>`).join('');
  $('beginGame').disabled=false;showScreen('intro');
});
$('beginGame').addEventListener('click',()=>{
  $('beginGame').disabled=true;
  socket.emit('player_begin',{},r=>{if(!r?.ok){$('beginGame').disabled=false;toast(r?.error||'Boshlab bo‘lmadi.');}});
});

// ── savol taymeri ──
function tickQuestion(){
  if(!question)return;
  const left=Math.max(0,qDeadline-Date.now());const full=(question.fullDuration||question.duration)*1000;
  $('qTimerText').textContent=String(Math.ceil(left/1000));
  $('qArc').style.strokeDashoffset=String(276.5*(1-left/full));
  $('qTimer').classList.toggle('warn',left<15000&&left>0);
  $('qTimer').classList.toggle('over',left<=0);
  if(left<=0&&!answered){answered=true;lockAnswer();clearInterval(qTick);$('answerNotice').className='answer-notice score-wrong';$('answerNotice').innerHTML='⏰ Vaqt tugadi — qaror qabul qilinmadi. Natija hisoblanmoqda...';$('answerNotice').classList.remove('hidden');}
}

socket.on('question_started',data=>{
  question=data;selectedChoice=null;selectedOwner='';answered=false;totalQuestions=data.total;
  $('countdown').classList.add('hidden');
  $('questionTitle').textContent=data.title;
  $('questionScenario').textContent=data.scenario;
  $('questionCategory').textContent=data.category.toUpperCase();
  $('questionIndex').textContent=`${String(data.index+1).padStart(2,'0')} / ${data.total}`;
  $('playProgressLabel').textContent=`BOSQICH ${String(data.index+1).padStart(2,'0')} / ${data.total}`;
  $('playProgress').style.width=`${(data.index)/data.total*100}%`;
  if(data.role)$('kpiRole').textContent=data.role;
  $('answerChoices').innerHTML=data.choices.map((text,index)=>`<button type="button" class="answer-choice" data-index="${index}"><span class="letter">${'ABCD'[index]}</span><span class="choice-text">${escapeHtml(text)}</span></button>`).join('');
  $('teamGrid').innerHTML=data.team.map(p=>`<button type="button" class="team-card" data-name="${escapeHtml(p.name)}"><div class="team-card-name">${escapeHtml(p.name)}</div><div class="team-card-role">${escapeHtml(p.role)}</div><div class="team-trait plus">+ ${escapeHtml(p.strength||p.tag)}</div>${p.weakness?`<div class="team-trait minus">− ${escapeHtml(p.weakness)}</div>`:''}</button>`).join('');
  document.querySelectorAll('.answer-choice').forEach(option=>option.addEventListener('click',()=>pickChoice(Number(option.dataset.index))));
  document.querySelectorAll('.team-card').forEach(card=>card.addEventListener('click',()=>{if(answered)return;selectedOwner=card.dataset.name;document.querySelectorAll('.team-card').forEach(el=>el.classList.toggle('selected',el===card));checkReady();}));
  $('submitAnswer').classList.remove('hidden');$('submitAnswer').disabled=true;
  $('answerNotice').classList.add('hidden');$('roundResult').classList.add('hidden');$('roundResult').innerHTML='';
  $('questionCard').classList.remove('done');
  qDeadline=Date.now()+data.duration*1000;clearInterval(qTick);qTick=setInterval(tickQuestion,250);tickQuestion();
  showScreen('play');
});

function pickChoice(index){if(answered||!question)return;selectedChoice=index;document.querySelectorAll('.answer-choice').forEach(el=>el.classList.toggle('selected',Number(el.dataset.index)===index));checkReady();}
function checkReady(){$('submitAnswer').disabled=selectedChoice===null||!selectedOwner||answered;}
function lockAnswer(){$('submitAnswer').disabled=true;document.querySelectorAll('.answer-choice,.team-card').forEach(el=>el.disabled=true);}

document.addEventListener('keydown',event=>{
  if($('play').classList.contains('hidden')||event.target.tagName==='INPUT')return;
  const i='abcd'.indexOf(event.key.toLowerCase());
  if(i>=0&&!answered&&question&&i<question.choices.length)pickChoice(i);
});

$('submitAnswer').addEventListener('click',()=>{
  if(answered||selectedChoice===null||!selectedOwner)return;
  answered=true;lockAnswer();clearInterval(qTick);
  $('answerNotice').className='answer-notice';$('answerNotice').textContent='Qaror tahlil qilinmoqda...';$('answerNotice').classList.remove('hidden');
  socket.emit('submit_answer',{choiceIndex:selectedChoice,ownerName:selectedOwner},response=>{if(!response?.ok&&response?.error)toast(response.error);});
});

function verdict(points,max){const r=points/max;if(r>=.9)return['A\'lo','ok'];if(r>=.6)return['Yaxshi','ok'];if(r>=.35)return['Qisman','mid'];if(r>0)return['Zaif','bad'];return['Noto\'g\'ri','bad'];}

socket.on('answer_result',data=>{
  clearInterval(qTick);answered=true;lockAnswer();
  score+=data.points;$('myScore').textContent=String(score);
  $('playProgress').style.width=`${(data.questionIndex+1)/totalQuestions*100}%`;
  $('answerNotice').classList.add('hidden');$('submitAnswer').classList.add('hidden');$('questionCard').classList.add('done');
  document.querySelectorAll('.answer-choice').forEach((el,i)=>{const s=data.choices[i].score;el.classList.add(i===data.bestIndex?'correct':s>=40?'good':s>=20?'average':'incorrect');});
  document.querySelectorAll('.team-card').forEach(card=>{const n=card.dataset.name;if(n===data.bestOwner)card.classList.add('best-owner');else if((data.altOwners||[]).includes(n))card.classList.add('alt-owner');});
  const [dv,dc]=verdict(data.decisionPoints,data.max.decision);
  const fitText=data.timedOut?['Topshirilmadi','bad']:data.fit===2?['To\'g\'ri mas\'ul','ok']:data.fit===1?['Qisman mos','mid']:['Noto\'g\'ri odam','bad'];
  const late=data.timedOut?`<div class="r-time bad">⏰ Vaqt tugadi — qaror qabul qilinmadi. Muammo kuchaydi.</div>`:`<div class="r-time">⏱ ${formatTime(data.elapsedMs)} da javob berdingiz${data.speedPoints?` · tezlik bonusi +${data.speedPoints}`:''}</div>`;
  const chosen=data.choiceIndex!=null?data.choices[data.choiceIndex]:null;const best=data.choices[data.bestIndex];
  const deltas=(data.deltas||[]).map(d=>{const m={unit:d.unit,dec:d.dec,dir:d.dir};return `<span class="chip ${trendCls(m,d.from,d.to)}">${escapeHtml(d.label)} ${escapeHtml(deltaText(m,d.from,d.to))}</span>`;}).join('');
  $('roundResult').innerHTML=`
    <div class="r-top"><div><span class="eyebrow">⏰ NATIJA</span><h3>+${data.points} ball</h3></div>
      <div class="r-break"><span class="${dc}">Qaror <b>${data.decisionPoints}/${data.max.decision}</b></span><span class="${fitText[1]}">Delegatsiya <b>${data.delegationPoints}/${data.max.delegation}</b></span><span class="${data.speedPoints?'ok':''}">Tezlik <b>${data.speedPoints}/${data.max.speed}</b></span></div></div>
    ${late}
    <div class="r-row ${dc}"><i></i><div><b>Qaror: ${dv}.</b> ${chosen?`<span class="muted">Siz: ${'ABCD'[data.choiceIndex]}) ${escapeHtml(chosen.text)}</span><br>${escapeHtml(chosen.why)}`:''}${data.choiceIndex!==data.bestIndex?`<div class="best-line">✔ Eng yaxshi: ${'ABCD'[data.bestIndex]}) ${escapeHtml(best.text)}<br><span class="muted">${escapeHtml(best.why)}</span></div>`:''}</div></div>
    <div class="r-row ${fitText[1]}"><i></i><div><b>Delegatsiya: ${fitText[0]}.</b> ${escapeHtml(data.ownerVerdict)}</div></div>
    ${data.newProblem?`<div class="r-row bad"><i></i><div><b>⚠️ Yangi muammo:</b> ${escapeHtml(data.newProblem)}</div></div>`:''}
    ${data.resolved?`<div class="r-row ok"><i></i><div><b>✅ Hal bo‘ldi:</b> ${escapeHtml(data.resolved)}</div></div>`:''}
    ${deltas?`<div class="r-deltas"><span class="eyebrow">📈 KO'RSATKICHLAR</span><div>${deltas}</div></div>`:''}
    <div class="r-lesson">💡 <b>Saboq:</b> ${escapeHtml(data.lesson)}</div>
    <details class="r-all"><summary>Barcha variantlar tahlili</summary>${data.choices.map((c,i)=>`<p><b>${'ABCD'[i]}) ${c.score}/60</b> — ${escapeHtml(c.text)}<br><span class="muted">${escapeHtml(c.why)}</span></p>`).join('')}</details>
    <button id="nextQuestion" class="primary wide">${data.isLast?'Yakunlash':'Keyingi vaziyat'} <b>→</b></button>
    <small class="auto-hint">45 soniyadan keyin avtomatik davom etadi.</small>`;
  $('roundResult').classList.remove('hidden');
  $('nextQuestion').addEventListener('click',()=>{$('nextQuestion').disabled=true;socket.emit('player_next');});
  $('roundResult').scrollIntoView({behavior:'smooth',block:'start'});
});

socket.on('all_questions_done',data=>{
  clearInterval(qTick);question=null;renderState(data);
  $('roundResult').classList.add('hidden');$('submitAnswer').classList.add('hidden');
  $('questionCard').classList.add('done');
  $('questionTitle').textContent='Barcha vaziyatlarni hal qildingiz!';
  $('questionScenario').textContent=data.message;
  $('answerChoices').innerHTML='';$('teamGrid').innerHTML='';
  $('qTimerText').textContent='✓';$('qArc').style.strokeDashoffset='0';
  $('playProgress').style.width='100%';
  $('answerNotice').className='answer-notice score-excellent';$('answerNotice').innerHTML='✓ Boshqa o‘yinchilar tugatishini yoki umumiy vaqt tugashini kuting.';$('answerNotice').classList.remove('hidden');
  showScreen('play');
});

socket.on('personal_report',report=>{lastReport=report;renderReport(report);});

function renderReport(r){
  const lvlCls=l=>l==='Yuqori'?'ok':l==='Past'?'bad':'mid';
  $('reportCard').innerHTML=`
    <div class="rep-hero"><div><span class="eyebrow">SHAXSIY HISOBOT · ${escapeHtml(r.quizTitle)}</span><h1>${escapeHtml(r.verdictTitle)}</h1><p>${escapeHtml(r.verdictText)}</p></div>
      <div class="rep-score"><b>${r.score}</b><span>/ ${r.max} ball</span><small>${r.percent}% · ${r.rank}-o‘rin (${r.players} ta o‘yinchidan)</small></div></div>
    <div class="rep-grid">
      <div class="rep-box"><span class="eyebrow">KOMPETENSIYALAR</span>${r.competencies.map(c=>`<div class="comp"><div class="kpi-row"><span>${escapeHtml(c.name)}</span><b class="${lvlCls(c.level)}">${escapeHtml(c.level)} · ${Math.round(c.ratio*100)}%</b></div><div class="kpi-bar"><i class="${lvlCls(c.level)}" style="width:${Math.round(c.ratio*100)}%"></i></div></div>`).join('')}
        <p class="muted small">To‘g‘ri qarorlar: ${r.correctDecisions}/${r.total} · To‘g‘ri delegatsiya: ${r.correctOwners}/${r.total} · Javob berilgan: ${r.answered}/${r.total}</p></div>
      <div class="rep-box"><span class="eyebrow">BIZNES NATIJASI</span><table class="rep-table">${r.metrics.map(m=>`<tr><td>${escapeHtml(m.label)}</td><td>${escapeHtml(fmt(m.start,m))}</td><td>→</td><td class="${({up:'ok',down:'bad'})[trendCls(m,m.start,m.value)]||''}"><b>${escapeHtml(fmt(m.value,m))}</b></td></tr>`).join('')}${(r.derived||[]).map(([k,v])=>`<tr class="derived"><td colspan="2">${escapeHtml(k)}</td><td></td><td><b>${escapeHtml(v)}</b></td></tr>`).join('')}</table></div>
    </div>
    <div class="rep-grid three">
      ${r.best?`<div class="rep-note ok"><span class="eyebrow">🏅 ENG TO‘G‘RI QAROR</span><b>${escapeHtml(r.best.title)}</b><p>${escapeHtml(r.best.choice||'')} → ${escapeHtml(r.best.owner||'')} (+${r.best.points})</p></div>`:''}
      ${r.worst?`<div class="rep-note bad"><span class="eyebrow">⚠️ ENG KATTA XATO</span><b>${escapeHtml(r.worst.title)}</b><p>${r.worst.missing?'Qaror qabul qilinmadi.':escapeHtml(r.worst.choice||'')+'.'} To‘g‘risi: ${escapeHtml(r.worst.better)} → ${escapeHtml(r.worst.betterOwner)}.</p></div>`:''}
      ${r.strength?`<div class="rep-note ok"><span class="eyebrow">💪 KUCHLI TOMONINGIZ</span><b>${escapeHtml(r.strength.name)}</b><p>${escapeHtml(r.strength.text)}</p></div>`:''}
      ${r.develop?`<div class="rep-note mid"><span class="eyebrow">🎯 RIVOJLANTIRISH KERAK</span><b>${escapeHtml(r.develop.name)}</b><p>${escapeHtml(r.develop.text)}</p></div>`:''}
    </div>
    ${r.problems?.length?`<details class="r-all"><summary>Hal qilinmay qolgan muammolar (${r.problems.length})</summary><ul>${r.problems.map(p=>`<li>${escapeHtml(p)}</li>`).join('')}</ul></details>`:''}`;
  $('reportCard').classList.remove('hidden');
}

socket.on('game_finished',data=>{gameActive=false;clearInterval(qTick);renderFinal(data);showScreen('final');});

function renderFinal(data){
  const rows=data.standings||[];const winner=rows[0];const total=data.total||totalQuestions;
  $('finalTitle').textContent=winner?`${winner.nickname} g'olib bo'ldi!`:'O\'yin yakunlandi';
  $('finalSubtitle').textContent=`${data.title} · ${rows.length} nafar ishtirokchi · PIN ${data.pin}`;
  [1,2,3].forEach(n=>{const p=rows[n-1];$(`p${n}Emoji`).textContent=p?.emoji||'';$(`p${n}Name`).textContent=p?p.nickname:'—';$(`p${n}Score`).textContent=p?`${p.score} ball`:'';});
  $('podium').style.display=rows.length>=2?'':'none';
  $('finalRows').innerHTML=rows.map(row=>`<tr class="${row.rank===1?'winner-row':''}${row.id===playerId?' me-row':''}"><td>${row.rank}-o'rin</td><td>${escapeHtml(row.emoji)} ${escapeHtml(row.nickname)}</td><td><b>${row.score}</b></td><td>${row.correct}/${total}</td><td>${formatTime(row.answerTimeMs)}</td></tr>`).join('');
  if(lastReport)renderReport(lastReport);
}

function prefillPin(){const value=new URL(location.href).searchParams.get('join');if(value&&/^\d{6}$/.test(value))$('joinPin').value=value;}
prefillPin();
socket.on('connect_error',()=>toast('Aloqa uzildi. Qayta ulanmoqda...'));
