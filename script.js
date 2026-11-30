const team = [
  {name:'James',role:'Senior teacher',initials:'JA',color:'#e9efff',ink:'#6077c8',skill:'akademik sifat, tajribali o‘qituvchi'},
  {name:'Shahnoza',role:'Junior teacher',initials:'SH',color:'#faeafa',ink:'#a25ca1',skill:'yangi o‘qituvchi, o‘qitish amaliyoti'},
  {name:'Bekzod',role:'Academic Coordinator',initials:'BE',color:'#e3f3ed',ink:'#459375',skill:'dars nazorati, akademik jarayonlar'},
  {name:'Madina',role:'Sales Manager',initials:'MA',color:'#fff0de',ink:'#bf8131',skill:'sotuv, konsultatsiya va konversiya'},
  {name:'Saida',role:'Admin · CRM + jadval',initials:'SA',color:'#e8f2fb',ink:'#5283ad',skill:'CRM, jadval va davomat'},
  {name:'Kamola',role:'HR Manager',initials:'KA',color:'#f9e9e5',ink:'#bb6c5e',skill:'xodim yollash va rivojlantirish'},
  {name:'Aziz',role:'Marketing / SMM',initials:'AZ',color:'#e9eafa',ink:'#6f71bd',skill:'kontent, auditoriya va brend'},
  {name:'Timur',role:'Targetolog',initials:'TI',color:'#e0f3f4',ink:'#418b91',skill:'reklama, target va leadlar'},
  {name:'Daler',role:'Accountant / Finance',initials:'DA',color:'#f4eee3',ink:'#927647',skill:'byudjet, narx va moliya'},
  {name:'Nodira',role:'Methodologist',initials:'NO',color:'#f4e8f1',ink:'#9e608e',skill:'metodika, kurs va o‘quv dasturi'}
];

