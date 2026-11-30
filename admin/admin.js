const socket=io();
const $=id=>document.getElementById(id);
let pin='',quizId='',joinUrl='',currentQuestion=null,playerCount=0,finished=false;
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function toast(message){$('toast').textContent=message;$('toast').classList.remove('hidden');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>$('toast').classList.add('hidden'),2300);}
function copy(value){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>toast('Nusxalandi')).catch(()=>fallbackCopy(value));else fallbackCopy(value);}
function fallbackCopy(value){const field=document.createElement('textarea');field.value=value;document.body.appendChild(field);field.select();document.execCommand('copy');field.remove();toast('Nusxalandi');}
function selectScreen(id){['setup','dashboard','liveGame','final'].forEach(name=>$(name).classList.toggle('hidden',name!==id));window.scrollTo({top:0,behavior:'smooth'});}
function formatTime(ms){return `${(ms/1000).toFixed(1)}s`;}
function scoreColor(pts){
  if(pts>=80)return 'feed-excellent';
  if(pts>=50)return 'feed-good';
  if(pts>=20)return 'feed-average';
  return 'feed-weak';
}

async function loadQuizzes(){try{const response=await fetch('/api/quizzes');const quizzes=await response.json();$('quizSelect').innerHTML=quizzes.map(quiz=>`<option value="${escapeHtml(quiz.id)}">${escapeHtml(quiz.title)} · ${quiz.total} savol</option>`).join('');quizId=quizzes[0]?.id||'';$('quizDescription').textContent=quizzes[0]?.description||'';$('publishGame').disabled=!quizId;}catch{$('quizSelect').innerHTML='<option value="">Viktorinalar yuklanmadi</option>';$('setupError').textContent='Server bilan aloqa yo‘q. Sahifani yangilang.';$('setupError').classList.remove('hidden');}}
$('quizSelect').addEventListener('change',()=>{quizId=$('quizSelect').value;const option=$('quizSelect').selectedOptions[0];$('quizDescription').textContent=option?.textContent.split(' · ')[0]||'';$('publishGame').disabled=!quizId;});
$('publishGame').addEventListener('click',()=>{const button=$('publishGame');button.disabled=true;$('setupError').classList.add('hidden');socket.emit('host_create',{quizId},response=>{button.disabled=false;if(!response?.ok){$('setupError').textContent=response?.error||'Xona ochilmadi.';$('setupError').classList.remove('hidden');return;}pin=response.pin;quizId=response.quizId;joinUrl=response.joinUrl;$('roomPin').textContent=pin;$('roomPinSmall').textContent=pin;$('gameTitle').textContent=response.title;$('gameSubtitle').textContent=`${response.questions} savol · O‘yinchilar QR, havola yoki PIN bilan qo‘shilishi mumkin.`;$('joinLink').textContent=joinUrl;$('roomQr').src=`/api/qr?url=${encodeURIComponent(joinUrl)}`;$('livePin').textContent=pin;$('liveTitle').textContent=response.title;$('playerCount').textContent='0';$('startGame').disabled=true;$('startHint').textContent='Boshlash uchun kamida 1 o‘yinchi qo‘shilsin.';selectScreen('dashboard');});});
$('copyPin').addEventListener('click',()=>copy(pin));$('copyLink').addEventListener('click',()=>copy(joinUrl));
$('startGame').addEventListener('click',()=>{const button=$('startGame');button.disabled=true;socket.emit('host_start',{pin},response=>{if(!response?.ok){button.disabled=playerCount===0;toast(response?.error||'O‘yinni boshlash imkoni bo‘lmadi.');}});});
$('nextQuestion').addEventListener('click',()=>{const button=$('nextQuestion');button.disabled=true;socket.emit('host_next',{pin},response=>{if(!response?.ok){button.disabled=false;toast(response?.error||'Keyingi savolga o‘tib bo‘lmadi.');}});});

socket.on('room_update',data=>{playerCount=data.count;$('playerCount').textContent=String(data.count);$('startGame').disabled=data.count===0;$('startHint').textContent=data.count?`${data.count} o‘yinchi ulandi. Start berishga tayyor.`:'Boshlash uchun kamida 1 o‘yinchi qo‘shilsin.';const players=$('players');players.innerHTML=data.players?.length?data.players.map(player=>`<div class="player-row"><i>${escapeHtml(player.emoji)}</i><b>${escapeHtml(player.nickname)}</b></div>`).join(''):'<div class="empty"><span>♙</span><b>O‘yinchilar hali ulanmagan</b><small>QR, link yoki PIN‘ni ulashing.</small></div>';});

socket.on('countdown',data=>{$('roomState').textContent='O‘YIN BOSHLANMOQDA';$('countdownTitle').textContent=data.title;$('countdownNumber').textContent='3';$('countdownNumber').className='countdown-number pop';$('countdown').classList.remove('hidden');selectScreen('dashboard');});
socket.on('countdown_tick',data=>{if(data.seconds>0){$('countdownNumber').textContent=data.seconds;$('countdownNumber').className='countdown-number';void $('countdownNumber').offsetWidth;$('countdownNumber').className='countdown-number pop';}else $('countdown').classList.add('hidden');});

