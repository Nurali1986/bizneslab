// 2-variant: Investor — $50 000 bilan o‘quv markazi qurish
const INVEST = 50000;

module.exports = {
  id: 'investor',
  title: 'Investor: $50 000 bilan o‘quv markazi',
  description: 'Qo‘lingizda $50 000. Yangi markaz ochasizmi yoki kengaytirasizmi? Investitsiya, cashflow, narx va jamoa bo‘yicha 8 ta qaror.',
  role: 'Investor-tadbirkor',
  minutes: 10,
  questionSeconds: 60,
  intro: 'Tabriklaymiz! Sizda $50 000 investitsiya bor. Vazifangiz — 10 daqiqa ichida to‘g‘ri qarorlar qabul qilib, moliyaviy barqaror va daromadli ta’lim biznesini qurish.',
  startProblems: [],
  team: [
    { name: 'Dilshod', role: 'Moliya maslahatchisi (CFO)', tag: 'Moliya va model', strength: 'P&L, cashflow va biznes-model', weakness: 'kreativ emas', misfit: 'Faqat jadval tuzdi — bozorni ham, odamlarni ham ko‘rmadi.' },
    { name: 'Laylo', role: 'Marketolog', tag: 'Bozor va marketing', strength: 'bozor tadqiqoti va reklama', weakness: 'byudjetni tez sarflaydi', misfit: 'Chiroyli kampaniya o‘ylab topdi, lekin raqamlar va xarajatni hisoblamadi.' },
    { name: 'Rustam', role: 'Operatsion menejer', tag: 'Bino, ta’mir, jarayon', strength: 'bino, ta’mir va jarayonlar', weakness: 'strategik o‘ylamaydi', misfit: 'Ta’mir va jihozni biladi, ammo bu strategik qaror unga og‘irlik qildi.' },
    { name: 'Gulnora', role: 'Akademik direktor', tag: 'Ta’lim sifati', strength: 'kurs dasturi va o‘qituvchilar', weakness: 'moliyadan uzoq', misfit: 'Ta’limni biladi, lekin moliya va bozor masalasida xato hisob qildi.' },
    { name: 'Sardor', role: 'Sotuv menejeri', tag: 'Sotuv va mijozlar', strength: 'ota-onalar bilan muloqot, sotuv', weakness: 'chegirma berishni yaxshi ko‘radi', misfit: 'Hamma narsani chegirma bilan hal qilmoqchi bo‘ldi — marja yo‘qoldi.' },
    { name: 'Malika', role: 'HR va yurist', tag: 'Kadrlar va shartnomalar', strength: 'yollash, shartnoma va litsenziya', weakness: 'sekin ishlaydi', misfit: 'Hujjatlarni tayyorladi, lekin bu biznes qarori uning sohasi emas.' }
  ],
  metrics: [
    { k: 'cash', label: 'Kassa (zaxira)', start: INVEST, dir: 0, unit: '$' },
    { k: 'students', label: 'O‘quvchilar', start: 0, dir: 1, min: 0 },
    { k: 'revenue', label: 'Oylik tushum', start: 0, dir: 1, unit: '$', min: 0 },
    { k: 'profit', label: 'Oylik sof foyda', start: 0, dir: 1, unit: '$' },
    { k: 'brand', label: 'Brend ishonchi', start: 20, dir: 1, unit: 'idx', min: 0, max: 100 },
    { k: 'risk', label: 'Moliyaviy risk', start: 60, dir: -1, unit: 'idx', min: 0, max: 100 }
  ],
  wrongPenalty: { risk: 6, cash: -1500 },
  timeoutPenalty: { risk: 5, cash: -1000 },
  competencies: ['Investitsiya boshqaruvi', 'Biznes-model', 'Moliyaviy savodxonlik', 'Cashflow va P&L', 'Risklarni boshqarish', 'Strategik fikrlash'],
  tips: {
    'Investitsiya boshqaruvi': 'Har dollarni “u menga qachon va qancha qaytaradi?” savoli bilan taqsimlang. Kamida 3–4 oylik aylanma zaxira qoldiring.',
    'Biznes-model': 'Avval bitta kuchli yo‘nalishda talabni isbotlang, keyin kengaying. Model: kim to‘laydi, nima uchun, qancha va qanchalik tez-tez.',
    'Moliyaviy savodxonlik': 'Tannarx, marja, break-even (zararsizlik nuqtasi) va qoplash muddati tushunchalarini amalda hisoblashni o‘rganing.',
    'Cashflow va P&L': 'Foyda va pul oqimi bir narsa emas. Har oy cashflow prognozini yuritib, kassaga qarab qaror qiling.',
    'Risklarni boshqarish': 'Katta majburiyat (uzoq ijara, kredit, franshiza) oldidan kichik test o‘tkazing va “yomon ssenariy” rejasini tuzing.',
    'Strategik fikrlash': 'Kengayishdan oldin mavjud nuqta rentabelligi va standartlarini mustahkamlang.',
    'Delegatsiya': 'Moliyaviy qarorlarni CFO bilan, bozor masalasini marketolog bilan, jarayonni operatsion menejer bilan hal qiling.',
    'Qaror sifati': 'Hissiy (“zo‘r bino”, “eng arzon narx”) emas, raqamga asoslangan qarorlarni tanlang.'
  },
  verdicts: [
    [0.8, 'Rentabel va o‘sishga tayyor biznes', 'Investitsiya oqilona taqsimlandi, markaz foyda keltirmoqda va kengayish uchun zaxira bor.'],
    [0.6, 'Barqaror, lekin sekin o‘sadi', 'Biznes ishlayapti, ammo ayrim qarorlar qoplash muddatini uzaytirdi.'],
    [0.4, 'Pul oqimi tarang', 'Markaz omon qoldi, lekin kassa va marja xavfli darajada.'],
    [0, 'Investitsiya kuyib ketish xavfida', 'Ko‘p qarorlar pulni tez sarfladi, daromad esa shakllanmadi.']
  ],
  derive(m) {
    const payback = m.profit > 0 ? `${Math.ceil(INVEST / m.profit)} oy` : 'qoplanmaydi (foyda yo‘q)';
    const margin = m.revenue > 0 ? `${Math.round(m.profit / m.revenue * 100)}%` : '—';
    return [['Investitsiyani qoplash muddati', payback], ['Foyda marjasi', margin], ['Yillik sof foyda (prognoz)', `$${(m.profit * 12).toLocaleString('en-US')}`]];
  },
  questions: [
    {
      title: 'Biznes modelini tanlash', category: 'Biznes-model', skills: ['Biznes-model', 'Strategik fikrlash'],
      scenario: 'Siz noldan markaz ochishingiz yoki shaharda ishlab turgan kichik markazga sherik bo‘lib kengaytirishingiz mumkin. Qaysi yo‘l va qanday model?',
      impact: { students: 40, revenue: 2400, profit: 900, risk: -12, brand: 6 }, owner: 'Dilshod', alt: ['Gulnora'],
      choices: [
        ['Noldan ochib, birdan 5 yo‘nalish: ingliz, rus, IT, matematika, robototexnika', 15, 'Resurs tarqalib ketadi: 5 xil o‘qituvchi, 5 xil marketing — birortasi ham kuchli bo‘lmaydi.', { cash: -6000 }],
        ['Mashhur brend franshizasini $30 000 ga sotib olish', 25, 'Brend tayyor, lekin investitsiyaning 60% i ketadi, royalti marjani yeydi va aylanma pul qolmaydi.', { cash: -30000, brand: 15 }],
        ['Noldan, bitta kuchli yo‘nalish (Kids English + IELTS), talab isbotlangach kengayish', 60, 'To‘g‘ri: fokus — kam xarajat, aniq auditoriya, tez natija. Model sodda va sinab ko‘rish oson.', { cash: -3000 }],
        ['Tahlil qilmasdan, zarar ko‘rayotgan markazni arzon sotib olish', 10, 'Arzon narx ortida qarzlar, yomon obro‘ va ketgan o‘quvchilar bo‘lishi mumkin.', { cash: -15000, brand: -8 }]
      ],
      fallout: 'Biznes-model noaniq: jamoa va investor qayerga borishini bilmayapti',
      lesson: 'Cheklangan kapital bilan fokus yutadi: bitta kuchli yo‘nalishda talabni isbotlab, keyin kengaying.'
    },
    {
      title: 'Bozorni o‘rganish va joylashuv', category: 'Bozor tadqiqoti', skills: ['Strategik fikrlash', 'Risklarni boshqarish'],
      scenario: 'Uchta tuman ko‘rib chiqilmoqda. Joylashuv, raqobatchilar, talab va ota-onalarning to‘lov qobiliyatini qanday aniqlaysiz?',
      impact: { students: 30, revenue: 1800, profit: 700, risk: -10, brand: 4 }, owner: 'Laylo', alt: ['Sardor'],
      choices: [
        ['Eng arzon ijara qayerda bo‘lsa, o‘sha yerni tanlash', 15, 'Arzon joy ko‘pincha talab yo‘q joy: ota-onalar bolasini uzoqqa yubormaydi.', { cash: 2000 }],
        ['3 km radiusdagi maktablar, raqobatchilar narxi va sifati, 100 ota-onaga so‘rovnoma va bepul sinov dars', 60, 'To‘g‘ri: talab, narx chegarasi va raqobat raqamda ko‘rinadi — joylashuv dalil asosida tanlanadi.', { cash: -800 }],
        ['Kuchli raqobatchining yonidan joy olib, ulardan 30% arzon ishlash', 25, 'Talab bor, lekin narx urushida kichik yangi markaz birinchi bo‘lib yutqazadi.'],
        ['Do‘stlar va tanishlar fikriga tayanish', 10, 'Tanishlarning fikri — bozor emas. Haqiqiy talab noma’lum qoladi.']
      ],
      fallout: 'Markaz talab past joyda ochildi — birinchi oy sinov darsga kam odam keldi',
      lesson: 'Joy tanlash — eng qimmat va qaytarib bo‘lmaydigan qarorlardan biri. Uni ma’lumot asosida qabul qiling.'
    },
    {
      title: '$50 000 ni taqsimlash', category: 'Investitsiya', skills: ['Investitsiya boshqaruvi', 'Cashflow va P&L'],
      scenario: 'Ijara, ta’mir, jihozlar, marketing, xodimlar va aylanma mablag‘ o‘rtasida investitsiyani qanday taqsimlaysiz?',
      impact: { students: 25, revenue: 1500, profit: 800, risk: -14, brand: 5 }, owner: 'Dilshod', alt: ['Rustam'],
      choices: [
        ['Ta’mir va premium mebelga $30 000, ijaraga $15 000, marketingga $5 000', 15, 'Chiroyli ofis bor, lekin o‘quvchi jalb qilishga va xodimlar maoshiga pul qolmadi.', { cash: -50000, brand: 6 }],
        ['Ijara depoziti + 3 oy $9k, ta’mir/jihoz $14k, marketing $8k, 3 oylik maosh $9k, aylanma zaxira $10k', 60, 'To‘g‘ri: har yo‘nalishga yetarli, eng muhimi — 3–4 oylik zaxira bor. Birinchi oylar zararida ham markaz yashaydi.', { cash: -40000 }],
        ['$25 000 ni marketingga, ta’mirni minimal qilish', 25, 'Lead ko‘p keladi, lekin sifatsiz muhit va zaxirasizlik o‘quvchilarni ushlab qolmaydi.', { cash: -48000 }],
        ['Katta binoni 2 yilga oldindan to‘lab, chegirma olish', 5, 'Kapital binoga “muzlab qoladi”. Biror narsa noto‘g‘ri ketsa — pul ham, imkoniyat ham yo‘q.', { cash: -50000 }]
      ],
      fallout: 'Aylanma mablag‘ tugadi — ikkinchi oy maoshini to‘lash uchun qarz kerak bo‘ldi',
      lesson: 'Startapni zarar emas, pulning tugashi o‘ldiradi. Investitsiyada doim 3–4 oylik aylanma zaxira qoldiring.'
    },
    {
      title: 'Narx va tariflar', category: 'Narxlash', skills: ['Moliyaviy savodxonlik', 'Biznes-model'],
      scenario: 'Hududda raqobatchilar oyiga $35–60 oladi. Kurs narxini qanday belgilaysiz?',
      impact: { revenue: 3000, profit: 1500, students: 10, risk: -6 }, owner: 'Dilshod', alt: ['Sardor'],
      choices: [
        ['Hammadan 40% arzon — $25, tezroq o‘quvchi yig‘ish uchun', 15, 'O‘quvchi keladi, lekin har bir guruh deyarli foydasiz. Keyin narxni oshirish juda qiyin.', { students: 20 }],
        ['Qiymatga asoslangan: tannarx + raqobat tahlili, Standard $45 / Premium $60 / IELTS paketlari, ochilish bonusi', 60, 'To‘g‘ri: marja hisoblangan, mijoz tanlov qiladi, bonus esa narxni tushirmasdan tez boshlashga yordam beradi.'],
        ['Eng qimmat premium narx — $80, “sifat belgisi” sifatida', 25, 'Yangi, brendsiz markazga $80 to‘lashga tayyorlar juda kam.'],
        ['Narxni har oy talabga qarab o‘zgartirish', 5, 'Ota-onalar ishonchini yo‘qotadi, sotuv jamoasi nima taklif qilishni bilmaydi.', { brand: -6 }]
      ],
      fallout: 'Narx tannarxdan past chiqdi — har yangi guruh zararni oshirmoqda',
      lesson: 'Narx = tannarx + kerakli marja, raqobat va qiymat bilan tekshiriladi. Arzonlik — strategiya emas.'
    },
    {
      title: 'Birinchi jamoani tuzish', category: 'Jamoa', skills: ['Strategik fikrlash', 'Investitsiya boshqaruvi'],
      scenario: 'Ochilishga 6 hafta qoldi. Birinchi navbatda kimlarni ishga olasiz?',
      impact: { students: 20, revenue: 1200, profit: 500, brand: 8, risk: -6 }, owner: 'Malika', alt: ['Gulnora'],
      choices: [
        ['Avval 6 ta o‘qituvchi, administrator keyinroq', 20, 'O‘quvchi hali yo‘q, 6 o‘qituvchiga maosh ketmoqda; yozilish va jadvalni boshqaradigan odam yo‘q.', { cash: -4000 }],
        ['Faqat tanish va qarindoshlarni olish — ishonchli va arzon', 5, 'Malaka tekshirilmaydi, nazorat qilish qiyinlashadi.', { brand: -6 }],
        ['Akademik direktor + 2 kuchli o‘qituvchi + administrator-sotuvchi; marketing autsorsda', 60, 'To‘g‘ri: minimal, ammo to‘liq jamoa — sifat, sotuv va operatsiya qamrab olindi, xarajat nazoratda.'],
        ['Direktor va marketolog, o‘qituvchilarni o‘quvchi kelgandan keyin', 25, 'Sinov darsni kim o‘tadi? Sifatni ko‘rsatmasdan sotib bo‘lmaydi.']
      ],
      fallout: 'Ochilishda o‘qituvchi yetishmadi — sinov darslar bekor qilindi',
      lesson: 'Birinchi jamoa kichik, lekin to‘liq bo‘lsin: mahsulot (o‘qituvchi), sotuv va operatsiya.'
    },
    {
      title: 'Dastlabki 100 o‘quvchini topish', category: 'O‘quvchi jalb qilish', skills: ['Strategik fikrlash', 'Investitsiya boshqaruvi'],
      scenario: 'Markaz ochildi, 18 ta o‘quvchi bor. 3 oyda 100 ga chiqish kerak. Qanday jalb qilasiz?',
      impact: { students: 45, revenue: 2600, profit: 1100, brand: 10, risk: -6 }, owner: 'Laylo', alt: ['Sardor'],
      choices: [
        ['$8 000 ni birdan Instagram targetga sarflash', 25, 'Lead keladi, lekin test qilinmagan reklama byudjetni tez yeydi.', { cash: -8000 }],
        ['Hamma kurslarga 50% chegirma', 15, 'O‘quvchi keladi, ammo chegirma tugashi bilan ko‘pchiligi ketadi va marja yo‘q.', { profit: -600 }],
        ['Flayer tarqatish va kutish', 10, 'Arzon, lekin konversiyasi juda past va o‘lchab bo‘lmaydi.'],
        ['Bepul sinov darslar + 3 maktab bilan hamkorlik + tavsiya bonusi + kichik byudjetda target testi', 60, 'To‘g‘ri: bir nechta arzon kanal, natija o‘lchanadi, tavsiya esa eng sifatli o‘quvchini olib keladi.', { cash: -2500 }]
      ],
      fallout: 'Marketing puli tugadi, o‘quvchilar soni rejadan ancha past',
      lesson: 'Birinchi mijozlar — eng qimmat. Bir nechta arzon kanalni sinab, ishlaganini kuchaytiring.'
    },
    {
      title: 'Moliyaviy muammo: tushum rejaning 50% ida', category: 'Cashflow', skills: ['Cashflow va P&L', 'Risklarni boshqarish'],
      scenario: '4-oy: xarajatlar kutilganidan 25% yuqori, tushum esa rejaning yarmi. Kassada 2 oylik zaxira qoldi.',
      impact: { profit: 1800, cash: 3000, risk: -15, revenue: 800 }, owner: 'Dilshod', alt: ['Rustam'],
      choices: [
        ['Bank kreditini olib, reklamani 2 baravar oshirish', 10, 'Muammo sababini bilmasdan pul tashlash — qarz bilan zararni kattalashtirish.', { cash: 10000, risk: 15 }],
        ['O‘qituvchilar maoshini 2 oyga kechiktirish', 5, 'Eng yaxshi o‘qituvchilar ketadi, sifat va obro‘ qulaydi.', { brand: -12 }],
        ['P&L tahlili: kam to‘lgan guruhlarni birlashtirish, ortiqcha xarajatni kesish, to‘lov intizomi va 3 oylik cashflow prognozi', 60, 'To‘g‘ri: zarar manbai aniqlanadi, xarajat va tushum boshqariladi, kassa nazoratga olinadi.'],
        ['Narxni 30% tushirib, ko‘proq o‘quvchi jalb qilish', 15, 'Har o‘quvchidan marja kamayadi — zarar chuqurlashishi mumkin.', { students: 10 }]
      ],
      fallout: 'Kassa 1 oylik zaxiragacha tushdi, yetkazib beruvchilarga qarz paydo bo‘ldi',
      lesson: 'Krizisda avval tashxis: P&L va cashflow. Keyin xarajat va tushumni aniq nuqtalarda boshqaring.'
    },
    {
      title: 'Kengayish yoki barqarorlashtirish', category: 'O‘sish strategiyasi', skills: ['Strategik fikrlash', 'Risklarni boshqarish'],
      scenario: '8-oy: 140 o‘quvchi, kichik foyda bor. Sherik ikkinchi filial ochishni taklif qilmoqda. Nima qilasiz?',
      impact: { profit: 1500, revenue: 2000, students: 25, risk: -10, brand: 6, cash: 3000 }, owner: 'Rustam', alt: ['Dilshod'],
      choices: [
        ['Darhol 2-filial ochish — imkoniyatni boy bermaslik kerak', 20, 'Birinchi filial hali to‘liq tizimlashmagan; ikki nuqtada ham sifat va pul oqimi zaiflashadi.', { cash: -18000, risk: 12 }],
        ['Avval rentabellik: xonalarni 85% gacha to‘ldirish, jarayon standartlari, so‘ng zaxira bilan filial', 60, 'To‘g‘ri: mavjud nuqta “pul mashinasi”ga aylanadi, filial esa sinalgan model va zaxira bilan ochiladi.'],
        ['Barcha foydani dividend sifatida olish', 10, 'Biznes o‘sish va zaxirasiz qoladi — birinchi krizisda yana investitsiya kerak bo‘ladi.', { cash: -4000 }],
        ['Birdan yangi yo‘nalish — IT kurslarini ochish', 25, 'Diversifikatsiya yaxshi, lekin yangi auditoriya, o‘qituvchi va marketing — ikkinchi startap demak.', { cash: -7000 }]
      ],
      fallout: 'Ikkinchi filial muddatidan oldin ochildi — har ikkala nuqtada sifat pasaydi',
      lesson: 'Kengayishdan oldin birinchi nuqtani rentabel va standartlashtirilgan qiling. Masshtab — tizimni ko‘paytirish.'
    }
  ]
};
