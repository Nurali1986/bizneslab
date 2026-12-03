// 3-variant: CEO Challenge — xaosdan tizimga
module.exports = {
  id: 'ceo-challenge',
  title: 'CEO Challenge: xaosdan tizimga',
  description: '500 o‘quvchili markaz: daromad bor, tizim yo‘q. Barcha muammo direktorga keladi. Markazni direktorsiz ishlaydigan tizimga olib chiqing.',
  role: 'Bosh direktor (CEO)',
  minutes: 10,
  questionSeconds: 60,
  intro: 'Siz 500 nafar o‘quvchisi bor o‘quv markaziga direktor etib tayinlandingiz. Markazda daromad bor, lekin tizim yo‘q. Vazifangiz — 10 daqiqada markazni direktorsiz ham ishlay oladigan tizimga olib kelish.',
  startProblems: ['Direktor barcha muammolarni shaxsan hal qilmoqda', 'Moliyaviy hisobotlar kechikmoqda'],
  team: [
    { name: 'Nilufar', role: 'Akademik direktor', tag: 'Ta’lim sifati', strength: 'dars sifati va o‘qituvchilar', weakness: 'qattiqqo‘l, jamoa undan cho‘chiydi', misfit: 'Ta’limni biladi, lekin bu vazifa uning sohasi emas — vaqti darslardan olindi.' },
    { name: 'Saida', role: 'Administrator', tag: 'CRM, davomat, jadval', strength: 'CRM, davomat va jadval', weakness: 'stressga chidamsiz', misfit: 'Tartibli, lekin bu boshqaruv qarori uning vakolatidan tashqarida — ish to‘xtab qoldi.' },
    { name: 'Jasur', role: 'Sotuv rahbari', tag: 'Sotuv va konversiya', strength: 'sotuv jamoasi va konversiya', weakness: 'faqat bugungi rejani o‘ylaydi', misfit: 'Masalani sotuv rejasiga aylantirdi — ildizi hal bo‘lmadi.' },
    { name: 'Daler', role: 'Moliya menejeri', tag: 'To‘lovlar va hisobot', strength: 'to‘lovlar va moliyaviy hisobot', weakness: 'odamlar bilan ishlashni yoqtirmaydi', misfit: 'Faqat hisob-kitob qildi — jarayon va odamlar o‘zgarmadi.' },
    { name: 'Kamola', role: 'HR menejer', tag: 'Kadrlar va rivojlanish', strength: 'rollar, KPI va xodimlar rivoji', weakness: 'akademik jarayonni bilmaydi', misfit: 'HR tomondan yondashdi, lekin bu operatsion masala — natija sust.' },
    { name: 'Aziz', role: 'Marketing menejeri', tag: 'Reklama va brend', strength: 'reklama va mijozlar oqimi', weakness: 'tizim qurishdan ko‘ra kampaniya qilishni yoqtiradi', misfit: 'Kampaniya o‘ylab topdi, tizim esa qurilmadi.' }
  ],
  metrics: [
    { k: 'system', label: 'Tizimlashuv darajasi', start: 20, dir: 1, unit: 'idx', min: 0, max: 100 },
    { k: 'dependency', label: 'Direktorga bog‘liqlik', start: 90, dir: -1, unit: 'idx', min: 0, max: 100 },
    { k: 'churn', label: 'Oylik churn', start: 12, dir: -1, unit: '%', min: 1, max: 60, dec: 1 },
    { k: 'quality', label: 'Dars sifati', start: 45, dir: 1, unit: 'idx', min: 0, max: 100 },
    { k: 'complaints', label: 'Oylik shikoyatlar', start: 35, dir: -1, min: 0 },
    { k: 'discipline', label: 'Jamoa intizomi', start: 35, dir: 1, unit: 'idx', min: 0, max: 100 },
    { k: 'debt', label: 'Debitorlik', start: 85, dir: -1, unit: 'mln so‘m', min: 0 },
    { k: 'stress', label: 'Direktor stressi', start: 75, dir: -1, unit: 'idx', min: 0, max: 100 }
  ],
  wrongPenalty: { stress: 6, dependency: 5, discipline: -3 },
  timeoutPenalty: { stress: 7, dependency: 4 },
  competencies: ['Tizimli fikrlash', 'Javobgarlikni taqsimlash', 'KPI bilan boshqarish', 'HR boshqaruvi', 'Operatsion boshqaruv', 'Jarayonlarni standartlashtirish', 'Nazorat va hisobot'],
  tips: {
    'Tizimli fikrlash': 'Har takrorlanadigan muammoni “jarayon”ga aylantiring: kirish, mas’ul, muddat, natija va o‘lchov.',
    'Javobgarlikni taqsimlash': 'RACI matritsasi va lavozim yo‘riqnomalari bilan har vazifaning bitta egasi bo‘lsin.',
    'KPI bilan boshqarish': 'Har lavozimga 3–5 ta o‘lchanadigan KPI va haftalik ko‘rib chiqish ritmini joriy qiling.',
    'HR boshqaruvi': 'Jazo o‘rniga aniq kutilmalar, feedback va rivojlanish rejalari bilan ishlang.',
    'Operatsion boshqaruv': 'Kundalik operatsiyani CRM va chek-listlarga o‘tkazing — direktor faqat istisnolar bilan shug‘ullansin.',
    'Jarayonlarni standartlashtirish': 'Asosiy 10 ta jarayon uchun SOP (standart tartib) yozing va xodimlarni o‘qiting.',
    'Nazorat va hisobot': 'Bitta boshqaruv dashboardi va haftalik hisobot formati — “his” emas, raqam bilan boshqaring.',
    'Delegatsiya': 'Vazifani vakolat bilan birga bering: kim qaror qiladi, qaysi chegaragacha, qachon direktorga ko‘taradi.',
    'Qaror sifati': 'Direktorning shaxsiy aralashuvini talab qiladigan yechimlar emas, tizim yaratadigan yechimlarni tanlang.'
  },
  verdicts: [
    [0.8, 'Markaz tizim asosida ishlaydi', 'Rollar aniq, KPI ishlaydi, direktor operatsiyadan chiqib strategiya bilan shug‘ullanmoqda.'],
    [0.6, 'Tizim shakllanmoqda', 'Asosiy jarayonlar yo‘lga qo‘yildi, ammo ayrim bo‘limlar hali direktorga bog‘liq.'],
    [0.4, 'Qisman tizim, ko‘p qo‘lda boshqaruv', 'Ba’zi yechimlar ishladi, lekin direktor hamon “o‘t o‘chiruvchi”.'],
    [0, 'Xaos davom etmoqda', 'Markaz direktor bo‘lmasa to‘xtab qoladi. Delegatsiya va standartlarni qayta ko‘rib chiqing.']
  ],
  derive(m) {
    const auto = Math.max(0, Math.min(100, Math.round((m.system + (100 - m.dependency) + m.discipline) / 3)));
    return [['Direktorsiz ishlash indeksi', `${auto}/100`], ['Yillik yo‘qotilayotgan o‘quvchilar (churn bo‘yicha)', `≈ ${Math.round(500 * (1 - (1 - m.churn / 100) ** 12))} nafar`]];
  },
  questions: [
    {
      title: 'Direktor hamma ishni o‘zi qilmoqda', category: 'Delegatsiya', skills: ['Javobgarlikni taqsimlash', 'Tizimli fikrlash'],
      scenario: 'Kuniga 60 ta xabar direktorga keladi: jadval, to‘lov, shikoyat, xarid. Xodimlar “direktor nima deydi” deb kutadi.',
      impact: { dependency: -18, system: 12, stress: -12, discipline: 6 }, owner: 'Kamola', alt: ['Nilufar'],
      choices: [
        ['Org-struktura, RACI matritsasi, har bo‘lim rahbari va haftalik planyorka', 60, 'To‘g‘ri: har vazifaning egasi bor, qaror qabul qilish bo‘limlarga tushadi, direktor nazorat qiladi.'],
        ['Ko‘proq ishlash: har kuni soat 22:00 gacha ofisda qolish', 5, 'Direktor charchaydi, tizim esa o‘zgarmaydi — bog‘liqlik yanada kuchayadi.', { stress: 10 }],
        ['Barcha qarorlarni umumiy Telegram guruhda muhokama qilish', 15, 'Hamma gapiradi, hech kim javob bermaydi — qarorlar yanada sekinlashadi.'],
        ['Assistent yollash, u ham hammasini direktorga olib kelsin', 20, 'Direktorga yuk biroz kamayadi, ammo qaror huquqi baribir bitta odamda.']
      ],
      fallout: 'Direktor bir haftada 3 muhim uchrashuvni o‘tkazib yubordi — ishlar to‘xtab qoldi',
      lesson: 'Delegatsiya — vazifa emas, javobgarlik va vakolatni berish. Har jarayonning bitta egasi bo‘lsin.'
    },
    {
      title: 'O‘quvchilar ketib qolmoqda', category: 'Churn', skills: ['Tizimli fikrlash', 'Nazorat va hisobot'],
      scenario: 'Oylik churn 12% ga yetdi — har oy 60 nafar o‘quvchi ketmoqda. Nima sababdan ketayotgani hech qayerda yozilmaydi.',
      impact: { churn: -4, quality: 4, complaints: -6, system: 6 }, owner: 'Nilufar', alt: ['Saida'],
      choices: [
        ['Ketayotganlarga 30% chegirma taklif qilish', 15, 'Ba’zilari qoladi, lekin sabab noma’lum va daromad kamayadi.'],
        ['Shartnomaga “erta chiqsa jarima” bandini qo‘shish', 10, 'Mijoz qo‘rqitiladi, obro‘ tushadi, yangi yozilishlar kamayadi.', { complaints: 6 }],
        ['Yangi o‘quvchilarni jalb qilish uchun reklamani ko‘paytirish', 20, '“Teshik chelak”ka suv quyish: kelganlar ham ketadi.'],
        ['Exit-intervyu va sabab tahlili, xavf belgilari (2 dars qoldirish), kurator qo‘ng‘irog‘i va oylik progress', 60, 'To‘g‘ri: sabab raqamda ko‘rinadi, ketish xavfi erta aniqlanadi va oldi olinadi.']
      ],
      fallout: 'Yana 70 nafar o‘quvchi ketdi, sabablari noma’lum',
      lesson: 'Churnni kamaytirish uchun avval uni o‘lchang: kim, qachon va nima uchun ketyapti.'
    },
    {
      title: 'Dars sifati bir xil emas', category: 'Sifat standarti', skills: ['Jarayonlarni standartlashtirish', 'Nazorat va hisobot'],
      scenario: 'Bir o‘qituvchining guruhida retention 90%, boshqasida 40%. Darslar qanday o‘tayotganini hech kim kuzatmaydi.',
      impact: { quality: 14, churn: -2, complaints: -5, system: 8 }, owner: 'Nilufar', alt: ['Kamola'],
      choices: [
        ['Faqat yaxshi natija ko‘rsatgan o‘qituvchilarga bonus berish', 20, 'Motivatsiya beradi, lekin zaif o‘qituvchiga nimani o‘zgartirish kerakligini ko‘rsatmaydi.'],
        ['Barcha sinfxonalarga kamera o‘rnatish', 15, 'Kuzatuv bor, mezon va feedback yo‘q — o‘qituvchilar o‘zini nazorat ostidagi kabi his qiladi.', { discipline: -4 }],
        ['Dars standarti (lesson plan shabloni), oyiga 2 kuzatuv chek-listi, o‘quvchi feedbacki va o‘qituvchi reytingi', 60, 'To‘g‘ri: sifat mezoni aniq, kuzatuv muntazam, har o‘qituvchi o‘sish yo‘lini biladi.'],
        ['Hamma o‘qituvchini attestatsiyadan o‘tkazib, eng zaiflarini bo‘shatish', 25, 'Ba’zi muammolar ketadi, ammo standart bo‘lmasa yangi kelganlar ham turlicha o‘tadi.', { discipline: -5 }]
      ],
      fallout: 'Zaif guruhlardan ota-onalar ommaviy ravishda boshqa markazga o‘tishni boshladi',
      lesson: 'Sifatni boshqarish uchun uni o‘lchanadigan standartga aylantiring: mezon + kuzatuv + feedback.'
    },
    {
      title: 'CRM to‘liq yuritilmayapti', category: 'CRM', skills: ['Operatsion boshqaruv', 'KPI bilan boshqarish'],
      scenario: 'Sotuv menejerlari va administratorlar mijoz ma’lumotlarini CRM’ga kiritmaydi. Leadlar daftarda, to‘lovlar Excel’da.',
      impact: { system: 12, debt: -8, discipline: 6, dependency: -5 }, owner: 'Jasur', alt: ['Saida'],
      choices: [
        ['CRM’dan voz kechib, hammasini Excel’ga qaytarish', 5, 'Ma’lumot yana tarqoq bo‘ladi, nazorat imkoni yo‘qoladi.', { system: -6 }],
        ['Majburiy maydonlar, “CRM’da yo‘q — bitim yo‘q” qoidasi, trening va KPI faqat CRM ma’lumoti asosida', 60, 'To‘g‘ri: CRM ishning ajralmas qismiga aylanadi, bonus esa CRM’dagi raqamga bog‘lanadi.'],
        ['Har haftalik jarima joriy qilish', 20, 'Qisqa muddat kiritadi, keyin “formal” to‘ldirish boshlanadi — ma’lumot sifati past.', { discipline: -3 }],
        ['Yangi qimmat CRM sotib olish', 15, 'Muammo dasturda emas, jarayon va odatda — yangi CRM ham bo‘sh qoladi.']
      ],
      fallout: 'Bir hafta ichida 120 ta lead yo‘qoldi — hech kim ularga qo‘ng‘iroq qilmagan',
      lesson: 'Tizim dasturdan emas, qoidadan boshlanadi: CRM’dagi ma’lumot — bonus va hisobotning yagona manbai bo‘lsin.'
    },
    {
      title: 'Xodimlar vazifani bajarmayapti', category: 'KPI', skills: ['KPI bilan boshqarish', 'HR boshqaruvi'],
      scenario: 'Topshiriqlar og‘zaki beriladi, muddat aytilmaydi. Haftalik yig‘ilishda “unutibman”, “bilmabman” degan javoblar ko‘p.',
      impact: { discipline: 14, system: 8, dependency: -8, stress: -6 }, owner: 'Kamola', alt: ['Nilufar'],
      choices: [
        ['Faqat jarima tizimini joriy qilish', 15, 'Qo‘rquv bor, aniq kutilma yo‘q — xodimlar baribir nima kutilayotganini bilmaydi.', { discipline: -2 }],
        ['Hammaga bir xil KPI: “ishni vaqtida bajarish”', 15, 'O‘lchab bo‘lmaydigan va lavozimga bog‘lanmagan KPI ishlamaydi.'],
        ['Har lavozimga 3–5 KPI, vazifalar trekeri (mas’ul + muddat), haftalik hisobot va KPI’ga bog‘liq bonus', 60, 'To‘g‘ri: kim nima uchun javob berishi va qanday baholanishi aniq — intizom tizim orqali shakllanadi.'],
        ['Og‘zaki topshiriq berib, keyin so‘rab turish', 5, 'Hozirgi holat — natija bermayotgani allaqachon ko‘rinib turibdi.']
      ],
      fallout: 'Uchta muhim loyiha muddati o‘tib ketdi, hech kim javobgar emas',
      lesson: 'Vazifa = natija + mas’ul + muddat + o‘lchov. Bularning birortasi bo‘lmasa, vazifa bajarilmaydi.'
    },
    {
      title: 'To‘lov va qarzdorlik nazorati yo‘q', category: 'Moliya', skills: ['Nazorat va hisobot', 'Operatsion boshqaruv'],
      scenario: 'Debitorlik 85 mln so‘mga yetdi. O‘quvchilar bazasi va to‘lovlar bazasi alohida, kim qarzdorligini aniqlash uchun 2 kun ketadi.',
      impact: { debt: -35, system: 8, stress: -5 }, owner: 'Daler', alt: ['Saida'],
      choices: [
        ['Qarzdorlarni darhol darsdan chetlatish', 15, 'Pulning bir qismi qaytadi, ammo shikoyat va churn keskin oshadi.', { complaints: 8, churn: 2 }],
        ['Oy oxirida qo‘lda hisoblab, qarzdorlarga qo‘ng‘iroq qilish', 10, 'Kech va xatoga moyil — qarz to‘planishda davom etadi.'],
        ['CRM va kassani bog‘lash, avtomatik eslatmalar, to‘lov kalendari va haftalik debitorlik hisoboti', 60, 'To‘g‘ri: har o‘quvchining to‘lov holati real vaqtda ko‘rinadi, eslatma avtomatik ketadi.'],
        ['“Qarzni kechirish” aksiyasi e’lon qilish', 5, 'To‘lovchi o‘quvchilarga noto‘g‘ri signal — keyingi oyda qarz yanada ko‘payadi.', { debt: 10 }]
      ],
      fallout: 'Kassada uzilish: o‘qituvchilar maoshi 5 kunga kechikdi',
      lesson: 'O‘quvchi bazasi va moliya bazasi bitta bo‘lishi kerak. Ko‘rinmagan qarz — boshqarilmagan qarz.'
    },
    {
      title: 'Ota-onalar shikoyati ko‘paydi', category: 'Mijoz xizmati', skills: ['Jarayonlarni standartlashtirish', 'Operatsion boshqaruv'],
      scenario: 'Oyiga 35 ta shikoyat: ba’zilari Telegram’da, ba’zilari direktorga to‘g‘ridan-to‘g‘ri. Ko‘pchiligiga javob berilmagan.',
      impact: { complaints: -15, churn: -2, dependency: -6, system: 6 }, owner: 'Saida', alt: ['Nilufar'],
      choices: [
        ['Har bir shikoyatni direktor shaxsan hal qilsin', 20, 'Ota-ona mamnun bo‘lishi mumkin, lekin direktor yana operatsiyaga botadi.', { dependency: 8, stress: 6 }],
        ['Yagona shikoyat kanali, 24 soatlik javob muddati, mas’ul xodim, sabab tahlili va oylik hisobot', 60, 'To‘g‘ri: har shikoyat ro‘yxatga olinadi, egasi bor, takrorlanuvchi sabablar tizimli yo‘qotiladi.'],
        ['Shikoyat qiluvchi ota-onalarga e’tibor bermaslik', 0, 'Norozilik ommaviy tus oladi va obro‘ga zarba beradi.', { churn: 3 }],
        ['Har shikoyatga chegirma berish', 15, 'Shikoyat “chegirma olish usuli”ga aylanadi, sabab esa qoladi.']
      ],
      fallout: 'Ota-onalar ijtimoiy tarmoqda salbiy izohlar yozishni boshladi',
      lesson: 'Shikoyat — bepul audit. Uni yig‘ish, javob berish va sababini yo‘qotish jarayoniga aylantiring.'
    },
    {
      title: 'Direktor bo‘lmasa, ishlar to‘xtaydi', category: 'Boshqaruv tizimi', skills: ['Tizimli fikrlash', 'Jarayonlarni standartlashtirish', 'Javobgarlikni taqsimlash'],
      scenario: 'Direktor 3 kunga kasal bo‘lganda to‘lovlar qabul qilinmadi, guruh ochish to‘xtadi, shikoyatlar javobsiz qoldi.',
      impact: { dependency: -20, system: 14, stress: -10, discipline: 5 }, owner: 'Nilufar', alt: ['Kamola'],
      choices: [
        ['Eng ishonchli xodimga hamma vakolatni berib qo‘yish', 20, 'Bog‘liqlik bir odamdan boshqasiga ko‘chadi xolos.'],
        ['SOP’lar, o‘rinbosar, vakolat chegaralari, boshqaruv dashboardi va haftalik KPI planyorkasi', 60, 'To‘g‘ri: jarayonlar hujjatlashgan, kim qaysi chegaragacha qaror qilishi aniq — markaz direktorsiz ham ishlaydi.'],
        ['Direktor ta’tilga chiqmasin va doim aloqada bo‘lsin', 5, 'Muammo hal bo‘lmaydi, faqat direktor charchaydi.', { stress: 10 }],
        ['Kameralar va Telegram orqali masofadan nazorat qilish', 20, 'Direktor uzoqdan ham hamma narsaga aralashadi — bog‘liqlik saqlanib qoladi.']
      ],
      fallout: 'Direktor ta’tildan qaytib, 200 ta hal qilinmagan masalani topdi',
      lesson: 'Yaxshi tizim — direktor yo‘qligida ham ishlaydigan tizim. SOP, o‘rinbosar va vakolat chegaralari bunga kalit.'
    }
  ]
};