socket.on('question_started',data=>{
  currentQuestion=data;
  $('roomState').textContent='O‘YIN DAVOM ETMOQDA';
  $('questionNo').textContent=String(data.index+1);
  $('questionTotal').textContent=String(data.total);
  $('category').textContent=data.category.toUpperCase();
  $('questionTitle').textContent=data.title;
  $('scenario').textContent=data.scenario;
  $('answers').innerHTML=data.choices.map((answer,index)=>`<div class="answer-option" data-answer="${index}"><b>${'ABCD'[index]}</b>${escapeHtml(answer)}</div>`).join('');
  $('progress').textContent='Javoblar kutilmoqda...';
  $('reveal').classList.add('hidden');
  $('nextQuestion').classList.add('hidden');
  $('nextQuestion').disabled=false;
  $('answerFeed').innerHTML='<div class="feed-empty">Javoblar kutilmoqda...</div>';
  selectScreen('liveGame');
  socket.emit('host_standings',{pin});
});

socket.on('player_answered',data=>{
  if(data.questionIndex!==currentQuestion?.index)return;
  const feed=$('answerFeed');
  if(feed.querySelector('.feed-empty'))feed.innerHTML='';
  const cls=scoreColor(data.points);
  const choiceLetter=data.timedOut?'—':'ABCD'[data.choiceIndex];
  const item=document.createElement('div');
  item.className=`feed-item ${cls}`;
  item.innerHTML=`<div class="feed-player"><span class="feed-emoji">${escapeHtml(data.emoji)}</span><b>${escapeHtml(data.nickname)}</b></div><div class="feed-details"><span class="feed-choice">${choiceLetter}</span><span class="feed-delegate">${data.timedOut?'Vaqt tugadi':escapeHtml(data.ownerName)}</span><span class="feed-pts">+${data.points}</span></div><div class="feed-time">${formatTime(data.elapsedMs)}</div>`;
  feed.prepend(item);
});

socket.on('answer_progress',data=>{$('progress').textContent=`Javoblar: ${data.answered} / ${data.total} o‘yinchi`;});

socket.on('leaderboard',data=>{
  if(!data.standings)return;
  $('leaderboard').innerHTML=data.standings.slice(0,10).map(row=>`<div class="leader-row${row.rank<=3?' top-three':''}"><span class="leader-rank">${row.rank===1?'\u{1F3C6}':row.rank}</span><b>${escapeHtml(row.emoji)} ${escapeHtml(row.nickname)}</b><small>${row.score} ball</small></div>`).join('')||'<div class="empty"><small>Ishtirokchilar kutilmoqda.</small></div>';
});

socket.on('answer_result',data=>{
  const scores=data.choiceScores||[0,0,0,0];
  $('answers').querySelectorAll('[data-answer]').forEach(option=>{
    const index=Number(option.dataset.answer);
    const s=scores[index];
    if(index===data.bestIndex)option.classList.add('correct');
    else if(s>=40)option.classList.add('good');
    else if(s>=20)option.classList.add('average');
    else option.classList.add('wrong');
    const badge=document.createElement('span');
    badge.className='score-badge';
    badge.textContent=`${s}/60`;
    option.appendChild(badge);
  });
  $('progress').textContent=`Javoblar yakunlandi · ${data.results.filter(row=>row.points>=60).length}/${data.results.length} a‘lo qaror`;
  $('correctAnswer').innerHTML=`Eng yaxshi qaror: ${'ABCD'[data.bestIndex]} <span class="best-score">60/60</span> · Mas‘ul: ${escapeHtml(data.bestOwner)}${(data.altOwners||[]).length?` (yoki ${data.altOwners.map(n=>escapeHtml(n)).join(', ')})`:''}`;
  $('explanation').textContent=data.explanation;
  $('reveal').classList.remove('hidden');
  $('nextQuestion').textContent=currentQuestion.index===currentQuestion.total-1?'Yakuniy natijalar →':'Keyingi savol →';
  $('nextQuestion').classList.remove('hidden');
});

socket.on('game_finished',data=>{
  finished=true;$('roomState').textContent='YAKUNLANDI';
  const rows=data.standings||[];
  $('finalTitle').textContent=rows[0]?`${rows[0].nickname} g‘olib bo‘ldi!`:'O‘yin yakunlandi';
  $('winnerLine').textContent=rows[0]?`\u{1F3C6} ${rows[0].emoji} ${rows[0].nickname} · ${rows[0].score} ball`:'Natija yo‘q';
  $('finalBoard').innerHTML=rows.map(row=>`<div class="final-row${row.rank<=3?' top-rank':''}"><b>${row.rank}-o‘rin</b><span>${escapeHtml(row.emoji)} ${escapeHtml(row.nickname)}</span><span class="final-score">${row.score} ball</span><span class="final-time">${formatTime(row.answerTimeMs)}</span></div>`).join('');
  selectScreen('final');
});

$('newGame').addEventListener('click',()=>{pin='';joinUrl='';currentQuestion=null;playerCount=0;finished=false;selectScreen('setup');});
loadQuizzes();
socket.on('connect_error',()=>toast('Jonli server bilan aloqa uzildi.'));