const stages = [
 {title:'Darslar kechikmoqda, ota-onalar shikoyat qilmoqda',text:'So‘nggi haftada uchta guruh darsni 10–15 daqiqa kech boshladi. Ota-onalar rahbariyatdan aniq yechim kutmoqda.',hint:'Jadval, intizom va nazoratni birga ko‘rib chiqing.',category:'JAMOA VA INTIZOM',owner:'Bekzod',answers:[
  {text:'Har bir kechikkan o‘qituvchiga darhol jarima yozish',owner:'Kamola',quality:'bad',why:'Jarima sababni aniqlamaydi va jamoa motivatsiyasini tushirishi mumkin.'},
  {text:'Kechikish protokoli, zaxira o‘qituvchi va haftalik monitoring joriy qilish',owner:'Bekzod',quality:'good',why:'Aniq standart va zaxira reja darsning o‘z vaqtida boshlanishini ta’minlaydi.'},
  {text:'Ota-onalardan uzr so‘rab, vaziyatni kuzatishda davom etish',owner:'Saida',quality:'weak',why:'Muloqot muhim, lekin kechikish takrorlanmasligi uchun jarayon ham tuzatilishi kerak.'},
  {text:'Kechikayotgan barcha o‘qituvchilarni almashtirish',owner:'Kamola',quality:'bad',why:'Keskin almashtirish darslar uzluksizligi va jamoa barqarorligiga zarar yetkazadi.'}
 ]},
 {title:'Dars sifati pasaydi, yagona metodika yo‘q',text:'Har bir o‘qituvchi darsni o‘z uslubida olib bormoqda. O‘quvchilar bir xil bosqichdagi guruhlarda turlicha natija ko‘rsatyapti.',hint:'Standart metodika va o‘qituvchi tajribasini uyg‘unlashtiring.',category:'AKADEMIK SIFAT',owner:'Nodira',answers:[
  {text:'Har bir o‘qituvchiga darsni xohlagancha o‘tishga ruxsat berish',owner:'James',quality:'bad',why:'Mustaqillik foydali, ammo umumiy maqsad va mezon bo‘lmasa, natijalar tarqoq bo‘ladi.'},
  {text:'Darajalar bo‘yicha o‘quv dasturi va dars kuzatuvi standartini yaratish',owner:'Nodira',quality:'good',why:'Yagona dastur va kuzatuv sifatni o‘lchash, yaxshilash va guruhlararo izchillikni beradi.'},
  {text:'Internetdan tayyor metodikani olib, darhol barcha guruhlarga tatbiq qilish',owner:'Aziz',quality:'weak',why:'Tayyor material markaz o‘quvchilari va o‘qituvchilariga moslashtirilmasa, ishlamasligi mumkin.'},
  {text:'Shikoyat ko‘p tushgan o‘qituvchilarni almashtirish',owner:'Kamola',quality:'bad',why:'Tizim muammosini xodimlarni almashtirish bilan hal qilib bo‘lmaydi.'}
 ]},
 {title:'Sotuvlar oyiga atigi 20 ta shartnoma yopmoqda',text:'Reklamadan so‘rovlar keladi, lekin konsultatsiyadan keyin ko‘pchilik ro‘yxatdan o‘tmaydi. Sotuvchilar natijani qanday yaxshilashni bilmayapti.',hint:'Mijoz bilan suhbat yo‘li va konversiyani o‘lchang.',category:'SOTUV SAMARADORLIGI',owner:'Madina',answers:[
  {text:'Natija pastligi uchun sotuvchilarni ishdan bo‘shatish',owner:'Kamola',quality:'bad',why:'Sabab va ko‘nikmalar aniqlanmay turib xodimni almashtirish yangi natijani kafolatlamaydi.'},
  {text:'Konsultatsiya skripti, tinglash mashqi va haftalik konversiya tahlilini yo‘lga qo‘yish',owner:'Madina',quality:'good',why:'Skript va amaliy tahlil suhbat sifatini oshiradi, qayerda mijoz yo‘qolayotganini ko‘rsatadi.'},
  {text:'Barcha kurslar narxini bir xil miqdorda pasaytirish',owner:'Daler',quality:'weak',why:'Chegirma qisqa muddatli qiziqish beradi, lekin past konversiya sababini yashiradi.'},
  {text:'Narxni oshirib, kamroq mijoz bilan ishlash',owner:'Madina',quality:'bad',why:'Qiymat taklifi yaxshilanmasa, narxni oshirish konversiyani yanada pasaytiradi.'}
 ]},
 {title:'Marketing xarajati bor, sifatli leadlar kam',text:'Oxirgi reklama kampaniyasi rejalashtirilgan so‘rovlarning yarmiga ham yetmadi. Qaysi kanal ishlayotganini jamoa aniq bilmaydi.',hint:'Kanal samarasi, auditoriya va murojaat sifatini tekshiring.',category:'MARKETING',owner:'Timur',answers:[
  {text:'Natijadan qat’i nazar, har kuni ko‘proq Reels joylash',owner:'Aziz',quality:'weak',why:'Kontent ko‘payishi o‘z-o‘zidan maqsadli so‘rov yoki savdoni oshirmaydi.'},
  {text:'Kampaniyalarni kanal va auditoriya bo‘yicha tahlil qilib, targetni qayta sinash',owner:'Timur',quality:'good',why:'O‘lchovli sinov qaysi auditoriya va taklif arzonroq, sifatliroq lead berishini ko‘rsatadi.'},
  {text:'Natijani o‘lchamasdan mashhur bloger bilan reklama qilish',owner:'Aziz',quality:'weak',why:'Auditoriya mosligi va kuzatuv havolasisiz bloger xarajati samarasiz bo‘lishi mumkin.'},
  {text:'Keyingi oyga qadar marketingni butunlay to‘xtatish',owner:'Daler',quality:'bad',why:'Muammoni tashxis qilmay kanalni yopish yangi o‘quvchilar oqimini yanada kamaytiradi.'}
 ]},
 {title:'O‘quvchilarning 55 foizi birinchi oydan keyin ketmoqda',text:'Davom ettirish darajasi keskin tushdi. Chiqib ketayotganlar darsdan foyda sezmayotgani va o‘z natijasini bilmasligini aytmoqda.',hint:'O‘quvchi tajribasi, progress va erta ogohlantirishni tiklang.',category:'O‘QUVCHI TAJRIBASI',owner:'Bekzod',answers:[
  {text:'Guruhlarni kichraytirib, hammani individual darsga o‘tkazish',owner:'Daler',quality:'bad',why:'Bu xarajatni keskin oshiradi va barcha o‘quvchilarning ketish sababini hal qilmaydi.'},
  {text:'Har oy o‘quvchi progressini ko‘rsatib, kurator bilan erta aloqa tizimini yo‘lga qo‘yish',owner:'Bekzod',quality:'good',why:'Ko‘rinadigan o‘sish va vaqtida yordam o‘quvchi ishonchini hamda davomiyligini kuchaytiradi.'},
  {text:'Ketayotgan o‘quvchilarga umumiy chegirma taklif qilish',owner:'Madina',quality:'weak',why:'Chegirma ayrimlarni ushlab qolishi mumkin, lekin ta’lim tajribasi o‘zgarmasa muammo qaytadi.'},
  {text:'O‘quvchilarni darslar qiyin bo‘lgani uchun ayblash',owner:'James',quality:'bad',why:'Ayblash fikr-mulohazani yopadi va markazga bo‘lgan ishonchni pasaytiradi.'}
 ]},
 {title:'Jadvaldagi xato sabab uchta guruh darsni o‘tkazib yubordi',text:'Admin jadvalni qo‘lda yangilagan, ammo o‘qituvchilarga eski vaqt yuborilgan. O‘quvchilar bekor kutib qolgan.',hint:'Yagona ma’lumot manbai va xabar berish qoidasi kerak.',category:'OPERATSION JARAYON',owner:'Saida',answers:[
  {text:'Jadvalni yana bir Excel faylida yuritib, nusxalarni tarqatish',owner:'Saida',quality:'weak',why:'Ko‘p nusxa eski ma’lumot tarqalishi xavfini saqlab qoladi.'},
  {text:'CRMda yagona jadval, o‘zgarish bildirishnomasi va tasdiqlash bosqichini sozlash',owner:'Saida',quality:'good',why:'Yagona manba va avtomatik xabarlar chalkashlikni kamaytiradi, o‘zgarishni kuzatishni osonlashtiradi.'},
  {text:'Adminni omma oldida tanbeh berib jazolash',owner:'Kamola',quality:'bad',why:'Jazo jadvalni to‘g‘rilamaydi va xatoni yashirishga undashi mumkin.'},
  {text:'Har kuni barcha guruhlarga rahbarning o‘zi telefon qilishi',owner:'Bekzod',quality:'weak',why:'Vaqtinchalik tekshiruv bo‘lishi mumkin, ammo kengayadigan va ishonchli jarayon emas.'}
 ]},
 {title:'Yangi o‘qituvchiga qarshi shikoyatlar ko‘paydi',text:'Shahnozaning guruhi darslarni tushunish qiyinligini va fikr-mulohaza olmasligini bildirdi. O‘qituvchi esa unga aniq yo‘l-yo‘riq berilmaganini aytmoqda.',hint:'Baholashni qo‘llab-quvvatlash va aniq rivojlanish rejasi bilan bog‘lang.',category:'XODIMLARNI RIVOJLANTIRISH',owner:'Bekzod',answers:[
  {text:'Sinov muddati tugamasdan darhol ishdan bo‘shatish',owner:'Kamola',quality:'bad',why:'Kuzatuv va murabbiyliksiz xodimning salohiyati haqida to‘liq xulosa qilish qiyin.'},
  {text:'Dars kuzatuvi, tajribali murabbiy va ikki haftalik rivojlanish rejasini belgilash',owner:'Bekzod',quality:'good',why:'Aniq kuzatuv va murabbiylik muammoni ko‘rsatadi, o‘qituvchiga yaxshilanish imkonini beradi.'},
  {text:'Shahnozani o‘quvchilardan uzr so‘rashga yuborib, jarayonni yopish',owner:'James',quality:'weak',why:'Uzr muloqotga yordam beradi, ammo dars sifati va qo‘llab-quvvatlash rejasi ham zarur.'},
  {text:'Shikoyat qilgan guruhni yopib, o‘quvchilarni boshqa joyga o‘tkazish',owner:'Madina',quality:'bad',why:'Guruhni yopish ishonch va daromadga zarar yetkazadi, saboq olinmay qoladi.'}
 ]},
 {title:'Narxlar xarajatni qoplamayapti, markaz zarar ko‘ryapti',text:'Moliya tahlilida ayrim guruhlar o‘qituvchi va xona xarajatidan kam daromad keltirayotgani ko‘rindi. Narxlar ancha oldin belgilangan.',hint:'Bir o‘quvchiga tushadigan xarajat va kurs qiymatini solishtiring.',category:'MOLIYA VA NARX',owner:'Daler',answers:[
  {text:'Barcha kurslar narxini birdaniga oshirish',owner:'Daler',quality:'weak',why:'Talab va kurs tannarxini ajratmasdan umumiy oshirish mijozlarni yo‘qotishi mumkin.'},
  {text:'Kurs kesimida tannarx, bandlik va qiymatni hisoblab narx strategiyasini yangilash',owner:'Daler',quality:'good',why:'Kurslar kesimidagi hisob narx, guruh hajmi va xarajatlarni dalil asosida boshqarish imkonini beradi.'},
  {text:'Zararni yashirish uchun marketing xarajatini to‘liq qisqartirish',owner:'Timur',quality:'bad',why:'Bu leadlar oqimini pasaytirib, zarar sababini o‘z holicha qoldirishi mumkin.'},
  {text:'Savdoni ko‘paytirish uchun cheksiz chegirma e’lon qilish',owner:'Madina',quality:'bad',why:'Chegirma marjani yanada qisqartirib, foydasiz guruhlarni ko‘paytirishi ehtimol.'}
 ]},
 {title:'IELTS guruhlari bo‘shab bormoqda',text:'IELTS kursiga yozilish kamaydi, mavjud o‘quvchilar esa tayyorgarlik natijasini kutganidan past deb baholamoqda.',hint:'Kurs va’da qilgan natijani va o‘qitish jarayonini birgalikda tekshiring.',category:'MAHSULOT VA O‘SISH',owner:'Nodira',answers:[
  {text:'IELTS o‘qituvchilariga ko‘proq guruh yuklash',owner:'Bekzod',quality:'bad',why:'Ortiqcha yuk dars sifatini va jamoa motivatsiyasini yanada tushiradi.'},
  {text:'Diagnostika, maqsadli o‘quv rejasi va muntazam mock-testlardan iborat kursni yangilash',owner:'Nodira',quality:'good',why:'Aniq diagnostika va progress o‘lchovi o‘quvchiga o‘sishni ko‘rsatadi va kurs sifatini boshqaradi.'},
  {text:'Faqat chegirma berib, kurs tarkibini o‘zgartirmaslik',owner:'Madina',quality:'weak',why:'Chegirma qisqa muddatli yozilish olib kelishi mumkin, lekin natija va ushlab qolishni tuzatmaydi.'},
  {text:'Kurs natijasini tekshirmay, ko‘proq reklama sotib olish',owner:'Timur',quality:'weak',why:'Mahsulotdagi muammo bartaraf etilmasa, ko‘proq leadlar ham o‘quvchini ushlab qolmaydi.'}
 ]},
 {title:'Ota-onalar farzandining o‘sishini ko‘rmayotganidan norozi',text:'Bir nechta ota-ona farzandi bir necha oy qatnayotgan bo‘lsa-da, qaysi ko‘nikmalari yaxshilangani haqida ma’lumot olmaganini bildirdi.',hint:'Shaffof hisobot, suhbat va keyingi qadamlarni taqdim eting.',category:'MIJOZLAR BILAN MULOQOT',owner:'Saida',answers:[
  {text:'Ota-onalarni guruhga chaqirib, umumiy tushuntirish berish',owner:'Saida',quality:'weak',why:'Uchrashuv foydali, lekin har bir o‘quvchining o‘zlashtirish holatini ko‘rsatadigan dalil kerak.'},
  {text:'Davriy progress hisoboti, ota-ona uchrashuvi va individual keyingi qadamni yo‘lga qo‘yish',owner:'Saida',quality:'good',why:'Muntazam, aniq hisobot ota-onaga o‘sishni ko‘rsatadi va qiyinchilikka erta javob beradi.'},
  {text:'Norozilikka javoban individual dars paketini hammaga taklif qilish',owner:'Madina',quality:'weak',why:'Individual dars yechim bo‘lishi mumkin, ammo ehtiyoj aniqlanmasdan taklif qilish mos kelmasligi mumkin.'},
  {text:'Natija uchun faqat o‘quvchilar va o‘qituvchilarni ayblash',owner:'James',quality:'bad',why:'Ayblash shaffof aloqa va yaxshilanish imkoniyatini yo‘q qiladi.'}
 ]}
];

