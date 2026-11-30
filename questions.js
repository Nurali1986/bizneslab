const team = [
  {name:'James',role:'Senior teacher',tag:'Dars sifati'},
  {name:'Shahnoza',role:'Junior teacher',tag:'Yosh o\'qituvchi'},
  {name:'Bekzod',role:'Academic Coordinator',tag:'Akademik nazorat'},
  {name:'Madina',role:'Sales Manager',tag:'Sotuv'},
  {name:'Saida',role:'Admin · CRM + jadval',tag:'CRM va jadval'},
  {name:'Kamola',role:'HR Manager',tag:'Kadrlar'},
  {name:'Aziz',role:'Marketing / SMM',tag:'Kontent va brend'},
  {name:'Timur',role:'Targetolog',tag:'Reklama va leadlar'},
  {name:'Daler',role:'Accountant / Finance',tag:'Moliya'},
  {name:'Nodira',role:'Methodologist',tag:'Kurs va metodika'}
];

const learningCenterQuestions = [
  {title:'Darslar kechikmoqda, ota-onalar shikoyat qilmoqda',scenario:'So\'nggi haftada uchta guruh darsni 10–15 daqiqa kech boshladi. Ota-onalar rahbariyatdan aniq yechim kutmoqda.',category:'Jamoa va intizom',duration:30,choices:[
    'Har bir kechikkan o\'qituvchiga darhol jarima yozish',
    'Kechikish protokoli, zaxira o\'qituvchi va haftalik monitoring joriy qilish',
    'Ota-onalardan uzr so\'rab, vaziyatni kuzatishda davom etish',
    'Kechikayotgan barcha o\'qituvchilarni almashtirish'
  ],scores:[15,60,10,5],correct:1,owner:'Bekzod',altOwners:['James'],explanation:'Aniq standart va zaxira reja darsning o\'z vaqtida boshlanishini ta\'minlaydi.'},
  {title:'Dars sifati pasaydi, yagona metodika yo\'q',scenario:'O\'qituvchilar darsni turlicha olib bormoqda. Bir xil darajadagi guruhlar turlicha natija ko\'rsatyapti.',category:'Akademik sifat',duration:30,choices:[
    'Har bir o\'qituvchiga darsni xohlagancha o\'tishga ruxsat berish',
    'Darajalar bo\'yicha o\'quv dasturi va dars kuzatuvi standartini yaratish',
    'Internetdan tayyor metodikani olib, darhol qo\'llash',
    'Shikoyat ko\'p tushgan o\'qituvchilarni almashtirish'
  ],scores:[5,60,20,10],correct:1,owner:'Nodira',altOwners:['Bekzod'],explanation:'Yagona dastur va kuzatuv mezonlari sifatni o\'lchash hamda yaxshilash imkonini beradi.'},
  {title:'Sotuvlar oyiga atigi 20 ta shartnoma yopmoqda',scenario:'Reklamadan so\'rovlar keladi, lekin konsultatsiyadan keyin ko\'pchilik ro\'yxatdan o\'tmaydi.',category:'Sotuv samaradorligi',duration:30,choices:[
    'Natija pastligi uchun sotuvchilarni ishdan bo\'shatish',
    'Konsultatsiya skripti, tinglash mashqi va konversiya tahlilini yo\'lga qo\'yish',
    'Barcha kurslar narxini birdan pasaytirish',
    'Narxni oshirib, kamroq mijoz bilan ishlash'
  ],scores:[5,60,15,10],correct:1,owner:'Madina',altOwners:['Timur'],explanation:'Skript va amaliy tahlil suhbat sifatini oshirib, mijozlar qayerda yo\'qolayotganini ko\'rsatadi.'},
  {title:'Marketing xarajati bor, sifatli leadlar kam',scenario:'Oxirgi kampaniya rejalashtirilgan so\'rovlarning yarmiga ham yetmadi. Qaysi kanal ishlayotgani noma\'lum.',category:'Marketing',duration:30,choices:[
    'Natijadan qat\'i nazar, har kuni ko\'proq Reels joylash',
    'Kampaniyalarni kanal va auditoriya bo\'yicha tahlil qilib, targetni qayta sinash',
    'Natijani o\'lchamasdan mashhur bloger bilan reklama qilish',
    'Marketingni butunlay to\'xtatish'
  ],scores:[15,60,20,5],correct:1,owner:'Timur',altOwners:['Aziz'],explanation:'O\'lchovli sinov qaysi auditoriya va taklif sifatli lead berishini ko\'rsatadi.'},
  {title:'O\'quvchilarning 55 foizi birinchi oydan keyin ketmoqda',scenario:'Ketayotganlar darsdan foyda sezmayotgani va o\'z natijasini bilmasligini aytmoqda.',category:'O\'quvchi tajribasi',duration:30,choices:[
    'Hammani individual darsga o\'tkazish',
    'Har oy progressni ko\'rsatib, kurator bilan erta aloqa tizimini yo\'lga qo\'yish',
    'Ketayotganlarga umumiy chegirma taklif qilish',
    'O\'quvchilarni darslar qiyin bo\'lgani uchun ayblash'
  ],scores:[20,60,15,0],correct:1,owner:'Bekzod',altOwners:['Saida'],explanation:'Ko\'rinadigan o\'sish va vaqtida yordam o\'quvchi ishonchini hamda davomiyligini kuchaytiradi.'},
  {title:'Jadval xatosi sabab uchta guruh darsni o\'tkazib yubordi',scenario:'Admin jadvalni qo\'lda yangilagan, ammo o\'qituvchilarga eski vaqt yuborilgan.',category:'Operatsion jarayon',duration:30,choices:[
    'Jadvalni yana bir Excel faylida yuritib, nusxalarni tarqatish',
    'CRMda yagona jadval, o\'zgarish bildirishnomasi va tasdiqlashni sozlash',
    'Adminni omma oldida tanbeh berib jazolash',
    'Har kuni barcha guruhlarga rahbarning o\'zi telefon qilishi'
  ],scores:[15,60,0,10],correct:1,owner:'Saida',altOwners:['Bekzod'],explanation:'Yagona manba va avtomatik xabarlar chalkashlikni kamaytirib, o\'zgarishlarni kuzatadi.'},
  {title:'Yangi o\'qituvchiga qarshi shikoyatlar ko\'paydi',scenario:'Shahnozaning guruhi darslarni tushunish qiyinligini aytdi. O\'qituvchiga esa aniq yo\'l-yo\'riq berilmagan.',category:'Xodimlarni rivojlantirish',duration:30,choices:[
    'Sinov muddati tugamasdan ishdan bo\'shatish',
    'Dars kuzatuvi, tajribali murabbiy va ikki haftalik rivojlanish rejasini belgilash',
    'O\'qituvchini uzr so\'rashga yuborib, jarayonni yopish',
    'Shikoyat qilgan guruhni yopish'
  ],scores:[10,60,15,0],correct:1,owner:'Bekzod',altOwners:['James'],explanation:'Kuzatuv va murabbiylik muammoni ko\'rsatadi, o\'qituvchiga yaxshilanish imkonini beradi.'},
  {title:'Narxlar xarajatni qoplamayapti',scenario:'Ayrim guruhlar o\'qituvchi va xona xarajatidan kam daromad keltiryapti. Narxlar ancha oldin belgilangan.',category:'Moliya va narx',duration:30,choices:[
    'Barcha kurslar narxini birdaniga oshirish',
    'Kurs kesimida tannarx, bandlik va qiymatni hisoblab narx strategiyasini yangilash',
    'Zararni yashirish uchun marketing xarajatini to\'liq qisqartirish',
    'Cheksiz chegirma e\'lon qilish'
  ],scores:[20,60,10,5],correct:1,owner:'Daler',altOwners:['Madina'],explanation:'Kurslar kesimidagi hisob narx, guruh hajmi va xarajatni dalil asosida boshqarishga yordam beradi.'},
  {title:'IELTS guruhlari bo\'shab bormoqda',scenario:'Yozilish kamaydi, mavjud o\'quvchilar esa tayyorgarlik natijasini kutilganidan past deb baholamoqda.',category:'Mahsulot va o\'sish',duration:30,choices:[
    'IELTS o\'qituvchilariga ko\'proq guruh yuklash',
    'Diagnostika, maqsadli reja va muntazam mock-testlardan iborat kursni yangilash',
    'Faqat chegirma berib, kurs tarkibini o\'zgartirmaslik',
    'Natijani tekshirmay, ko\'proq reklama sotib olish'
  ],scores:[10,60,15,5],correct:1,owner:'Nodira',altOwners:['Bekzod'],explanation:'Diagnostika va progress o\'lchovi o\'quvchiga o\'sishni ko\'rsatib, kurs sifatini boshqaradi.'},
  {title:'Ota-onalar farzandining o\'sishini ko\'rmayapti',scenario:'Bir nechta ota-ona farzandi qaysi ko\'nikmalari yaxshilangani haqida ma\'lumot olmaganini bildirdi.',category:'Mijozlar bilan muloqot',duration:30,choices:[
    'Ota-onalarni chaqirib, umumiy tushuntirish berish',
    'Davriy progress hisoboti, ota-ona uchrashuvi va keyingi qadamlarni yo\'lga qo\'yish',
    'Hammaga individual dars paketini taklif qilish',
    'Natija uchun faqat o\'quvchilar va o\'qituvchilarni ayblash'
  ],scores:[20,60,15,0],correct:1,owner:'Saida',altOwners:['Bekzod'],explanation:'Muntazam, aniq hisobot o\'sishni ko\'rsatadi va qiyinchiliklarga erta javob beradi.'}
];

