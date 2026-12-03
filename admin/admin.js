const socket=io();
const $=id=>document.getElementById(id);
let pin='',quizId='',joinUrl='',playerCount=0,finished=false;
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function toast(message){$('toast').textContent=message;$('toast').classList.remove('hidden');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>$('toast').classList.add('hidden'),2300);}
function copy(value){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>toast('Nusxalandi')).catch(()=>fallbackCopy(value));else fallbackCopy(value);}
function fallbackCopy(value){const field=document.createElement('textarea');field.value=value;document.body.appendChild(field);field.select();document.execCommand('copy');field.remove();toast('Nusxalandi');}
function selectScreen(id){['setup','dashboard','liveGame','final'].forEach(name=>$(name).classList.toggle('hidden',name!==id));window.scrollTo({top:0,behavior:'smooth'});}
function formatTime(ms){return `${(ms/1000).toFixed(1)}s`;}
function formatClock(ms){const totalSec=Math.max(0,Math.ceil(ms/1000));const m=Math.floor(totalSec/60);const s=totalSec%60;return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}
function scoreColor(pts){
  if(pts>=80)return 'feed-excellent';
  if(pts>=50)return 'feed-good';
  if(pts>=20)return 'feed-average';
  return 'feed-weak';
}

let quizList=[];
function showQuizInfo(){const quiz=quizList.find(q=>q.id===quizId);if(!quiz){$('quizDescription').textContent='';return;}$('quizDescription').innerHTML=`<b>${escapeHtml(quiz.role)}</b> · ${quiz.total} vaziyat · har biriga ${quiz.questionSeconds} soniya · ${quiz.teamSize} kishilik jamoa · tavsiya: ${quiz.minutes} daqiqa<br>${escapeHtml(quiz.description)}`;$('gameDuration').value=quiz.minutes;}
async function loadQuizzes(){try{const response=await fetch('/api/quizzes');quizList=await response.json();$('quizSelect').innerHTML=quizList.map((quiz,i)=>`<option value="${escapeHtml(quiz.id)}">${i+1}. ${escapeHtml(quiz.title)}</option>`).join('');quizId=quizList[0]?.id||'';showQuizInfo();$('publishGame').disabled=!quizId;}catch{$('quizSelect').innerHTML='<option value="">O\'yinlar yuklanmadi</option>';$('setupError').textContent='Server bilan aloqa yo\'q. Sahifani yangilang.';$('setupError').classList.remove('hidden');}}
$('quizSelect').addEventListener('change',()=>{quizId=$('quizSelect').value;showQuizInfo();$('publishGame').disabled=!quizId;});
$('publishGame').addEventListener('click',()=>{const button=$('publishGame');button.disabled=true;$('setupError').classList.add('hidden');socket.emit('host_create',{quizId},response=>{button.disabled=false;if(!response?.ok){$('setupError').textContent=response?.error||'Xona ochilmadi.';$('setupError').classList.remove('hidden');return;}pin=response.pin;quizId=response.quizId;joinUrl=response.joinUrl;$('roomPin').textContent=pin;$('roomPinSmall').textContent=pin;$('gameTitle').textContent=response.title;$('gameSubtitle').textContent=`${response.questions} vaziyat · tavsiya etilgan vaqt ${response.minutes} daqiqa · Ekranda PIN va QR ko'rsatiladi.`;$('joinLink').textContent=joinUrl;const dl=$('displayLink');if(dl)dl.textContent=location.origin+'/?pin='+pin;$('livePin').textContent=pin;$('liveTitle').textContent=response.title;$('playerCount').textContent='0';$('startGame').disabled=true;$('startHint').textContent='Boshlash uchun kamida 1 o\'yinchi qo\'shilsin.';selectScreen('dashboard');});});
$('copyPin').addEventListener('click',()=>copy(pin));$('copyLink').addEventListener('click',()=>copy(joinUrl));

$('startGame').addEventListener('click',()=>{
  const button=$('startGame');button.disabled=true;
  const duration=Math.max(1,Math.min(120,Number($('gameDuration').value)||15));
  socket.emit('host_start',{pin,duration},response=>{
    if(!response?.ok){button.disabled=playerCount===0;toast(response?.error||'O\'yinni boshlash imkoni bo\'lmadi.');}
  });
});

$('addTime').addEventListener('click',()=>{
  socket.emit('host_add_time',{pin,minutes:2},response=>{
    if(response?.ok)toast('+2 daqiqa qo\'shildi');
    else toast('Vaqt qo\'shib bo\'lmadi');
  });
});

$('stopGame').addEventListener('click',()=>{
  if(!confirm('O\'yinni hozir to\'xtatmoqchimisiz? Barcha o\'yinchilar uchun o\'yin yakunlanadi.'))return;
  socket.emit('host_stop',{pin},response=>{
    if(!response?.ok)toast('O\'yinni to\'xtatib bo\'lmadi');
  });
});

socket.on('room_update',data=>{playerCount=data.count;$('playerCount').textContent=String(data.count);$('startGame').disabled=data.count===0;$('startHint').textContent=data.count?`${data.count} o'yinchi ulandi. Start berishga tayyor.`:'Boshlash uchun kamida 1 o\'yinchi qo\'shilsin.';const players=$('players');players.innerHTML=data.players?.length?data.players.map(player=>`<div class="player-row${player.connected===false?' disconnected':''}"><i>${escapeHtml(player.emoji)}</i><b>${escapeHtml(player.nickname)}</b>${player.connected===false?'<small class="dc-label">uzilgan</small>':''}</div>`).join(''):'<div class="empty"><span>♙</span><b>O\'yinchilar hali ulanmagan</b><small>QR, link yoki PIN\'ni ulashing.</small></div>';});