const metricConfig = [
 {key:'complaints',label:'O‘quvchi noroziligi',invert:true,color:'#e2766b'},
 {key:'quality',label:'Dars sifati',color:'#6d83df'},
 {key:'sales',label:'Sotuv samaradorligi',color:'#d9a445'},
 {key:'motivation',label:'Jamoa motivatsiyasi',color:'#47a985'},
 {key:'marketing',label:'Marketing samarasi',color:'#8d75cd'},
 {key:'attendance',label:'O‘quvchi davomati',color:'#52a6b6'},
 {key:'revenue',label:'Markaz daromadi',color:'#58a677'},
 {key:'control',label:'Sifat nazorati',color:'#5c83c2'},
 {key:'stress',label:'Rahbar stresi',invert:true,color:'#dc776c'},
 {key:'risk',label:'Operatsion risk',invert:true,color:'#df9a54'}
];
const initialMetrics={complaints:46,quality:58,sales:42,motivation:52,marketing:48,attendance:55,revenue:50,control:40,stress:38,risk:43};
const positiveEffects={complaints:-7,quality:4,sales:4,motivation:3,marketing:3,attendance:4,revenue:4,control:5,stress:-3,risk:-4};
const negativeEffects={complaints:4,quality:-3,sales:-2,motivation:-4,marketing:-2,attendance:-3,revenue:-3,control:-3,stress:5,risk:5};
const $=selector=>document.querySelector(selector);
let state={stage:0,metrics:{...initialMetrics},score:0,started:false,done:false};
let timerId=null,seconds=60,selectedIndex=null,locked=false;

