const socket=io();
const $=id=>document.getElementById(id);
let pin='',connected=false;
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(m){$('toast').textContent=m;$('toast').classList.remove('hidden');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.add('hidden'),2500);}
function showScreen(id){['connectScreen','lobbyScreen','gameScreen','finalScreen'].forEach(s=>$(s).classList.toggle('hidden',s!==id));}
function formatTime(ms){return `${(ms/1000).toFixed(1)}s`;}
function formatClock(ms){const t=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(t/60),s=t%60;return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}

$('displayPin').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);$('connectError').classList.add('hidden');});
$('connectBtn').addEventListener('click',doConnect);
$('displayPin').addEventListener('keydown',e=>{if(e.key==='Enter')doConnect();});

function doConnect(){
  const val=$('displayPin').value;
  if(!/^\d{6}$/.test(val)){$('connectError').textContent='6 xonali PIN kiriting.';$('connectError').classList.remove('hidden');return;}
  $('connectBtn').disabled=true;
  socket.emit('display_join',{pin:val},res=>{
    $('connectBtn').disabled=false;
    if(!res?.ok){$('connectError').textContent=res?.error||'Ulanib bo\'lmadi.';$('connectError').classList.remove('hidden');return;}
    pin=res.pin;connected=true;
    $('displayStatus').innerHTML='<span class="online"><i></i> ULANGAN · PIN '+pin+'</span>';
    $('lobbyTitle').textContent=res.title;
    $('gameTitle').textContent=res.title;
    $('lobbyPin').textContent=pin;
    $('lobbyUrl').textContent=res.joinUrl;
    $('lobbyQr').src=`/api/qr?url=${encodeURIComponent(res.joinUrl)}`;
    if(res.status==='active')showScreen('gameScreen');
    else if(res.status==='finished')showScreen('finalScreen');
    else showScreen('lobbyScreen');
  });
}

const urlPin=new URL(location.href).searchParams.get('pin');
if(urlPin&&/^\d{6}$/.test(urlPin)){$('displayPin').value=urlPin;setTimeout(doConnect,300);}

socket.on('room_update',data=>{
  if(!connected)return;
  $('lobbyCount').textContent=String(data.count);
  $('lobbyPlayers').innerHTML=(data.players||[]).map(p=>
    `<div class="lobby-player-chip${p.connected===false?' dc':''}"><span class="lp-emoji">${escapeHtml(p.emoji)}</span><span class="lp-name">${escapeHtml(p.nickname)}</span></div>`
  ).join('')||'<div class="lobby-empty">O\'yinchilar kutilmoqda...</div>';
});

socket.on('countdown',data=>{
  $('countdownTitle').textContent=data.title;
  $('countdownNumber').textContent='3';
  $('countdownNumber').className='countdown-number pop';
  $('countdown').classList.remove('hidden');
  $('gameTitle').textContent=data.title;
});
socket.on('countdown_tick',data=>{
  if(data.seconds>0){$('countdownNumber').textContent=data.seconds;$('countdownNumber').className='countdown-number';void $('countdownNumber').offsetWidth;$('countdownNumber').className='countdown-number pop';}
  else{$('countdown').classList.add('hidden');showScreen('gameScreen');}
});

socket.on('game_timer',data=>{
  $('displayTimer').textContent=formatClock(data.remaining);
  $('displayTimer').classList.toggle('timer-urgent',data.remaining<60000);
});

socket.on('player_progress',data=>{
  $('displayProgressSummary').innerHTML=`<span class="dp-stat">${data.finished} / ${data.total} tugatdi</span>`;
  $('displayProgressGrid').innerHTML=data.players.map(p=>{
    const pct=Math.round(p.currentQuestion/p.totalQuestions*100);
    const cls=p.finished?'dp-done':p.connected?'dp-active':'dp-offline';
    const txt=p.finished?'Tugatdi':p.connected?(p.currentQuestion?`${p.currentQuestion}/${p.totalQuestions}`:'Tanishmoqda'):'Uzilgan';
    return `<div class="dp-row ${cls}"><span class="dp-emoji">${escapeHtml(p.emoji)}</span><b class="dp-name">${escapeHtml(p.nickname)}</b><div class="dp-bar"><i style="width:${pct}%"></i></div><span class="dp-status">${txt}</span></div>`;
  }).join('')||'<div class="lobby-empty">O\'yinchilar kutilmoqda...</div>';
});

socket.on('leaderboard',data=>{
  if(!data.standings)return;
  $('displayLeaderboard').innerHTML=data.standings.slice(0,15).map(r=>
    `<div class="dl-row${r.rank<=3?' dl-top':''}"><span class="dl-rank">${r.rank===1?'🏆':r.rank}</span><span class="dl-player">${escapeHtml(r.emoji)} ${escapeHtml(r.nickname)}</span><b class="dl-score">${r.score}</b></div>`
  ).join('')||'<div class="lobby-empty">Reyting kutilmoqda...</div>';
});

socket.on('game_finished',data=>{
  const rows=data.standings||[];
  $('displayFinalTitle').textContent=rows[0]?`${rows[0].nickname} g'olib bo'ldi!`:'O\'yin yakunlandi';
  $('displayFinalSub').textContent=`${data.title} · ${rows.length} nafar ishtirokchi`;
  const p1=rows[0],p2=rows[1],p3=rows[2];
  $('dp1Emoji').textContent=p1?.emoji||'';$('dp1Name').textContent=p1?escapeHtml(p1.nickname):'—';$('dp1Score').textContent=p1?`${p1.score} ball`:'';
  $('dp2Emoji').textContent=p2?.emoji||'';$('dp2Name').textContent=p2?escapeHtml(p2.nickname):'—';$('dp2Score').textContent=p2?`${p2.score} ball`:'';
  $('dp3Emoji').textContent=p3?.emoji||'';$('dp3Name').textContent=p3?escapeHtml(p3.nickname):'—';$('dp3Score').textContent=p3?`${p3.score} ball`:'';
  $('displayPodium').style.display=rows.length>=2?'':'none';
  $('displayFinalBoard').innerHTML=rows.map(r=>
    `<div class="df-row${r.rank<=3?' df-top':''}"><span class="df-rank">${r.rank}</span><span class="df-player">${escapeHtml(r.emoji)} ${escapeHtml(r.nickname)}</span><b class="df-score">${r.score} ball</b><span class="df-time">${formatTime(r.answerTimeMs)}</span></div>`
  ).join('');
  showScreen('finalScreen');
});

socket.on('connect',()=>{if(pin&&connected){socket.emit('display_join',{pin},res=>{if(!res?.ok){connected=false;showScreen('connectScreen');toast('Qayta ulaning.');}});}});
socket.on('connect_error',()=>toast('Server bilan aloqa uzildi.'));
