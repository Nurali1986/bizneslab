// 4-variant: Growth Master — 300 dan 1000 o‘quvchiga
module.exports = {
  id: 'growth-master',
  title: 'Growth Master: 1000 o‘quvchiga yetish',
  description: '300 o‘quvchi, maqsad — 1000. Lead ko‘p, sotuv kam, reklama qimmat, o‘quvchilar ketmoqda. Siz Growth Director’siz.',
  role: 'Growth Director',
  minutes: 10,
  questionSeconds: 60,
  intro: 'Siz 300 nafar o‘quvchisi bor markazning Growth Director’isiz. Vazifa: markazni 1000 nafar o‘quvchiga olib chiqish va shu bilan birga foydani oshirish.',
  startProblems: ['Lead ko‘p, lekin shartnoma kam', 'Sotuv bo‘limida aniq KPI yo‘q'],
  team: [
    { name: 'Jasur', role: 'Sotuv rahbari', tag: 'Sotuv jamoasi', strength: 'sotuv jamoasi va konversiya', weakness: 'faqat oylik rejani o‘ylaydi', misfit: 'Masalani sotuv rejasiga aylantirdi — tub sabab qoldi.' },
    { name: 'Malika', role: 'Sotuv menejeri', tag: 'Qo‘ng‘iroq va shartnoma', strength: 'qo‘ng‘iroq va shartnoma', weakness: 'tizim qura olmaydi', misfit: 'Yaxshi gaplashadi, lekin bu tizimli vazifa uning darajasidan yuqori.' },
    { name: 'Timur', role: 'Targetolog', tag: 'Reklama va leadlar', strength: 'reklama sozlash va lead', weakness: 'test qilishni unutadi', misfit: 'Reklamani qayta sozladi — muammo esa reklamada emas edi.' },
    { name: 'Aziz', role: 'SMM menejer', tag: 'Kontent va brend', strength: 'kontent va ijtimoiy tarmoqlar', weakness: 'natijani o‘lchamaydi', misfit: 'Chiroyli kontent qildi, lekin raqamlar o‘zgarmadi.' },
    { name: 'Saida', role: 'Administrator', tag: 'Sinov dars va CRM', strength: 'sinov darslar va CRM', weakness: 'stressga chidamsiz', misfit: 'CRM’ni biladi, ammo bu strategik vazifa — u navbatdagi ishlar ostida qoldi.' },
    { name: 'Nilufar', role: 'Akademik direktor', tag: 'Ta’lim va retention', strength: 'ta’lim sifati va o‘quvchini saqlash', weakness: 'sotuvni yoqtirmaydi', misfit: 'Ta’lim tomondan yondashdi — sotuv va marketing masalasi ochiq qoldi.' },
    { name: 'Daler', role: 'Moliya tahlilchisi', tag: 'Unit-ekonomika', strength: 'unit-ekonomika va rentabellik', weakness: 'kreativ emas', misfit: 'Raqamlarni hisobladi, lekin mijoz bilan ishlash jarayonini o‘zgartira olmadi.' }
  ],
  metrics: [
    { k: 'students', label: 'Faol o‘quvchilar', start: 300, dir: 1, min: 120 },
    { k: 'conversion', label: 'Lead → shartnoma', start: 6, dir: 1, unit: '%', min: 2, max: 60, dec: 1 },
    { k: 'trial', label: 'Sinov darsga kelish', start: 35, dir: 1, unit: '%', min: 0, max: 100 },
    { k: 'cpl', label: 'Lead narxi', start: 6, dir: -1, unit: '$', min: 0.5, dec: 1 },
    { k: 'retention', label: 'Retention (3 oy)', start: 55, dir: 1, unit: '%', min: 0, max: 100 },
    { k: 'revenue', label: 'Oylik tushum', start: 210, dir: 1, unit: 'mln so‘m', min: 0 },
    { k: 'margin', label: 'Foyda marjasi', start: 12, dir: 1, unit: '%', min: -20, max: 60 },
    { k: 'stress', label: 'Jamoa stressi', start: 55, dir: -1, unit: 'idx', min: 0, max: 100 }
  ],
  wrongPenalty: { stress: 6, margin: -2 },
  timeoutPenalty: { stress: 6, margin: -1 },
  competencies: ['Sotuv strategiyasi', 'Marketing samaradorligi', 'Lidlarni boshqarish', 'Sotuv voronkasi', 'CJM va mijoz tajribasi', 'Retention va churn', 'Unit economics'],
  tips: {
    'Sotuv strategiyasi': 'Sotuvni “odam talanti” emas, jarayon sifatida quring: skript, trening, nazorat va KPI.',
    'Marketing samaradorligi': 'Har kanal uchun lead narxi emas, o‘quvchi narxi (CAC) ni hisoblang va ishlamaganini o‘chiring.',
    'Lidlarni boshqarish': '5 daqiqada qo‘ng‘iroq qilish, lead sifati bo‘yicha saralash va CRM’da follow-up standartini joriy qiling.',
    'Sotuv voronkasi': 'Har bosqich konversiyasini (lead → qo‘ng‘iroq → sinov → shartnoma) haftalik kuzating — eng katta “teshik”ni birinchi yoping.',
    'CJM va mijoz tajribasi': 'Mijoz yo‘lini birinchi xabardan birinchi oy oxirigacha chizib chiqing va har nuqtada “wow” momentini toping.',
    'Retention va churn': 'Birinchi 30 kun — eng xavfli davr. Onboarding va oylik progress hisoboti churnni keskin kamaytiradi.',
    'Unit economics': 'LTV/CAC kamida 3 bo‘lsin. Kurs va kanal kesimida marjani hisoblang.',
    'Delegatsiya': 'Voronka — sotuv rahbariga, reklama — targetologga, retention — akademik direktorga, raqamlar — moliyachiga.',
    'Qaror sifati': 'Ko‘proq pul va chegirma emas, voronka va mahsulot sifatini oshiradigan qarorlarni tanlang.'
  },
  verdicts: [
    [0.8, 'Growth mashinasi ishlayapti', 'Voronka, retention va unit-ekonomika birgalikda ishlamoqda — 1000 o‘quvchi real maqsad.'],
    [0.6, 'Barqaror o‘sish', 'O‘quvchilar ko‘paymoqda, ammo ba’zi bosqichlarda pul va mijoz yo‘qotilmoqda.'],
    [0.4, 'O‘sish qimmatga tushmoqda', 'Yangi o‘quvchilar keladi, lekin marja va retention o‘sishni yeb qo‘ymoqda.'],
    [0, 'O‘sish to‘xtadi', 'Reklama puli sarflanmoqda, o‘quvchilar esa ketmoqda. Voronkani qaytadan ko‘rib chiqing.']
  ],
  derive(m) {
    const progress = Math.max(0, Math.min(100, Math.round((m.students - 300) / 700 * 100)));
    return [['1000 o‘quvchi maqsadiga erishish', `${progress}%`], ['Oylik sof foyda (taxminan)', `${Math.round(m.revenue * m.margin / 100)} mln so‘m`]];
  },
  questions: [
    {
      title: 'Lidlar bor, sotuv yo‘q', category: 'Sotuv voronkasi', skills: ['Sotuv voronkasi', 'Lidlarni boshqarish'],
      scenario: 'Oyiga 1000 ta lead keladi, lekin atigi 60 ta shartnoma tuziladi. Leadlarning yarmiga birinchi qo‘ng‘iroq 2 kundan keyin qilinadi.',
      impact: { conversion: 4, students: 90, revenue: 35, margin: 3 }, owner: 'Jasur', alt: ['Malika'],
      choices: [
        ['Ko‘proq lead sotib olish uchun reklama byudjetini oshirish', 15, '“Teshik chelak”: lead ko‘payadi, konversiya o‘sha-o‘sha — har shartnoma narxi oshadi.', { cpl: 1, margin: -3 }],
        ['Voronka tahlili (lead → qo‘ng‘iroq → sinov → shartnoma), 5 daqiqada qo‘ng‘iroq standarti va leadlarni saralash', 60, 'To‘g‘ri: pul qayerda “oqib ketayotgani” ko‘rinadi, issiq lead sovimasdan ishlov oladi.'],
        ['Barcha kurslar narxini tushirish', 15, 'Sotuv biroz oshadi, marja tushadi. Sekin qo‘ng‘iroq muammosi qoladi.', { margin: -5 }],
        ['Sotuvchilarni almashtirish', 10, 'Yangi jamoa ham jarayonsiz ishlaydi, o‘rganish davrida esa sotuv yanada tushadi.', { stress: 6 }]
      ],
      fallout: 'Yana 400 ta lead sovib ketdi — raqobatchi ularga birinchi qo‘ng‘iroq qildi',
      lesson: 'O‘sishni yangi leadlardan emas, voronkadagi eng katta teshikni yopishdan boshlang.'
    },
    {
      title: 'Sinov darsga kelish past', category: 'Mijoz tajribasi', skills: ['CJM va mijoz tajribasi', 'Sotuv voronkasi'],
      scenario: 'Mijozlar sinov darsga yoziladi, lekin faqat 35% i keladi. Kelganlardan ham ko‘pchiligi “o‘ylab ko‘raman” deydi.',
      impact: { trial: 20, conversion: 2, students: 70, revenue: 25 }, owner: 'Saida', alt: ['Malika'],
      choices: [
        ['Kelmaganlar o‘zi biladi — hech narsa qilmaslik', 0, 'Har kelmagan mijoz — reklamaga to‘langan, lekin yo‘qotilgan pul.'],
        ['Sinov darsni pullik qilish', 20, 'Kelganlar motivatsiyali bo‘ladi, ammo yozilishlar keskin kamayadi.', { trial: 5 }],
        ['24 va 2 soat oldin eslatma, tasdiq qo‘ng‘irog‘i, qulay vaqt slotlari va sinov darsning “wow” ssenariysi', 60, 'To‘g‘ri: kelish foizi oshadi, sinov darsda o‘quvchi natijani his qiladi va shartnoma tuziladi.'],
        ['Sinov darslarni faqat shanba kuni o‘tkazish', 10, 'Jamoaga qulay, mijozga emas — ko‘pchilikka vaqt to‘g‘ri kelmaydi.']
      ],
      fallout: 'Sinov darsga yozilganlarning 70% i kelmadi, administratorlar ruhan tushkun',
      lesson: 'Mijoz yo‘lining har bosqichi boshqarilishi kerak: eslatma, qulaylik va “wow” tajriba.'
    },
    {
      title: 'Reklama samarasiz', category: 'Marketing', skills: ['Marketing samaradorligi', 'Unit economics'],
      scenario: 'Marketing byudjeti oyiga $6 000, lead narxi $6. Qaysi kampaniya o‘quvchi olib kelayotgani noma’lum.',
      impact: { cpl: -2.5, students: 60, margin: 4, revenue: 18 }, owner: 'Timur', alt: ['Aziz'],
      choices: [
        ['Byudjetni 2 baravar oshirish', 10, 'Noaniq kampaniyaga ikki baravar pul — ikki baravar yo‘qotish.', { margin: -5 }],
        ['Butun byudjetni mashhur blogerga berish', 20, 'Qamrov katta, lekin auditoriya mos kelmasa natija o‘lchanmaydi va takrorlanmaydi.'],
        ['Kreativ va auditoriya A/B testi, UTM + CRM orqali o‘quvchi narxini (CAC) o‘lchash, ishlamaydigan kampaniyalarni o‘chirish', 60, 'To‘g‘ri: pul faqat o‘quvchi olib keladigan kampaniyalarga ketadi, lead narxi tushadi.'],
        ['Reklamani to‘liq to‘xtatish', 10, 'Xarajat tejaladi, lekin o‘sish ham to‘xtaydi.', { students: -30 }]
      ],
      fallout: 'Oylik byudjetning 40% i lead bermagan kampaniyalarga ketdi',
      lesson: 'Lead narxi emas, o‘quvchi narxi (CAC) muhim. O‘lchanmagan reklama — xayriya.'
    },
    {
      title: 'Sotuv menejerlari natija bermayapti', category: 'Sotuv jamoasi', skills: ['Sotuv strategiyasi'],
      scenario: 'Menejerlar qo‘ng‘iroqda faqat narxni aytadi, ehtiyojni so‘ramaydi. Ikki menejer o‘rtasida konversiya farqi 3 baravar.',
      impact: { conversion: 4, students: 80, revenue: 30, stress: -4 }, owner: 'Jasur', alt: ['Malika'],
      choices: [
        ['Faqat foiz (komissiya) ni oshirish', 25, 'Motivatsiya oshadi, lekin ko‘nikma o‘zgarmaydi — natija biroz yaxshilanadi xolos.', { margin: -2 }],
        ['Kuniga 200 qo‘ng‘iroq normasi qo‘yish', 15, 'Qo‘ng‘iroq soni oshadi, sifat tushadi, menejerlar charchaydi.', { stress: 8 }],
        ['Yangi menejerlar yollash', 15, 'Yangi odamlar ham skriptsiz, treningsiz bir xil xatolarni takrorlaydi.'],
        ['Skript, qo‘ng‘iroq yozuvlari tahlili, haftalik role-play va shaxsiy konversiya KPI', 60, 'To‘g‘ri: eng yaxshi menejer tajribasi standartga aylanadi, har kim o‘z raqamini ko‘radi.']
      ],
      fallout: 'Eng yaxshi menejer “hamma bir xil maosh oladi” deb ishdan ketdi',
      lesson: 'Sotuv jamoasini skript, tahlil va mashq bilan o‘stiring — eng yaxshining tajribasini hammaga o‘rgating.'
    },
    {
      title: 'O‘quvchilar ketib qolmoqda', category: 'Retention', skills: ['Retention va churn', 'CJM va mijoz tajribasi'],
      scenario: 'Yangi o‘quvchining 45% i 3 oy ichida ketmoqda. Yangi mijozga ko‘p pul sarflanmoqda, mavjudlar esa saqlanmayapti.',
      impact: { retention: 15, students: 110, revenue: 40, margin: 5 }, owner: 'Nilufar', alt: ['Saida'],
      choices: [
        ['Ketishni qoplash uchun reklamani yanada ko‘paytirish', 10, 'Har ketgan o‘quvchi o‘rniga yangisini sotib olish — eng qimmat o‘sish usuli.', { margin: -4 }],
        ['Birinchi 30 kunlik onboarding, ota-onaga oylik progress hisoboti, xavfli o‘quvchini erta aniqlash va keyingi daraja taklifi', 60, 'To‘g‘ri: o‘quvchi o‘sishni ko‘radi, ketish xavfi erta aniqlanadi, LTV oshadi.'],
        ['Faqat 6 oylik shartnoma bilan qabul qilish', 25, 'Qisqa muddat ushlaydi, lekin yangi yozilishlar kamayadi va norozilik ichida qoladi.', { conversion: -1 }],
        ['Ketayotganlarga 25% chegirma', 20, 'Ba’zilari qoladi, sabab esa yo‘qolmaydi va marja tushadi.', { margin: -3 }]
      ],
      fallout: 'Oy oxirida 60 o‘quvchi ketdi — yangi kelganlar o‘sishni qoplay olmadi',
      lesson: 'Retention — o‘sishning eng arzon manbai. Birinchi 30 kunni boshqaring.'
    },
    {
      title: 'Raqobatchi narxlarni tushirdi', category: 'Narx siyosati', skills: ['Sotuv strategiyasi', 'Unit economics'],
      scenario: 'Yonimizdagi markaz narxni 25% tushirdi. Ota-onalar sizdan ham chegirma talab qilmoqda, menejerlar vahimada.',
      impact: { margin: 6, conversion: 2, students: 40, revenue: 20 }, owner: 'Jasur', alt: ['Aziz'],
      choices: [
        ['Darhol ulardan ham arzonroq narx qo‘yish', 10, 'Narx urushida ikkala markaz ham yutqazadi, marja yo‘qoladi.', { margin: -10 }],
        ['Qiymatni ko‘rsatish: o‘quvchi natijalari, qayta o‘qish kafolati, paketlar, yillik to‘lovga bonus — narxni saqlab qolish', 60, 'To‘g‘ri: mijoz narx emas, natija uchun to‘laydi. Paketlar esa chegirmasiz tanlov beradi.'],
        ['Hech narsa qilmaslik va kutish', 20, 'Ba’zi mijozlar ketadi, menejerlar e’tirozga javob bera olmaydi.'],
        ['Hamma o‘quvchilarga 20% chegirma', 15, 'Mavjud sodiq mijozlarga ham chegirma — keraksiz yo‘qotish.', { margin: -7 }]
      ],
      fallout: 'Menejerlar o‘zboshimchalik bilan chegirma bera boshladi — marja 4% ga tushdi',
      lesson: 'Narx raqobatiga qiymat bilan javob bering. Chegirma — eng oson, lekin eng qimmat yechim.'
    },
    {
      title: 'Tavsiya orqali mijoz kelmayapti', category: 'Referral', skills: ['CJM va mijoz tajribasi', 'Marketing samaradorligi'],
      scenario: '300 ta o‘quvchi va ularning ota-onalari bor, lekin tavsiya orqali oyiga atigi 5 ta yangi o‘quvchi keladi.',
      impact: { students: 90, cpl: -1, revenue: 28, margin: 3 }, owner: 'Aziz', alt: ['Saida'],
      choices: [
        ['Referral dastur: ikki tomonga bonus, CRM’da kuzatuv, o‘quvchi natijalari postlari va ota-onalar uchun ochiq dars', 60, 'To‘g‘ri: tavsiya tizimga aylanadi — eng arzon va eng sifatli o‘quvchi kanali.'],
        ['O‘quvchilarga “do‘stingizni olib keling” deb og‘zaki aytish', 20, 'Rag‘bat va eslatma bo‘lmasa, odamlar unutadi.'],
        ['Har tavsiya uchun hammaga $50 naqd pul', 25, 'Ishlaydi, lekin qimmat va sifatsiz tavsiyalar ko‘payadi.', { margin: -3 }],
        ['Tavsiya o‘z-o‘zidan keladi — hech narsa qilmaslik', 0, 'Bu hozirgi holat va natijasi ko‘rinib turibdi.']
      ],
      fallout: 'Mamnun ota-onalar boshqa markazni tavsiya qila boshladi — u yerda bonus bor',
      lesson: 'Mamnun mijoz — eng yaxshi marketolog. Tavsiyani rag‘bat va kuzatuv bilan tizimga aylantiring.'
    },
    {
      title: 'O‘quvchilar oshdi, foyda oshmadi', category: 'Rentabellik', skills: ['Unit economics'],
      scenario: 'O‘quvchilar soni 40% oshdi, lekin sof foyda deyarli o‘zgarmadi. Qaysi kurs va kanal foyda keltirayotgani noma’lum.',
      impact: { margin: 10, revenue: 15, stress: -4 }, owner: 'Daler', alt: ['Jasur'],
      choices: [
        ['Yana ko‘proq o‘quvchi jalb qilish', 15, 'Agar har o‘quvchi zararli bo‘lsa, ko‘proq o‘quvchi — ko‘proq zarar.', { margin: -3 }],
        ['O‘qituvchilar maoshini qisqartirish', 10, 'Qisqa muddat tejaladi, sifat va retention qulaydi.', { retention: -8 }],
        ['Hamma narxlarni 30% ko‘tarish', 20, 'Marja oshadi, lekin konversiya va retention tushadi.', { conversion: -2 }],
        ['Unit-ekonomika: kanal bo‘yicha CAC, LTV, guruh to‘liqligi va kurs marjasi; zararli kanal va guruhlarni optimallashtirish', 60, 'To‘g‘ri: foyda qayerda yaratilib, qayerda yo‘qolayotgani aniq bo‘ladi — qaror raqamga asoslanadi.']
      ],
      fallout: 'Oy yakunida markaz zarar bilan chiqdi, garchi o‘quvchilar rekord darajada bo‘lsa ham',
      lesson: 'O‘sish foyda keltirishi uchun unit-ekonomikani biling: CAC, LTV va har kurs marjasi.'
    }
  ]
};