function renderTeam(){ $('#teamList').innerHTML=team.map(p=>`<div class="team-row"><span class="avatar" style="background:${p.color};color:${p.ink}">${p.initials}</span><span class="team-meta"><b>${p.name}</b><small>${p.role}</small></span><span class="team-status">Faol</span></div>`).join(''); }
function metricColor(value,invert){const v=invert?100-value:value;return v>=65?'#45a984':v>=45?'#d5a348':'#df766b';}
function renderMetrics(){ $('#metrics').innerHTML=metricConfig.map(m=>{const value=state.metrics[m.key];return `<div class="metric"><span class="metric-label">${m.label}</span><b class="metric-value">${value}%</b><div class="metric-track"><div class="metric-fill" style="width:${value}%;background:${metricColor(value,m.invert)}"></div></div></div>`}).join('');const raw=metricConfig.reduce((sum,m)=>sum+(m.invert?100-state.metrics[m.key]:state.metrics[m.key]),0)/metricConfig.length;const health=Math.round(raw);$('#healthValue').innerHTML=`${health}<span>/100</span>`;$('#healthRingValue').textContent=health;$('#healthRing').style.background=`conic-gradient(${health>=65?'#38a981':health>=45?'#d5a348':'#df766b'} ${health}%,#edf0f3 0)`;}
function renderChoices(){const stage=stages[state.stage];$('#scenarioTitle').textContent=stage.title;$('#scenarioText').textContent=stage.text;$('#scenarioHint').textContent=stage.hint;$('#stageTag').textContent=`${String(state.stage+1).padStart(2,'0')}-BOSQICH`;document.querySelector('.impact-tag').textContent=`● ${stage.category}`;$('#stageLabel').textContent=`BOSQICH ${String(state.stage+1).padStart(2,'0')} / 10`;$('#progressPct').textContent=`${(state.stage+1)*10}%`;$('#progressBar').style.width=`${(state.stage+1)*10}%`;$('#choices').innerHTML=stage.answers.map((a,i)=>`<label class="choice" data-index="${i}"><input type="radio" name="decision" value="${i}"><span class="choice-key">${'ABCD'[i]}</span><span class="choice-copy">${a.text}</span></label>`).join('');$('#delegate').innerHTML='<option value="">Jamoa a’zosini tanlang...</option>'+team.map(p=>`<option value="${p.name}">${p.name} — ${p.role}</option>`).join('');$('#delegate').disabled=false;selectedIndex=null;$('#delegate').value='';$('#personHint').textContent='Mas’uliyatni to‘g‘ri taqsimlash ham rahbar qarorining bir qismi.';$('#submitDecision').disabled=true;$('#feedback').classList.add('hidden');locked=false;document.querySelectorAll('.choice').forEach(el=>el.addEventListener('click',()=>{if(locked)return;selectedIndex=Number(el.dataset.index);document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('selected',c===el));checkReady();}));}
function checkReady(){ $('#submitDecision').disabled=selectedIndex===null||!$('#delegate').value||locked; }
function startTimer(){clearInterval(timerId);seconds=60;$('#timer b').textContent=seconds;$('#timer').classList.remove('urgent');timerId=setInterval(()=>{if(locked)return;seconds--;$('#timer b').textContent=seconds;if(seconds<=15)$('#timer').classList.add('urgent');if(seconds<=0){clearInterval(timerId);resolveStage(true);}},1000);}
function showStage(){renderChoices();startTimer();window.scrollTo({top:0,behavior:'smooth'});}
function begin(){state={stage:0,metrics:{...initialMetrics},score:0,started:true,done:false};renderMetrics();$('#intro').classList.add('hidden');$('#game').classList.remove('hidden');$('#feedback').classList.add('hidden');showStage();}
function resolveStage(timedOut=false){if(locked||state.done)return;locked=true;clearInterval(timerId);const stage=stages[state.stage];let answer=selectedIndex===null?null:stage.answers[selectedIndex];const decisionCorrect=answer?.quality==='good';const delegated=$('#delegate').value;const delegatedCorrect=answer&&delegated===answer.owner;const wasLate=timedOut||seconds<=0;let good=decisionCorrect&&delegatedCorrect&&!wasLate;let partial=decisionCorrect&&delegatedCorrect&&wasLate;let headline='',details=[];if(!answer){headline='Vaqt tugadi — qaror qabul qilinmadi';details.push('Muammo hal etilmay qoldi, rahbarning kechikishi jamoaga qo‘shimcha bosim berdi.');}else{details.push(decisionCorrect?answer.why:`Tanlangan qaror vaziyatning ildiz sababini to‘liq hal qilmaydi. ${answer.why}`);if(!delegatedCorrect)details.push(`${delegated} bu vazifa uchun mos mutaxassis emas. ${answer.owner} bu yo‘nalishni boshqarishga ko‘proq mos.`);if(wasLate)details.push('Qaror 60 soniyalik muddatdan keyin qabul qilindi; muammo shu vaqt ichida kuchaydi.');}
 const delta=good?positiveEffects:negativeEffects;metricConfig.forEach(m=>state.metrics[m.key]=Math.max(5,Math.min(95,state.metrics[m.key]+delta[m.key])));if(good)state.score+=10;else if(partial)state.score+=5;else state.score+=decisionCorrect?3:0;
 if(good){headline='To‘g‘ri qaror — vaziyat yaxshilandi';}else if(partial){headline='Yechim to‘g‘ri, lekin kechikdi';}else if(!answer){headline='Vaqt tugadi';}else if(!delegatedCorrect&&decisionCorrect){headline='Yaxshi reja, noto‘g‘ri mas’ul';}else{headline='Qaror natijani yaxshilamadi';}
 renderMetrics();const fb=$('#feedback');fb.className=`feedback ${good?'good':'bad'}`;fb.innerHTML=`<h3>${good?'✓':'!'} ${headline}</h3>${details.map(d=>`<p>${d}</p>`).join('')}<p><b>Topshiriq:</b> ${delegated||'mas’ul belgilanmadi'} · <b>Natija:</b> ${good?'ijobiy ta’sir':partial?'kechikkan ijobiy ta’sir':'ko‘rsatkichlarga salbiy ta’sir'}</p><button class="primary-button continue">${state.stage===9?'Yakuniy natijani ko‘rish':'Keyingi bosqich'} <span>→</span></button>`;fb.querySelector('button').addEventListener('click',()=>{if(state.stage===9){finishGame();return;}state.stage++;showStage();});$('#submitDecision').disabled=true;$('#delegate').disabled=true;document.querySelectorAll('.choice').forEach(el=>el.style.pointerEvents='none');}
