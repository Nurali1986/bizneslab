const socket=io();
const $=id=>document.getElementById(id);
const screens=['home','playerWait','play','final'];
const emojiOptions=['😀','😎','🤩','🥳','😺','🐼','🦊','🐸','🐵','🦁','🐯','🐻','🐨','🐙','🦄','🐝','🦋','🐬','🦉','🐧','🍀','⭐','🔥','🎯','🚀','⚡','🎓','🎨','🎸','⚽','🏆','💎'];
let pin='',playerId='',nickname='',emoji='😀',selectedEmoji='😀',question=null,selectedChoice=null,selectedOwner='',answered=false,secondsLeft=30,timerLoop=null,gameActive=false;

function showScreen(id){screens.forEach(screen=>$(screen).classList.toggle('hidden',screen!==id));window.scrollTo({top:0,behavior:'smooth'});}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function toast(message){$('toast').textContent=message;$('toast').classList.remove('hidden');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>$('toast').classList.add('hidden'),2600);}
function formatTime(ms){return `${(ms/1000).toFixed(1)}s`;}
function clearError(){$('homeError').classList.add('hidden');}
function setError(message){$('homeError').textContent=message;$('homeError').classList.remove('hidden');}

window.addEventListener('beforeunload',event=>{
  if(pin&&playerId){event.preventDefault();event.returnValue='';}
});

socket.on('connect',()=>{
  if(pin&&playerId){
    socket.emit('player_rejoin',{pin,playerId},response=>{
      if(!response?.ok){toast('O\'yin bilan aloqa uzildi.');showScreen('home');return;}
      nickname=response.nickname;emoji=response.emoji;
      $('playerAvatar').textContent=emoji;$('playerName').textContent=nickname;$('playerRoom').textContent=`Xona ${pin}`;
      if(response.status==='lobby'){
        $('waitPin').textContent=pin;$('waitAvatar').textContent=emoji;
        $('waitIdentity').textContent=`${emoji} ${nickname} · ${response.title}`;
        $('waitTitle').textContent='O\'yin boshlanishini kuting';
        showScreen('playerWait');
      } else if(response.status==='active'){
        gameActive=true;
        if(response.score)$('myScore').textContent=String(response.score);
        showScreen('play');
      }
    });
  }
});

$('emojiPicker').innerHTML=emojiOptions.map(value=>`<button class="emoji-option${value===selectedEmoji?' selected':''}" type="button" role="radio" aria-label="${value}" aria-checked="${value===selectedEmoji}" data-emoji="${value}">${value}</button>`).join('');
$('emojiPicker').addEventListener('click',event=>{const button=event.target.closest('[data-emoji]');if(!button)return;selectedEmoji=button.dataset.emoji;document.querySelectorAll('.emoji-option').forEach(item=>{const active=item===button;item.classList.toggle('selected',active);item.setAttribute('aria-checked',String(active));});});
$('joinPin').addEventListener('input',event=>{event.target.value=event.target.value.replace(/\D/g,'').slice(0,6);clearError();});
$('nickname').addEventListener('input',clearError);

function join(){clearError();$('joinGame').disabled=true;socket.emit('player_join',{pin:$('joinPin').value,nickname:$('nickname').value,emoji:selectedEmoji},response=>{$('joinGame').disabled=false;if(!response?.ok){setError(response?.error||'Xonaga kirib bo\'lmadi.');if(response?.code==='nickname_taken')$('nickname').focus();return;}pin=response.pin;playerId=response.playerId;nickname=response.nickname;emoji=response.emoji;$('waitPin').textContent=pin;$('waitAvatar').textContent=emoji;$('waitIdentity').textContent=`${emoji} ${nickname} · ${response.title}`;$('playerAvatar').textContent=emoji;$('playerName').textContent=nickname;$('playerRoom').textContent=`Xona ${pin}`;$('waitTitle').textContent='O\'yin boshlanishini kuting';history.replaceState({},'',`/?join=${pin}`);showScreen('playerWait');});}
$('joinGame').addEventListener('click',join);
$('nickname').addEventListener('keydown',event=>{if(event.key==='Enter')join();});

socket.on('room_update',data=>{$('waitCount').textContent=`${data.count} o'yinchi`;$('waitPlayers').innerHTML=(data.players||[]).map(person=>`<div class="wait-player-chip${person.connected===false?' disconnected':''}"><span>${escapeHtml(person.emoji)}</span><span>${escapeHtml(person.nickname)}</span></div>`).join('');});
socket.on('countdown',data=>{gameActive=true;$('countdownTitle').textContent=data.title;$('countdownNumber').textContent='3';$('countdownNumber').className='countdown-number pop';$('countdown').classList.remove('hidden');});
socket.on('countdown_tick',data=>{const element=$('countdownNumber');if(data.seconds>0){element.textContent=data.seconds;element.className='countdown-number';void element.offsetWidth;element.className='countdown-number pop';}else $('countdown').classList.add('hidden');});

