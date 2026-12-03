// 1-variant: Ingliz tili o‘quv markazi — inqirozdan tizimga
module.exports = {
  id: 'learning-center',
  title: 'Ingliz tili markazi: inqirozdan tizimga',
  description: 'O‘qituvchilar kechikmoqda, metodika yo‘q, sotuv sust, oyiga 50–60% o‘quvchi ketmoqda. Siz yangi Academic Director’siz.',
  role: 'Academic Director',
  minutes: 12,
  questionSeconds: 60,
  intro: 'Markazda 320 o‘quvchi bor, lekin retention atigi 45%. Ota-onalar bosim qilmoqda, jamoa charchagan. 10 ta qaror markazni qutqaradi yoki yopadi.',
  startProblems: ['Oyiga 50–60% o‘quvchi ketmoqda', 'Ota-onalar bosim qilmoqda'],
  team: [
    { name: 'James', role: 'Senior teacher', tag: 'Dars sifati', strength: 'tajriba va mentorlik', weakness: 'hujjat va hisobotni yoqtirmaydi', misfit: 'Yaxshi o‘qituvchi, ammo bu vazifa uning sohasi emas — darslari ham, vazifa ham chala qoldi.' },
    { name: 'Shahnoza', role: 'Junior teacher', tag: 'Yosh o‘qituvchi', strength: 'g‘ayratli, yangi usullarga ochiq', weakness: 'tajribasi kam', misfit: 'Hali tajribasi kam — vazifani tushunmay, qo‘rqib qoldi.' },
    { name: 'Bekzod', role: 'Academic Coordinator', tag: 'Akademik nazorat', strength: 'jarayon va nazorat', weakness: 'ko‘p vazifa bilan yuklangan', misfit: 'Akademik jarayonni biladi, lekin bu soha unga begona — natija yuzaki chiqdi.' },
    { name: 'Madina', role: 'Sales Manager', tag: 'Sotuv', strength: 'mijoz bilan muloqot', weakness: 'hammasini sotuvga aylantiradi', misfit: 'Hamma narsani sotuvga aylantirdi — muammo ildizi hal bo‘lmadi.' },
    { name: 'Saida', role: 'Admin · CRM + jadval', tag: 'CRM va jadval', strength: 'tartib va CRM', weakness: 'stressga chidamsiz', misfit: 'Tartibli, lekin jadval va CRM bilan band — vazifa navbatda qolib ketdi.' },
    { name: 'Kamola', role: 'HR Manager', tag: 'Kadrlar', strength: 'yollash va baholash', weakness: 'akademik jarayonni bilmaydi', misfit: 'Odamlarni yollashni biladi, bu ishda esa tajribasi yo‘q.' },
    { name: 'Aziz', role: 'Marketing / SMM', tag: 'Kontent va brend', strength: 'kontent va brend', weakness: 'raqamlarni o‘lchamaydi', misfit: 'Chiroyli post qildi, lekin tizim qurmadi.' },
    { name: 'Timur', role: 'Targetolog', tag: 'Reklama va leadlar', strength: 'reklama sozlash', weakness: 'test qilishni unutadi', misfit: 'Reklama sozlaydi — bu vazifa uning sohasi emas.' },
    { name: 'Daler', role: 'Accountant / Finance', tag: 'Moliya', strength: 'hisob-kitob va tahlil', weakness: 'kreativ emas', misfit: 'Faqat raqamlarni hisobladi — odamlar va jarayon bilan ishlamadi.' },
    { name: 'Nodira', role: 'Methodologist', tag: 'Kurs va metodika', strength: 'kurs dasturi va metodika', weakness: 'operatsion ishlarni yoqtirmaydi', misfit: 'Metodikani biladi, lekin bu operatsion ish uning sohasi emas.' }
  ],
  metrics: [
    { k: 'students', label: 'O‘quvchilar', start: 320, dir: 1, min: 0 },
    { k: 'retention', label: 'Retention', start: 45, dir: 1, unit: '%', min: 0, max: 100 },
    { k: 'revenue', label: 'Oylik tushum', start: 180, dir: 1, unit: 'mln so‘m', min: 0 },
    { k: 'quality', label: 'Dars sifati', start: 38, dir: 1, unit: 'idx', min: 0, max: 100 },
    { k: 'complaints', label: 'Ota-onalar noroziligi', start: 68, dir: -1, unit: 'idx', min: 0, max: 100 },
    { k: 'motivation', label: 'Jamoa motivatsiyasi', start: 45, dir: 1, unit: 'idx', min: 0, max: 100 },
    { k: 'stress', label: 'Stress', start: 62, dir: -1, unit: 'idx', min: 0, max: 100 },
    { k: 'risk', label: 'Risk', start: 58, dir: -1, unit: 'idx', min: 0, max: 100 }
  ],
  wrongPenalty: { stress: 5, risk: 5, motivation: -3 },
  timeoutPenalty: { stress: 6, risk: 4 },
  competencies: ['Tizimli fikrlash', 'Akademik boshqaruv', 'Sotuv va marketing', 'Moliya', 'Mijoz bilan ishlash', 'Jamoa boshqaruvi'],
  tips: {
    'Tizimli fikrlash': 'Har muammoda “bu bir martalik xatomi yoki tizim yo‘qligimi?” deb so‘rang. Standart, o‘lchov va mas’ul — tizimning uch ustuni.',
    'Akademik boshqaruv': 'Syllabus, dars kuzatuvi chek-listi va o‘quvchi progressini o‘lchash usullarini o‘rganing.',
    'Sotuv va marketing': 'Voronkani (lead → konsultatsiya → sinov dars → shartnoma) raqamlarda kuzatishni odat qiling.',
    'Moliya': 'Har kurs va guruh bo‘yicha tannarx va marjani hisoblashni o‘rganing — narx shundan chiqadi.',
    'Mijoz bilan ishlash': 'O‘quvchi va ota-onaga progressni muntazam ko‘rsatish tizimini quring.',
    'Jamoa boshqaruvi': 'Jazo o‘rniga sabab tahlili, mentorlik va aniq kutilmalar bilan boshqarishni mashq qiling.',
    'Delegatsiya': 'Vazifani “eng yaqin turgan”ga emas, natija uchun javob beradigan egasiga bering. Har xodimning kuchli va zaif tomonini yodda tuting.',
    'Qaror sifati': 'Tez yechim emas, sababni yo‘qotadigan yechimni tanlang: jazo, chegirma va almashtirish odatda simptomni davolaydi.'
  },
  verdicts: [
    [0.8, 'Markaz qutqarildi', 'Tizim ishlayapti: jamoa vazifasini biladi, o‘quvchilar qolmoqda, ota-onalar ishonchi tiklandi.'],
    [0.6, 'Markaz barqarorlashdi', 'Asosiy yo‘nalishlar tuzaldi, ammo bir nechta zaif joy hali ham risk tug‘diradi.'],
    [0.4, 'Hali xavf zonasida', 'Ba’zi qarorlar ishladi, ammo delegatsiya va tizimlilik yetishmadi.'],
    [0, 'Markaz yopilish arafasida', 'Muammolar to‘planib qoldi. Saboqlarni ko‘rib chiqib, qayta urinib ko‘ring.']
  ],
  questions: [
    {
      title: 'O‘qituvchilar darsga kechikmoqda', category: 'Jamoa va intizom', skills: ['Jamoa boshqaruvi', 'Tizimli fikrlash'],
      scenario: 'So‘nggi haftada uchta guruhda dars 10–15 daqiqa kech boshlandi. Ota-onalardan 7 ta shikoyat keldi, biri to‘lovni qaytarishni talab qilmoqda.',
      impact: { complaints: -10, quality: 4, motivation: 2, risk: -4, stress: -4 }, owner: 'Bekzod', alt: ['James', 'Kamola'],
      choices: [
        ['Har bir kechikkan o‘qituvchiga darhol jarima yozish', 15, 'Jarima qo‘rquv uyg‘otadi, ammo kechikish sababini (zich jadval, yo‘l, xona) hal qilmaydi va motivatsiyani tushiradi.', { motivation: -6 }],
        ['Ota-onalardan uzr so‘rab, vaziyatni kuzatishda davom etish', 10, 'Uzr vaqtincha tinchlantiradi, tizim esa o‘zgarmaydi — keyingi hafta yana shikoyat keladi.'],
        ['Kechikish protokoli: 15 daqiqa oldin kelish, check-in, zaxira o‘qituvchi va haftalik monitoring', 60, 'To‘g‘ri: aniq qoida, o‘lchov va zaxira reja bor — dars o‘z vaqtida boshlanadi, kechikish sababi ko‘rinadi.'],
        ['Kechikayotgan barcha o‘qituvchilarni almashtirish', 5, 'Bozorda tayyor o‘qituvchi kam — almashtirish yangi kadr inqirozini keltiradi.', { motivation: -10, risk: 8 }]
      ],
      fallout: 'Kechikishlar davom etmoqda — 2 ota-ona to‘lovni qaytarishni talab qildi',
      lesson: 'Intizom muammosini jazo emas, standart + o‘lchov + zaxira reja hal qiladi. Avval sababni toping, keyin qoida yozing.'
    },
    {
      title: 'Yagona metodika yo‘q, dars sifati past', category: 'Akademik sifat', skills: ['Akademik boshqaruv', 'Tizimli fikrlash'],
      scenario: 'Har o‘qituvchi o‘zi bilgancha dars o‘tmoqda. Bir xil darajadagi ikki guruhdan biri Present Perfect’ni o‘tib bo‘lgan, ikkinchisi hali Present Simple’da.',
      impact: { quality: 12, retention: 4, complaints: -6, risk: -3 }, owner: 'Nodira', alt: ['James', 'Bekzod'],
      choices: [
        ['Darajalar bo‘yicha yagona syllabus, dars rejasi shabloni va dars kuzatuvi standartini yaratish', 60, 'To‘g‘ri: bir xil daraja — bir xil natija. Sifat o‘lchanadigan va boshqariladigan bo‘ladi.'],
        ['Internetdan tayyor metodikani olib, darhol qo‘llash', 25, 'Tez, lekin markaz darajalari va o‘quvchilariga moslanmagan; o‘qituvchilar uni qabul qilmaydi.'],
        ['Har bir o‘qituvchi o‘zi bilgancha o‘tishda davom etsin', 0, 'Muammoning o‘zi shu — tartibsizlik rasmiy qoidaga aylanadi.'],
        ['Shikoyat ko‘p tushgan o‘qituvchilarni almashtirish', 10, 'Yangi o‘qituvchi ham metodikasiz ishlaydi — muammo takrorlanadi.', { motivation: -8 }]
      ],
      fallout: 'Guruhlar orasidagi daraja farqi kuchaydi, Level test natijalari mos kelmayapti',
      lesson: 'Sifat shaxsga emas, standartga tayanishi kerak. Metodika bo‘lmasa, sifatni o‘lchab ham, yaxshilab ham bo‘lmaydi.'
    },
    {
      title: 'Sotuv oyiga atigi 20 ta shartnoma', category: 'Sotuv samaradorligi', skills: ['Sotuv va marketing'],
      scenario: 'Reklamadan so‘rov keladi, lekin konsultatsiyadan keyin ko‘pchilik yozilmaydi. CRM’dagi leadlarning 70% iga qayta qo‘ng‘iroq qilinmagan.',
      impact: { students: 25, revenue: 14, motivation: 2 }, owner: 'Madina', alt: ['Saida'],
      choices: [
        ['Natija pastligi uchun sotuvchilarni ishdan bo‘shatish', 5, 'Yangi sotuvchi 2–3 oyda o‘rganadi — bu davr deyarli bitimsiz o‘tadi.', { risk: 6 }],
        ['Barcha kurslar narxini birdan 30% pasaytirish', 15, 'Bitim biroz oshadi, daromad tushadi. Sotuvchi baribir e’tirozlar bilan ishlay olmaydi.', { revenue: -10 }],
        ['Narxni oshirib, kamroq mijoz bilan ishlash', 10, 'Konversiya past joyda narxni oshirish bitimlarni yanada kamaytiradi.'],
        ['Konsultatsiya skripti, e’tirozlar bilan ishlash treningi, sinov darsga yozish va CRM follow-up', 60, 'To‘g‘ri: suhbat sifati oshadi, leadlar qayerda yo‘qolayotgani ko‘rinadi.']
      ],
      fallout: 'Leadlar sovib ketdi — raqobatchi markaz ularni o‘ziga yozib oldi',
      lesson: 'Sotuv odamga emas, jarayonga bog‘liq: skript, trening, follow-up va konversiyani o‘lchash.'
    },
    {
      title: 'Marketing xarajati bor, sifatli lead kam', category: 'Marketing', skills: ['Sotuv va marketing'],
      scenario: 'Oxirgi kampaniya rejalashtirilgan so‘rovlarning yarmiga ham yetmadi. Qaysi kanal ishlayotgani va reklama kimga ko‘rsatilayotgani noma’lum.',
      impact: { students: 15, revenue: 6, risk: -2 }, owner: 'Timur', alt: ['Aziz'],
      choices: [
        ['Natijadan qat’i nazar, har kuni ko‘proq Reels joylash', 25, 'Qamrov oshadi, lekin auditoriya noto‘g‘ri bo‘lsa sifatli lead kelmaydi.'],
        ['Kampaniyalarni kanal va auditoriya bo‘yicha tahlil qilib, targetni A/B test bilan qayta sozlash', 60, 'To‘g‘ri: qaysi auditoriya va taklif sifatli lead berishini raqam ko‘rsatadi, lead narxi tushadi.'],
        ['Natijani o‘lchamasdan mashhur bloger bilan reklama qilish', 20, 'Qimmat va bir martalik ta’sir; qancha o‘quvchi kelgani noma’lum.', { revenue: -6 }],
        ['Marketingni butunlay to‘xtatish', 5, 'Xarajat to‘xtaydi, lekin yangi o‘quvchi oqimi ham to‘xtaydi.']
      ],
      fallout: 'Reklama byudjeti noto‘g‘ri auditoriyaga ketdi, lead narxi 2 baravar oshdi',
      lesson: 'Marketingda ishonchga emas, o‘lchovga tayaning: auditoriya, kreativ va taklifni test qiling.'
    },
    {
      title: 'O‘quvchilarning 55% i birinchi oydan keyin ketmoqda', category: 'O‘quvchi tajribasi', skills: ['Mijoz bilan ishlash', 'Akademik boshqaruv'],
      scenario: 'Ketayotganlar darsdan foyda sezmayotganini va o‘z natijasini bilmasligini aytmoqda. Hech kim ular bilan ketishdan oldin gaplashmagan.',
      impact: { retention: 12, students: 20, revenue: 10, complaints: -6 }, owner: 'Bekzod', alt: ['Saida', 'James'],
      choices: [
        ['Hammani individual darsga o‘tkazish', 20, 'O‘qituvchi resursi yetmaydi, narx oshadi — progress ko‘rinmasligi muammosi qoladi.', { stress: 5 }],
        ['Ketayotganlarga umumiy chegirma taklif qilish', 15, 'Ketish sababi narx emas — chegirma daromadni kamaytiradi, o‘quvchi baribir ketadi.', { revenue: -6 }],
        ['Guruh kuratorlari: oylik progress, erta ogohlantirish (2 dars qoldirsa qo‘ng‘iroq) va ota-ona bilan aloqa', 60, 'To‘g‘ri: o‘quvchi o‘sishini ko‘radi, ketish xavfi erta aniqlanadi.'],
        ['O‘quvchilarni darslar qiyin bo‘lgani uchun ayblash', 0, 'Mijozni ayblash — uni raqobatchiga yuborish demak.', { complaints: 8 }]
      ],
      fallout: 'Yana 2 guruh o‘quvchilarining yarmidan ko‘pini yo‘qotdi',
      lesson: 'Yangi o‘quvchi topish qimmat, borini saqlash arzon. O‘quvchi progressini ko‘rmasa — ketadi.'
    },
    {
      title: 'Jadval xatosi: 3 guruh darsni o‘tkazib yubordi', category: 'Operatsion jarayon', skills: ['Tizimli fikrlash'],
      scenario: 'Admin jadvalni qo‘lda yangilagan, ammo o‘qituvchilarga eski vaqt yuborilgan. Ikki guruh bitta xonaga tushib qoldi.',
      impact: { complaints: -6, quality: 3, stress: -6, risk: -4 }, owner: 'Saida', alt: ['Bekzod'],
      choices: [
        ['CRM’da yagona jadval, o‘zgarish bildirishnomasi va tasdiqlash tartibini sozlash', 60, 'To‘g‘ri: yagona manba va avtomatik xabar — xona va o‘qituvchi to‘qnashuvini tizim o‘zi ko‘rsatadi.'],
        ['Jadvalni yana bir Excel faylida yuritib, nusxalarni tarqatish', 15, 'Bir nechta nusxa — yangi chalkashlik manbai.'],
        ['Adminni omma oldida tanbeh berib jazolash', 0, 'Xato takrorlanadi, admin esa ishdan ketishni o‘ylaydi.', { motivation: -8 }],
        ['Har kuni barcha guruhlarga rahbarning o‘zi telefon qilishi', 10, 'Ishlaydi, lekin rahbar vaqtini yeydi va masshtablanmaydi.', { stress: 8 }]
      ],
      fallout: 'Yana 2 dars bitta xonaga tushib qoldi, o‘quvchilar kutib ketdi',
      lesson: 'Inson xatosini jazo bilan emas, tizim bilan kamaytiring: yagona manba + avtomatik eslatma.'
    },
    {
      title: 'Yangi o‘qituvchiga shikoyatlar ko‘paydi', category: 'Xodimlarni rivojlantirish', skills: ['Jamoa boshqaruvi'],
      scenario: 'Shahnozaning guruhi darsni tushunish qiyinligini aytmoqda. Unga ishga kirganda hech qanday yo‘l-yo‘riq berilmagan.',
      impact: { quality: 8, motivation: 8, complaints: -5 }, owner: 'James', alt: ['Nodira', 'Bekzod'],
      choices: [
        ['Sinov muddati tugamasdan ishdan bo‘shatish', 10, 'Muammo yangi o‘qituvchi bilan takrorlanadi, jamoa xavfsizlik hissini yo‘qotadi.', { motivation: -8 }],
        ['O‘qituvchini uzr so‘rashga yuborib, masalani yopish', 15, 'Sabab hal bo‘lmaydi — shikoyatlar qaytadi.'],
        ['Shikoyat qilgan guruhni yopish', 0, 'O‘quvchilar va daromad yo‘qotiladi.', { revenue: -8, students: -10 }],
        ['Senior mentor: dars kuzatuvi, feedback va ikki haftalik rivojlanish rejasi', 60, 'To‘g‘ri: kuzatuv muammoni ko‘rsatadi, mentorlik o‘qituvchini o‘stiradi.']
      ],
      fallout: 'Shahnozaning guruhidan 4 o‘quvchi ketdi, u ham ishdan ketishni o‘ylayapti',
      lesson: 'Yangi xodim xato qilsa, avval onboarding va mentorlikni tekshiring. Kadrni o‘stirish almashtirishdan arzon.'
    },
    {
      title: 'Narxlar xarajatni qoplamayapti', category: 'Moliya va narx', skills: ['Moliya'],
      scenario: 'Ayrim guruhlar o‘qituvchi va xona xarajatidan kam daromad keltirmoqda. Narxlar ikki yil oldin “ko‘z bilan” belgilangan.',
      impact: { revenue: 20, risk: -6 }, owner: 'Daler', alt: ['Madina'],
      choices: [
        ['Barcha kurslar narxini birdaniga oshirish', 20, 'Tahlilsiz oshirish o‘quvchilarni qochiradi.', { complaints: 6, students: -10 }],
        ['Kurs kesimida tannarx, guruh to‘liqligi va raqobatchi narxini hisoblab, narx-strategiyani yangilash', 60, 'To‘g‘ri: qaysi guruh zarar qilayotgani aniq bo‘ladi, narx dalil asosida belgilanadi.'],
        ['Zararni yopish uchun marketing xarajatini to‘liq to‘xtatish', 10, 'Qisqa muddatda tejaladi, keyin o‘quvchi oqimi to‘xtaydi.', { students: -10 }],
        ['Ko‘proq o‘quvchi uchun cheksiz chegirma e’lon qilish', 5, 'Har bir yangi o‘quvchi zararni yanada chuqurlashtiradi.']
      ],
      fallout: 'Oy oxirida kassada maosh uchun pul yetmay qoldi',
      lesson: 'Narx — his emas, hisob: tannarx + guruh to‘liqligi + qiymat. Har kursning P&L’ini biling.'
    },
    {
      title: 'IELTS guruhlari bo‘shab bormoqda', category: 'Mahsulot', skills: ['Akademik boshqaruv', 'Sotuv va marketing'],
      scenario: 'Yozilish kamaydi, mavjud o‘quvchilar esa tayyorgarlik natijasini kutilganidan past deb baholamoqda. Oxirgi mock-testda o‘rtacha band 5.0.',
      impact: { quality: 6, students: 12, revenue: 10, retention: 4 }, owner: 'Nodira', alt: ['James'],
      choices: [
        ['IELTS o‘qituvchilariga ko‘proq guruh yuklash', 10, 'Charchoq oshadi, sifat yanada tushadi.', { motivation: -8, stress: 5 }],
        ['Natijani tekshirmay, IELTS uchun ko‘proq reklama sotib olish', 15, 'Lead keladi, lekin mahsulot zaif bo‘lsa ushlab qolinmaydi.'],
        ['Diagnostika, band-score maqsadli reja va muntazam mock-testlardan iborat dasturni yangilash', 60, 'To‘g‘ri: mahsulotning o‘zi tuzaladi, o‘quvchi o‘sishni raqamda ko‘radi.'],
        ['Faqat chegirma berib, kurs tarkibini o‘zgartirmaslik', 15, 'Bir oz to‘ldiradi, natija bo‘lmasa yana bo‘shaydi.', { revenue: -5 }]
      ],
      fallout: 'Ikki IELTS guruhi yopilish arafasida',
      lesson: 'Mahsulot zaif bo‘lsa, marketing faqat muammoni tezlashtiradi. Avval natijani o‘lchang va tuzating.'
    },
    {
      title: 'Ota-onalar farzandining o‘sishini ko‘rmayapti', category: 'Mijozlar bilan muloqot', skills: ['Mijoz bilan ishlash'],
      scenario: 'Bir nechta ota-ona 3 oydan beri farzandi qaysi ko‘nikmalari yaxshilangani haqida hech qanday ma’lumot olmaganini aytmoqda.',
      impact: { complaints: -12, retention: 6, risk: -5 }, owner: 'Bekzod', alt: ['Saida', 'James'],
      choices: [
        ['Oylik progress hisoboti, ota-onalar uchrashuvi va har bir bola uchun keyingi qadamlar', 60, 'To‘g‘ri: ota-ona o‘sishni ko‘radi, ishonch tiklanadi, muammolar erta aniqlanadi.'],
        ['Hammaga individual dars paketini taklif qilish', 20, 'Kimgadir mos, lekin “yana pul so‘rayapti” degan taassurot qoladi.'],
        ['Ota-onalarni chaqirib, umumiy tushuntirish berish', 25, 'Bir martalik tinchlantiradi, muntazam hisobot bo‘lmasa shikoyat qaytadi.'],
        ['Natija uchun o‘quvchi va o‘qituvchilarni ayblash', 0, 'Ota-onalar ishonchini ham, jamoani ham yo‘qotasiz.', { motivation: -10, complaints: 8 }]
      ],
      fallout: 'Ota-onalar Telegram guruhida markaz haqida salbiy post tarqaldi',
      lesson: 'Ota-ona natijani ko‘rmasa, natija yo‘q deb hisoblaydi. Muntazam, aniq hisobot — ishonch asosi.'
    }
  ]
};