function finishGame(){state.done=true;$('#game').classList.add('hidden');const health=Math.round(metricConfig.reduce((s,m)=>s+(m.invert?100-state.metrics[m.key]:state.metrics[m.key]),0)/metricConfig.length);const total=state.score;const label=health>=75?'Barqaror o‘sish':health>=58?'Yaxshi boshqaruv':health>=42?'Tiklanish rejasi kerak':'Keskin choralar zarur';const intro=$('#intro');intro.classList.remove('hidden');intro.innerHTML=`<div class="eyebrow"><span>✦</span> SIMULYATSIYA YAKUNLANDI</div><h1>Markaz natijasi:<br><em>${label}</em></h1><p class="intro-copy">Siz 10 ta boshqaruv vaziyatini yakunladingiz. Har bir tanlov jamoa va markaz ko‘rsatkichlariga ta’sir qildi.</p><div class="intro-facts result-facts"><div><b>${total}<small>/100</small></b><span>qarorlar balli</span></div><i></i><div><b>${health}<small>/100</small></b><span>markaz salomatligi</span></div><i></i><div><b>${metricConfig.filter(m=>m.invert?state.metrics[m.key]<=40:state.metrics[m.key]>=60).length}/10</b><span>barqaror ko‘rsatkich</span></div></div><div class="result-summary"><b>Rahbarlik xulosasi</b><p>${health>=65?'Siz muammolarni tizimli hal qilib, vazifalarni mutaxassislarga topshirdingiz. Shu yondashuvni muntazam o‘lchov va jamoa bilan muloqot orqali davom ettiring.':health>=45?'Ayrim qarorlar foyda berdi, ammo markazda yaxshilanishi kerak bo‘lgan yo‘nalishlar bor. Eng past ikki ko‘rsatkich uchun 30 kunlik amaliy reja tuzing.':'Ko‘rsatkichlar bosim ostida. Avval o‘quvchi tajribasi, jamoa intizomi va pul oqimini tiklaydigan qisqa muddatli reja tuzing.'}</p></div><button class="primary-button start-button" id="playAgain">Yana bir bor o‘ynash <span>↻</span></button>`;$('#playAgain').addEventListener('click',begin);window.scrollTo({top:0,behavior:'smooth'});}
function restart(){clearInterval(timerId);begin();}
$('#startGame').addEventListener('click',begin);$('#restartTop').addEventListener('click',restart);$('#delegate').addEventListener('change',()=>{const p=team.find(x=>x.name===$('#delegate').value);$('#personHint').textContent=p?`Mutaxassisligi: ${p.skill}.`:'Mas’uliyatni to‘g‘ri taqsimlash ham rahbar qarorining bir qismi.';checkReady();});$('#submitDecision').addEventListener('click',()=>resolveStage(false));renderTeam();renderMetrics();