socket.on('question_started',data=>{
  question=data;selectedChoice=null;selectedOwner='';answered=false;secondsLeft=data.duration;
  $('countdown').classList.add('hidden');
  $('questionTitle').textContent=data.title;
  $('questionScenario').textContent=data.scenario;
  $('questionCategory').textContent=data.category.toUpperCase();
  $('questionIndex').textContent=`${String(data.index+1).padStart(2,'0')} / ${data.total}`;
  $('playProgressLabel').textContent=`BOSQICH ${String(data.index+1).padStart(2,'0')} / ${data.total}`;
  $('playProgress').style.width=`${(data.index+1)/data.total*100}%`;

  $('answerChoices').innerHTML=data.choices.map((text,index)=>`<label class="answer-choice" data-index="${index}"><input type="radio" name="choice"><span class="letter">${'ABCD'[index]}</span><span>${escapeHtml(text)}</span></label>`).join('');

  $('teamGrid').innerHTML=data.team.map(person=>`<div class="team-card" data-name="${escapeHtml(person.name)}"><div class="team-card-name">${escapeHtml(person.name)}</div><div class="team-card-role">${escapeHtml(person.role)}</div><div class="team-card-tag">${escapeHtml(person.tag)}</div></div>`).join('');

  document.querySelectorAll('.answer-choice').forEach(option=>option.addEventListener('click',()=>{
    if(answered)return;
    selectedChoice=Number(option.dataset.index);
    document.querySelectorAll('.answer-choice').forEach(el=>el.classList.toggle('selected',el===option));
    checkReady();
  }));

  document.querySelectorAll('.team-card').forEach(card=>card.addEventListener('click',()=>{
    if(answered)return;
    selectedOwner=card.dataset.name;
    document.querySelectorAll('.team-card').forEach(el=>el.classList.toggle('selected',el===card));
    checkReady();
  }));

  $('submitAnswer').disabled=true;
  $('answerNotice').classList.add('hidden');
  $('roundResult').classList.add('hidden');
  $('timer').classList.remove('urgent');
  $('timerBar').style.width='100%';
  showScreen('play');

  clearInterval(timerLoop);
  const end=Date.now()+data.duration*1000;
  timerLoop=setInterval(()=>{
    secondsLeft=Math.max(0,Math.ceil((end-Date.now())/1000));
    $('timer').querySelector('b').textContent=secondsLeft;
    $('timer').classList.toggle('urgent',secondsLeft<=7);
    $('timerBar').style.width=`${secondsLeft/data.duration*100}%`;
    if(secondsLeft===0){clearInterval(timerLoop);if(!answered){answered=true;lockAnswer();}}
  },200);
});

function checkReady(){$('submitAnswer').disabled=selectedChoice===null||!selectedOwner||answered||secondsLeft<=0;}

function lockAnswer(){$('submitAnswer').disabled=true;document.querySelectorAll('.answer-choice').forEach(option=>option.style.pointerEvents='none');document.querySelectorAll('.team-card').forEach(card=>card.style.pointerEvents='none');}

$('submitAnswer').addEventListener('click',()=>{
  if(answered||selectedChoice===null||!selectedOwner)return;
  answered=true;lockAnswer();
  socket.emit('submit_answer',{choiceIndex:selectedChoice,ownerName:selectedOwner},response=>{
    if(!response?.ok){if(response?.error)toast(response.error);return;}
    $('answerNotice').innerHTML=`<span class="notice-score">+${response.points} ball</span> Javobingiz qabul qilindi.`;
    $('answerNotice').classList.remove('hidden','bad');
  });
});

socket.on('answer_received',result=>{
  $('answerNotice').innerHTML=`<span class="notice-score">+${result.points} ball</span> Javobingiz qabul qilindi.`;
  $('answerNotice').classList.remove('hidden','bad');
  $('myScore').textContent=Number($('myScore').textContent)+result.points;
});

function scoreLabel(pts){
  if(pts>=60)return {text:'A\'lo qaror!',cls:'score-excellent'};
  if(pts>=40)return {text:'Yaxshi qaror',cls:'score-good'};
  if(pts>=20)return {text:'O\'rtacha qaror',cls:'score-average'};
  if(pts>0)return {text:'Zaif qaror',cls:'score-weak'};
  return {text:'Noto\'g\'ri qaror',cls:'score-wrong'};
}
function delegateLabel(pts){
  if(pts>=40)return {text:'To\'g\'ri mas\'ul!',cls:'score-excellent'};
  if(pts>=20)return {text:'Qisman to\'g\'ri',cls:'score-average'};
  return {text:'Noto\'g\'ri mas\'ul',cls:'score-wrong'};
}