socket.on('countdown',data=>{$('roomState').textContent='O\'YIN BOSHLANMOQDA';$('countdownTitle').textContent=data.title;$('countdownNumber').textContent='3';$('countdownNumber').className='countdown-number pop';$('countdown').classList.remove('hidden');selectScreen('dashboard');});
socket.on('countdown_tick',data=>{if(data.seconds>0){$('countdownNumber').textContent=data.seconds;$('countdownNumber').className='countdown-number';void $('countdownNumber').offsetWidth;$('countdownNumber').className='countdown-number pop';}else{$('countdown').classList.add('hidden');$('roomState').textContent='O\'YIN DAVOM ETMOQDA';selectScreen('liveGame');socket.emit('host_standings',{pin});}});

socket.on('game_timer',data=>{
  $('gameTimer').textContent=formatClock(data.remaining);
  $('gameTimer').classList.toggle('timer-urgent',data.remaining<60000);
});

socket.on('player_progress',data=>{
  $('progressSummary').innerHTML=`<span class="progress-stat">${data.finished} / ${data.total} tugatdi</span>`;
  $('playerProgressGrid').innerHTML=data.players.map(p=>{
    const pct=Math.round(p.currentQuestion/p.totalQuestions*100);
    const statusCls=p.finished?'pp-done':p.connected?'pp-active':'pp-offline';
    const statusText=p.finished?'Tugatdi':p.connected?(p.currentQuestion?`${p.currentQuestion}/${p.totalQuestions} savol`:'Tanishmoqda'):'Uzilgan';
    return `<div class="pp-row ${statusCls}"><span class="pp-emoji">${escapeHtml(p.emoji)}</span><b class="pp-name">${escapeHtml(p.nickname)}</b><div class="pp-bar"><i style="width:${pct}%"></i></div><span class="pp-status">${statusText}</span></div>`;
  }).join('')||'<div class="feed-empty">O\'yinchilar kutilmoqda...</div>';
});

socket.on('player_answered',data=>{
  const feed=$('answerFeed');
  if(feed.querySelector('.feed-empty'))feed.innerHTML='';
  const cls=scoreColor(data.points);
  const choiceLetter=data.timedOut?'—':'ABCD'[data.choiceIndex];
  const item=document.createElement('div');
  item.className=`feed-item ${cls}`;
  item.innerHTML=`<div class="feed-player"><span class="feed-emoji">${escapeHtml(data.emoji)}</span><b>${escapeHtml(data.nickname)}</b></div><div class="feed-details"><span class="feed-qnum">S${data.questionIndex+1}</span><span class="feed-choice">${choiceLetter}</span><span class="feed-delegate">${data.timedOut?'Vaqt tugadi':escapeHtml(data.ownerName)}</span><span class="feed-pts">+${data.points}</span></div><div class="feed-time">${formatTime(data.elapsedMs)}</div>`;
  feed.prepend(item);
});

socket.on('leaderboard',data=>{
  if(!data.standings)return;
  $('leaderboard').innerHTML=data.standings.slice(0,10).map(row=>`<div class="leader-row${row.rank<=3?' top-three':''}"><span class="leader-rank">${row.rank===1?'\u{1F3C6}':row.rank}</span><b>${escapeHtml(row.emoji)} ${escapeHtml(row.nickname)}</b><small>${row.score} ball</small></div>`).join('')||'<div class="empty"><small>Ishtirokchilar kutilmoqda.</small></div>';
});

socket.on('game_finished',data=>{
  finished=true;$('roomState').textContent='YAKUNLANDI';
  const rows=data.standings||[];
  $('finalTitle').textContent=rows[0]?`${rows[0].nickname} g'olib bo'ldi!`:'O\'yin yakunlandi';
  const p1=rows[0],p2=rows[1],p3=rows[2];
  $('ap1Emoji').textContent=p1?.emoji||'';$('ap1Name').textContent=p1?escapeHtml(p1.nickname):'—';$('ap1Score').textContent=p1?`${p1.score} ball`:'';
  $('ap2Emoji').textContent=p2?.emoji||'';$('ap2Name').textContent=p2?escapeHtml(p2.nickname):'—';$('ap2Score').textContent=p2?`${p2.score} ball`:'';
  $('ap3Emoji').textContent=p3?.emoji||'';$('ap3Name').textContent=p3?escapeHtml(p3.nickname):'—';$('ap3Score').textContent=p3?`${p3.score} ball`:'';
  $('adminPodium').style.display=rows.length>=2?'':'none';
  $('finalBoard').innerHTML=rows.map(row=>`<div class="final-row${row.rank<=3?' top-rank':''}"><b>${row.rank}-o'rin</b><span>${escapeHtml(row.emoji)} ${escapeHtml(row.nickname)}</span><span class="final-score">${row.score} ball</span><span class="final-time">${formatTime(row.answerTimeMs)}</span></div>`).join('');
  selectScreen('final');
});

$('newGame').addEventListener('click',()=>{pin='';joinUrl='';playerCount=0;finished=false;selectScreen('setup');});
loadQuizzes();
socket.on('connect_error',()=>toast('Jonli server bilan aloqa uzildi.'));