const businessOperationsQuestions = [
  {title:'Jamoa ish hajmi rejalashtirilgan quvvatdan oshib ketdi',scenario:'Yangi mijozlar soni tez oshdi, lekin xodimlar ustuvor vazifalarni bilmayapti va topshiriqlar kechikmoqda.',category:'Jamoa va rejalashtirish',duration:30,choices:[
    'Barcha ishlarni rahbarning o\'zi tasdiqlab, navbatga qo\'yish',
    'Haftalik ustuvorliklar, mas\'ullar va bajarish muddatini kelishib olish',
    'Xodimlardan ish vaqtini uzaytirishni so\'rash',
    'Yangi buyurtmalarni vaqtincha ko\'rmaslik'
  ],scores:[15,60,10,5],correct:1,owner:'Bekzod',altOwners:['Kamola'],explanation:'Ko\'rinadigan ustuvorlik va mas\'uliyatlar ishni muvofiqlashtiradi hamda ortiqcha yukni erta ko\'rsatadi.'},
  {title:'Hisob-fakturalar to\'lanmasdan pul oqimi qisqardi',scenario:'Sotuvlar bor, ammo mijozlar to\'lovni kechiktiryapti. Oylik va ijara to\'lovi yaqinlashdi.',category:'Moliyaviy boshqaruv',duration:30,choices:[
    'Barcha xarajatlarni birday to\'xtatish',
    'Pul oqimi prognozi, debitorlar nazorati va to\'lov muddatlarini kelishish',
    'Yangi kredit olib, jarayonni o\'zgartirmaslik',
    'Mijozlarga muddatni aytmasdan narxni ko\'tarish'
  ],scores:[10,60,20,15],correct:1,owner:'Daler',altOwners:['Madina'],explanation:'Pul oqimini oldindan ko\'rish va undirish jarayoni qisqa muddatli likvidlikni boshqarishga yordam beradi.'},
  {title:'Yangi filial ochish taklifi bor, lekin talab hali tekshirilmagan',scenario:'Jamoa boshqa tumanda filial ochishni taklif qildi. Hozirgi bo\'limda esa xizmat jarayonlari hali bir xil ishlamayapti.',category:'O\'sish va risk',duration:30,choices:[
    'Imkoniyatni boy bermaslik uchun darhol ijara shartnomasini tuzish',
    'Mahalliy talabni sinab, xarajat va operatsion tayyorgarlikni baholash',
    'Barcha xodimlarni yangi filialga o\'tkazish',
    'Raqobatchi borligi sabab reja haqida gapirmaslik'
  ],scores:[10,60,5,15],correct:1,owner:'Timur',altOwners:['Madina'],explanation:'Talab sinovi va tayyorgarlik tahlili katta majburiyatdan oldin qarorni dalillar bilan tekshiradi.'},
  {title:'Mijozning ommaviy shikoyati javobsiz qoldi',scenario:'Mijoz ijtimoiy tarmoqda xizmatdan norozi ekanini yozdi. Jamoa kim javob berishi kerakligini bilmayapti.',category:'Mijozlar bilan aloqa',duration:30,choices:[
    'Izohni o\'chirib, mijozga javob bermaslik',
    'Tezda xolis javob berib, vaziyatni shaxsiy kanalda aniqlash va yechim belgilash',
    'Mijozni ochiqchasiga ayblash',
    'Hamma mijozlarga kompensatsiya va\'da qilish'
  ],scores:[0,60,5,20],correct:1,owner:'Madina',altOwners:['Aziz'],explanation:'Tez, hurmatli javob va alohida holat tahlili ishonchni saqlaydi hamda yechimni aniqlaydi.'},
  {title:'Ikki kuchli mutaxassis o\'rtasida kelishmovchilik kuchaydi',scenario:'Hamkorlikdagi loyiha to\'xtab qoldi. Har ikki xodim vazifalarni boshqasiga yuklamoqda.',category:'Xodimlar va madaniyat',duration:30,choices:[
    'Kim ko\'proq ish qilsa, o\'sha haq deb e\'lon qilish',
    'Har ikki tomon bilan faktlarga asoslangan suhbat o\'tkazib, vazifa va kelishuvni yozib qo\'yish',
    'Kelishmovchilikni e\'tiborsiz qoldirish',
    'Ikkalasini ham darhol jazolash'
  ],scores:[10,60,5,15],correct:1,owner:'Kamola',altOwners:['Bekzod'],explanation:'Xolis suhbat, aniq rollar va hujjatlashtirilgan kelishuv hamkorlikni tiklashga yordam beradi.'},
  {title:'Rahbariyat ko\'rsatkichlarni o\'lchamay turib hisobot so\'rayapti',scenario:'Bo\'limlar turli formatdagi ma\'lumotlarni yuboryapti. Natijalarni oylar va jamoalar bo\'yicha taqqoslab bo\'lmaydi.',category:'Jarayon va ma\'lumot',duration:30,choices:[
    'Har bir bo\'limdan o\'ziga qulay formatda hisobot so\'rash',
    'Umumiy KPI ta\'riflari, manbalari va yagona hisobot davrini belgilash',
    'To\'liq bo\'lmagan raqamlarni taxminan to\'ldirish',
    'Hisobot o\'rniga faqat og\'zaki xulosa olish'
  ],scores:[10,60,5,15],correct:1,owner:'Saida',altOwners:['Bekzod'],explanation:'Yagona ta\'rif va manbalar natijalarni ishonchli solishtirish va qaror qabul qilish imkonini beradi.'},
  {title:'Jarayonlar bitta xodimga haddan tashqari bog\'lanib qoldi',scenario:'Asosiy koordinator ta\'tilga chiqqanda, buyurtmalar va mijoz so\'rovlari to\'xtab qoldi.',category:'Uzluksizlik va risk',duration:30,choices:[
    'Koordinatorga ta\'til paytida ham ishlashni so\'rash',
    'Muhim jarayonlarni hujjatlashtirish va zaxira mas\'ullarni tayyorlash',
    'Mijozlarga vaqtincha xizmat ko\'rsatilmasligini bildirish',
    'Koordinator qaytishini kutib, yangi vazifalarni yig\'ib qo\'yish'
  ],scores:[10,60,5,15],correct:1,owner:'Bekzod',altOwners:['Saida'],explanation:'Hujjatlangan jarayon va o\'rinbosar reja bitta xodim yo\'qligida ham ishni davom ettiradi.'},
  {title:'Tasdiqlashlar ko\'payib, qarorlar sekinlashdi',scenario:'Oddiy xarid va mijozga xizmat ko\'rsatish ishlari ham rahbar tasdig\'ini kutmoqda.',category:'Delegatsiya va samaradorlik',duration:30,choices:[
    'Barcha qarorlarni o\'zingizda qoldirish',
    'Xarajat chegaralari va eskalatsiya qoidalari bilan vakolat berish',
    'Har qanday nazoratni bekor qilish',
    'Jamoaga faqat favqulodda holatlarda qaror qilishni aytish'
  ],scores:[10,60,5,20],correct:1,owner:'Bekzod',altOwners:['Kamola'],explanation:'Chegaralari aniq vakolat rahbarning vaqtini tejaydi va mas\'uliyatni saqlab qoladi.'},
  {title:'Xizmat uzilib qoldi, favqulodda aloqa rejasi yo\'q',scenario:'Asosiy tizim bir necha soat ishlamay qoldi. Mijozlar murojaat qilmoqda, xodimlar esa nima qilishni bilmayapti.',category:'Favqulodda vaziyat',duration:30,choices:[
    'Tizim o\'zi tiklanishini kutib, xabar bermaslik',
    'Zaxira tartibni ishga tushirib, mas\'ullar va mijozlarga xabar berish',
    'Barcha xodimlarga muammoni alohida hal qilishni aytish',
    'Mijozlarga xizmat uzilmagan deb aytish'
  ],scores:[5,60,15,0],correct:1,owner:'Saida',altOwners:['Bekzod'],explanation:'Zaxira jarayon va yagona axborot xizmat uzilishining ta\'sirini kamaytiradi.'},
  {title:'Biznes maqsadi o\'lchanmaydigan tarzda yozilgan',scenario:'Rejada "xizmatni yaxshilash va o\'sish" deb yozilgan, ammo muvaffaqiyatni qanday o\'lchash aniqlanmagan.',category:'Strategiya va o\'lchov',duration:30,choices:[
    'Rejani o\'zgartirmasdan, jamoa o\'zi tushunadi deb kutish',
    'Aniq muddat, mas\'ul va o\'lchanadigan mezonlar bilan maqsadlarni qayta belgilash',
    'Har bir maqsadga ko\'plab KPI qo\'shib, murakkablashtirish',
    'Natija chiqqach, shundagina mezon tanlash'
  ],scores:[5,60,20,10],correct:1,owner:'Bekzod',altOwners:['Nodira'],explanation:'O\'lchanadigan maqsad, mas\'ul va muddat jamoani bir yo\'nalishda saqlaydi va natijani kuzatishga yordam beradi.'}
];

const quizzes = [
  {id:'learning-center',title:'O\'quv markazi boshqaruvi',description:'O\'qituvchi, sotuv, davomat va ota-onalar bilan ishlash',questions:learningCenterQuestions},
  {id:'business-operations',title:'Biznes operatsiyalarini boshqarish',description:'Jamoa, moliya, mijozlar va jarayonlar bo\'yicha vaziyatlar',questions:businessOperationsQuestions}
];

module.exports = { team, questions: learningCenterQuestions, quizzes };
