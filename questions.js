// Barcha o‘yin variantlari (senariylar). Yangi variant qo‘shish uchun
// scenarios/ papkasiga fayl qo‘shib, shu ro‘yxatga kiriting.
const { prepareQuiz } = require('./engine');

const quizzes = [
  require('./scenarios/learning-center'),
  require('./scenarios/investor'),
  require('./scenarios/ceo'),
  require('./scenarios/growth')
].map(prepareQuiz);

module.exports = { quizzes };