socket.on('answer_result',data=>{
  clearInterval(timerLoop);
  const mine=data.results.find(result=>result.playerId===playerId);
  const best=data.bestIndex;
  const scores=data.choiceScores||[0,0,0,0];

  $('answerChoices').querySelectorAll('.answer-choice').forEach((item,index)=>{
    const s=scores[index];
    if(index===best)item.classList.add('correct');
    else if(s>=40)item.classList.add('good');
    else if(s>=20)item.classList.add('average');
    else item.classList.add('incorrect');
    const badge=document.createElement('span');
    badge.className='choice-score';
    badge.textContent=`${s}/60`;
    item.appendChild(badge);
  });

  document.querySelectorAll('.team-card').forEach(card=>{
    const name=card.dataset.name;
    if(name===data.bestOwner)card.classList.add('best-owner');
    else if((data.altOwners||[]).includes(name))card.classList.add('alt-owner');
  });

  const dp=mine?.decisionPoints||0;
  const dlp=mine?.delegationPoints||0;
  const total=mine?.points||0;
  const dLabel=scoreLabel(dp);
  const oLabel=delegateLabel(dlp);

  $('answerNotice').classList.remove('hidden');
  $('answerNotice').className=`answer-notice ${dLabel.cls}`;
  $('answerNotice').innerHTML=`<div class="result-breakdown"><div class="result-row"><span class="result-label">Qaror sifati:</span><span class="${dLabel.cls}">${dLabel.text}</span><b>${dp}/60</b></div><div class="result-row"><span class="result-label">Delegatsiya:</span><span class="${oLabel.cls}">${oLabel.text}</span><b>${dlp}/40</b></div><div class="result-total"><span>JAMI:</span><b>+${total} ball</b></div></div>`;

  $('roundResult').classList.remove('hidden');
  $('roundResult').innerHTML=`<h3>${'ABCD'[best]}: ${escapeHtml(question?.choices[best]||'')}</h3><p class="best-explanation">${escapeHtml(data.explanation)}</p><p class="best-owner-note">Eng mos mas'ul: <b>${escapeHtml(data.bestOwner)}</b>${(data.altOwners||[]).length?` (yoki ${data.altOwners.map(n=>escapeHtml(n)).join(', ')})`:''}</p><div class="auto-advance-hint">Keyingi savol avtomatik ochiladi...</div>`;
});

socket.on('all_questions_done',data=>{
  clearInterval(timerLoop);
  $('answerNotice').classList.remove('hidden');
  $('answerNotice').className='answer-notice score-excellent';
  $('answerNotice').innerHTML=`<span class="notice-score">✓</span> ${escapeHtml(data.message)}`;
  $('roundResult').classList.add('hidden');
  $('submitAnswer').classList.add('hidden');
  $('questionTitle').textContent='Barcha savollarga javob berdingiz!';
  $('questionScenario').textContent='Boshqa o\'yinchilar tugatishini yoki vaqt tugashini kuting. Natijalar tez orada chiqadi.';
  $('answerChoices').innerHTML='';
  $('teamGrid').innerHTML='';
});

socket.on('game_finished',data=>{clearInterval(timerLoop);gameActive=false;renderFinal(data);showScreen('final');});

function renderFinal(data){
  const rows=data.standings||[];
  const winner=rows[0];
  $('finalTitle').textContent=winner?`${winner.nickname} g'olib bo'ldi!`:'O\'yin yakunlandi';
  $('finalSubtitle').textContent=`${data.title} · ${rows.length} nafar ishtirokchi · PIN ${data.pin}`;
  $('winnerName').textContent=winner?`${winner.emoji} ${winner.nickname}`:'G\'olib yo\'q';
  $('winnerScore').textContent=`${winner?.score||0} ball`;
  $('finalRows').innerHTML=rows.map(row=>`<tr class="${row.rank===1?'winner-row':''}"><td>${row.rank}-o'rin</td><td>${escapeHtml(row.emoji)} ${escapeHtml(row.nickname)}</td><td><b>${row.score}</b></td><td>${row.correct}/${question?.total||10}</td><td>${formatTime(row.answerTimeMs)}</td></tr>`).join('');
}

function prefillPin(){const value=new URL(location.href).searchParams.get('join');if(value&&/^\d{6}$/.test(value))$('joinPin').value=value;}
prefillPin();
socket.on('connect_error',()=>toast('Aloqa uzildi. Qayta ulanmoqda...'));
