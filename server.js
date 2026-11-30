const http = require('node:http');
const crypto = require('node:crypto');
const express = require('express');
const { Server } = require('socket.io');
const { Pool } = require('pg');
const QRCode = require('qrcode');
const { team, quizzes } = require('./questions');

const PORT = Number(process.env.PORT || 3000);
const PLAYER_URL = String(process.env.PLAYER_URL || 'http://localhost:42037').replace(/\/+$/, '');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer, { cors: { origin: true, methods: ['GET', 'POST'] } });
const games = new Map();
const allowedEmojis = new Set(['😀','😎','🤩','🥳','😺','🐼','🦊','🐸','🐵','🦁','🐯','🐻','🐨','🐙','🦄','🐝','🦋','🐬','🦉','🐧','🍀','⭐','🔥','🎯','🚀','⚡','🎓','🎨','🎸','⚽','🏆','💎']);
const RESULT_DELAY = 5000;

app.use(express.json());
app.use(express.static('public'));
app.get('/api/qr', async (req, res) => {
  const link = String(req.query.url || '');
  if (!/^https?:\/\//i.test(link) || link.length > 700) return res.status(400).send('Invalid link');
  try {
    const svg = await QRCode.toString(link, { type: 'svg', width: 180, margin: 1, color: { dark: '#17243a', light: '#ffffff' } });
    res.type('image/svg+xml').set('Cache-Control', 'no-store').send(svg);
  } catch { res.status(500).send('QR generation failed'); }
});
app.get('/api/health', async (_req, res) => {
  try { await pool.query('SELECT 1'); res.json({ ok: true, service: 'bizneslab-live-quiz' }); }
  catch { res.status(503).json({ ok: false, service: 'database-unavailable' }); }
});
app.get('/api/quizzes', (_req, res) => res.json(quizzes.map(({ id, title, description, questions }) => ({ id, title, description, total: questions.length }))));

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS quiz_games (
      id UUID PRIMARY KEY, pin CHAR(6) NOT NULL, title TEXT NOT NULL, quiz_id TEXT NOT NULL DEFAULT 'learning-center',
      status TEXT NOT NULL CHECK (status IN ('lobby','active','finished')),
      current_question INTEGER NOT NULL DEFAULT -1, total_questions INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), started_at TIMESTAMPTZ, finished_at TIMESTAMPTZ
    );
    ALTER TABLE quiz_games ADD COLUMN IF NOT EXISTS quiz_id TEXT NOT NULL DEFAULT 'learning-center';
    CREATE INDEX IF NOT EXISTS quiz_games_pin_idx ON quiz_games(pin);
    CREATE TABLE IF NOT EXISTS quiz_questions (
      game_id UUID NOT NULL REFERENCES quiz_games(id) ON DELETE CASCADE,
      question_index INTEGER NOT NULL, title TEXT NOT NULL, scenario TEXT NOT NULL, category TEXT NOT NULL,
      choices JSONB NOT NULL, correct_index INTEGER NOT NULL, correct_owner TEXT NOT NULL,
      explanation TEXT NOT NULL, duration_seconds INTEGER NOT NULL,
      PRIMARY KEY(game_id, question_index)
    );
    ALTER TABLE quiz_questions ADD COLUMN IF NOT EXISTS choice_scores JSONB NOT NULL DEFAULT '[]';
    ALTER TABLE quiz_questions ADD COLUMN IF NOT EXISTS alt_owners JSONB NOT NULL DEFAULT '[]';
    CREATE TABLE IF NOT EXISTS quiz_players (
      id UUID PRIMARY KEY, game_id UUID NOT NULL REFERENCES quiz_games(id) ON DELETE CASCADE,
      nickname VARCHAR(24) NOT NULL, emoji TEXT NOT NULL DEFAULT '😀', score INTEGER NOT NULL DEFAULT 0,
      correct_count INTEGER NOT NULL DEFAULT 0, owner_correct_count INTEGER NOT NULL DEFAULT 0,
      answer_time_ms BIGINT NOT NULL DEFAULT 0, final_rank INTEGER,
      joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), UNIQUE(game_id, nickname)
    );
    ALTER TABLE quiz_players ADD COLUMN IF NOT EXISTS emoji TEXT NOT NULL DEFAULT '😀';
    CREATE UNIQUE INDEX IF NOT EXISTS quiz_players_game_nickname_ci_idx ON quiz_players(game_id, lower(nickname));
    CREATE INDEX IF NOT EXISTS quiz_players_game_score_idx ON quiz_players(game_id, score DESC);
    CREATE TABLE IF NOT EXISTS quiz_answers (
      id BIGSERIAL PRIMARY KEY, game_id UUID NOT NULL REFERENCES quiz_games(id) ON DELETE CASCADE,
      player_id UUID NOT NULL REFERENCES quiz_players(id) ON DELETE CASCADE,
      question_index INTEGER NOT NULL, choice_index INTEGER, owner_name TEXT,
      decision_correct BOOLEAN NOT NULL, owner_correct BOOLEAN NOT NULL,
      elapsed_ms INTEGER NOT NULL, points INTEGER NOT NULL, answered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(player_id, question_index)
    );
    ALTER TABLE quiz_answers ADD COLUMN IF NOT EXISTS decision_points INTEGER NOT NULL DEFAULT 0;
    ALTER TABLE quiz_answers ADD COLUMN IF NOT EXISTS delegation_points INTEGER NOT NULL DEFAULT 0;
  `);
}

function makePin() { return String(crypto.randomInt(100000, 1000000)); }
async function uniquePin() {
  for (let attempt = 0; attempt < 20; attempt++) {
    const pin = makePin();
    const exists = await pool.query('SELECT 1 FROM quiz_games WHERE pin=$1 AND status <> $2 LIMIT 1', [pin, 'finished']);
    if (!exists.rowCount && !games.has(pin)) return pin;
  }
  throw new Error('Bo\'sh xona kodi topilmadi.');
}

function questionData(game, index) {
  const q = game.questions[index];
  return { index, total: game.questions.length, title: q.title, scenario: q.scenario, category: q.category,
    duration: q.duration, choices: q.choices, team: team.map(({ name, role, tag }) => ({ name, role, tag })) };
}

async function standings(gameId) {
  const result = await pool.query(`SELECT id, nickname, emoji, score, correct_count, owner_correct_count,
    answer_time_ms, joined_at FROM quiz_players WHERE game_id=$1
    ORDER BY score DESC, answer_time_ms ASC, correct_count DESC, owner_correct_count DESC, joined_at ASC, lower(nickname) ASC`, [gameId]);
  return result.rows.map((p, i) => ({ rank: i + 1, id: p.id, nickname: p.nickname, emoji: p.emoji, score: p.score,
    correct: p.correct_count, delegated: p.owner_correct_count, answerTimeMs: Number(p.answer_time_ms) }));
}

function emitToAdmin(game, event, data) {
  const sock = io.sockets.sockets.get(game.hostSocket);
  if (sock) sock.emit(event, data);
}

function sendStandings(game) {
  standings(game.id).then(rows => emitToAdmin(game, 'leaderboard', { standings: rows }));
}

function getPlayerSocket(game, playerId) {
  const player = game.players.get(playerId);
  if (!player || !player.socketId) return null;
  return io.sockets.sockets.get(player.socketId);
}

function emitPlayerProgress(game) {
  const progress = [...game.players.entries()].map(([id, p]) => {
    const state = game.playerState.get(id);
    return {
      playerId: id, nickname: p.nickname, emoji: p.emoji,
      currentQuestion: state ? state.questionIndex + 1 : 0,
      totalQuestions: game.questions.length,
      finished: game.playerFinished.has(id),
      connected: p.socketId != null
    };
  });
  emitToAdmin(game, 'player_progress', { players: progress, finished: game.playerFinished.size, total: game.players.size });
}

function sendQuestionToPlayer(game, playerId, questionIndex) {
  if (game.status !== 'active') return;
  if (questionIndex >= game.questions.length) {
    game.playerFinished.add(playerId);
    const sock = getPlayerSocket(game, playerId);
    if (sock) sock.emit('all_questions_done', { message: 'Barcha savollarga javob berdingiz! Natijani kuting...' });
    emitPlayerProgress(game);
    checkAllFinished(game);
    return;
  }

  const oldState = game.playerState.get(playerId);
  if (oldState && oldState.timer) clearTimeout(oldState.timer);

  const q = game.questions[questionIndex];
  const newState = { questionIndex, startedAt: Date.now(), timer: null };
  game.playerState.set(playerId, newState);

  const sock = getPlayerSocket(game, playerId);
  if (sock) sock.emit('question_started', questionData(game, questionIndex));

  newState.timer = setTimeout(() => {
    handlePlayerTimeout(game, playerId, questionIndex).catch(console.error);
  }, q.duration * 1000);

  emitPlayerProgress(game);
}

async function handlePlayerTimeout(game, playerId, questionIndex) {
  if (game.status !== 'active') return;
  const state = game.playerState.get(playerId);
  if (!state || state.questionIndex !== questionIndex) return;

  const existing = await pool.query('SELECT 1 FROM quiz_answers WHERE player_id=$1 AND question_index=$2', [playerId, questionIndex]);
  if (existing.rowCount > 0) return;

  const q = game.questions[questionIndex];
  const player = game.players.get(playerId);

  await pool.query(`INSERT INTO quiz_answers(game_id,player_id,question_index,choice_index,owner_name,
    decision_correct,owner_correct,elapsed_ms,points,decision_points,delegation_points)
    VALUES($1,$2,$3,NULL,NULL,FALSE,FALSE,$4,0,0,0) ON CONFLICT(player_id,question_index) DO NOTHING`,
    [game.id, playerId, questionIndex, q.duration * 1000]);
  await pool.query('UPDATE quiz_players SET answer_time_ms=answer_time_ms+$1 WHERE id=$2', [q.duration * 1000, playerId]);

  const sock = getPlayerSocket(game, playerId);
  if (sock) {
    sock.emit('answer_result', {
      questionIndex, bestIndex: q.correct, bestOwner: q.owner, explanation: q.explanation,
      choiceScores: q.scores || [0, 0, 0, 0], altOwners: q.altOwners || [],
      results: [{ playerId, decisionPoints: 0, delegationPoints: 0, points: 0 }],
      timedOut: true
    });
  }

  emitToAdmin(game, 'player_answered', {
    playerId, nickname: player?.nickname || '', emoji: player?.emoji || '',
    choiceIndex: null, ownerName: null,
    decisionPoints: 0, delegationPoints: 0, points: 0,
    elapsedMs: q.duration * 1000, questionIndex, timedOut: true
  });

  sendStandings(game);
  setTimeout(() => sendQuestionToPlayer(game, playerId, questionIndex + 1), RESULT_DELAY);
}

async function checkAllFinished(game) {
  if (game.status !== 'active') return;
  if (game.playerFinished.size >= game.players.size) {
    await finishGame(game);
  }
}

async function forceFinishGame(game) {
  if (!game || game.status !== 'active') return;
  for (const [playerId] of game.players) {
    if (game.playerFinished.has(playerId)) continue;
    const state = game.playerState.get(playerId);
    if (!state) continue;
    if (state.timer) clearTimeout(state.timer);
    const q = game.questions[state.questionIndex];
    const elapsed = Math.min(q.duration * 1000, Date.now() - state.startedAt);
    await pool.query(`INSERT INTO quiz_answers(game_id,player_id,question_index,choice_index,owner_name,
      decision_correct,owner_correct,elapsed_ms,points,decision_points,delegation_points)
      VALUES($1,$2,$3,NULL,NULL,FALSE,FALSE,$4,0,0,0) ON CONFLICT(player_id,question_index) DO NOTHING`,
      [game.id, playerId, state.questionIndex, elapsed]).catch(() => {});
    await pool.query('UPDATE quiz_players SET answer_time_ms=answer_time_ms+$1 WHERE id=$2', [elapsed, playerId]).catch(() => {});
  }
  await finishGame(game);
}

async function finishGame(game) {
  if (!game || game.status === 'finished') return;
  game.status = 'finished';
  if (game.masterTimer) clearTimeout(game.masterTimer);
  if (game.timerInterval) clearInterval(game.timerInterval);
  for (const [, state] of game.playerState) {
    if (state.timer) clearTimeout(state.timer);
  }
  await pool.query('UPDATE quiz_games SET status=$1, finished_at=NOW() WHERE id=$2', ['finished', game.id]);
  const rows = await standings(game.id);
  for (const row of rows) await pool.query('UPDATE quiz_players SET final_rank=$1 WHERE id=$2', [row.rank, row.id]);
  io.to(game.pin).emit('game_finished', { standings: rows, pin: game.pin, title: game.title });
}

function broadcastRoomUpdate(game) {
  io.to(game.pin).emit('room_update', {
    count: game.players.size,
    players: [...game.players.values()].map(p => ({ nickname: p.nickname, emoji: p.emoji, connected: p.socketId != null }))
  });
}

io.on('connection', socket => {
  socket.on('host_create', async (payload = {}, ack = () => {}) => {
    try {
      const quiz = quizzes.find(item => item.id === payload.quizId);
      if (!quiz) return ack({ ok: false, error: 'O\'yinni tanlang.' });
      const title = quiz.title;
      const pin = await uniquePin();
      const id = crypto.randomUUID();
      await pool.query('INSERT INTO quiz_games(id,pin,title,status,total_questions,quiz_id) VALUES($1,$2,$3,$4,$5,$6)', [id, pin, title, 'lobby', quiz.questions.length, quiz.id]);
      for (const [questionIndex, question] of quiz.questions.entries()) {
        await pool.query(`INSERT INTO quiz_questions(game_id,question_index,title,scenario,category,choices,correct_index,correct_owner,explanation,duration_seconds,choice_scores,alt_owners)
          VALUES($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11::jsonb,$12::jsonb)`, [id, questionIndex, question.title, question.scenario, question.category,
          JSON.stringify(question.choices), question.correct, question.owner, question.explanation, question.duration,
          JSON.stringify(question.scores || [0, 0, 0, 0]), JSON.stringify(question.altOwners || [])]);
      }
      const game = { id, pin, title, quizId: quiz.id, questions: quiz.questions, status: 'lobby', hostSocket: socket.id,
        players: new Map(), playerState: new Map(), playerFinished: new Set(),
        masterTimer: null, timerInterval: null, endTime: 0, duration: 0 };
      games.set(pin, game); socket.join(pin); socket.data.hostPin = pin;
      ack({ ok: true, pin, title, quizId: quiz.id, questions: quiz.questions.length, joinUrl: `${PLAYER_URL}/?join=${pin}` });
      broadcastRoomUpdate(game);
    } catch (error) { console.error(error); ack({ ok: false, error: 'Xona ochilmadi.' }); }
  });

  socket.on('player_join', async (payload = {}, ack = () => {}) => {
    try {
      const pin = String(payload.pin || '').replace(/\D/g, '').slice(0, 6);
      const nickname = String(payload.nickname || '').trim().replace(/\s+/g, ' ').slice(0, 24);
      const emoji = allowedEmojis.has(payload.emoji) ? payload.emoji : '😀';
      if (!/^\d{6}$/.test(pin)) return ack({ ok: false, error: '6 xonali xona kodini kiriting.' });
      if (nickname.length < 2) return ack({ ok: false, error: 'Ism kamida 2 ta belgidan iborat bo\'lsin.' });
      const game = games.get(pin);
      if (!game || game.status !== 'lobby') return ack({ ok: false, error: 'Bu xona topilmadi yoki o\'yin boshlangan.' });
      const playerId = crypto.randomUUID();
      await pool.query('INSERT INTO quiz_players(id,game_id,nickname,emoji) VALUES($1,$2,$3,$4)', [playerId, game.id, nickname, emoji]);
      const player = { id: playerId, nickname, emoji, socketId: socket.id };
      game.players.set(playerId, player); socket.join(pin); socket.data.playerId = playerId; socket.data.pin = pin;
      ack({ ok: true, playerId, nickname, emoji, pin, title: game.title });
      broadcastRoomUpdate(game);
    } catch (error) {
      if (error.code === '23505') return ack({ ok: false, code: 'nickname_taken', error: 'Bu nik band — boshqa nik tanlang.' });
      console.error(error); ack({ ok: false, error: 'Xonaga qo\'shilishda xatolik yuz berdi.' });
    }
  });

  socket.on('player_rejoin', async (payload = {}, ack = () => {}) => {
    try {
      const pin = String(payload.pin || '');
      const playerId = String(payload.playerId || '');
      const game = games.get(pin);
      if (!game || !game.players.has(playerId)) return ack({ ok: false, error: 'O\'yin topilmadi.' });
      const player = game.players.get(playerId);
      player.socketId = socket.id;
      socket.join(pin);
      socket.data.playerId = playerId;
      socket.data.pin = pin;

      if (game.status === 'lobby') {
        ack({ ok: true, status: 'lobby', pin, title: game.title, nickname: player.nickname, emoji: player.emoji });
        broadcastRoomUpdate(game);
      } else if (game.status === 'active') {
        const score = await pool.query('SELECT score FROM quiz_players WHERE id=$1', [playerId]);
        ack({ ok: true, status: 'active', pin, title: game.title, nickname: player.nickname, emoji: player.emoji,
          score: Number(score.rows[0]?.score || 0) });
        if (game.playerFinished.has(playerId)) {
          socket.emit('all_questions_done', { message: 'Barcha savollarga javob berdingiz! Natijani kuting...' });
        } else {
          const state = game.playerState.get(playerId);
          if (state) {
            const q = game.questions[state.questionIndex];
            const elapsed = Date.now() - state.startedAt;
            const remaining = Math.max(0, q.duration * 1000 - elapsed);
            if (remaining > 1000) {
              const qData = questionData(game, state.questionIndex);
              qData.duration = Math.ceil(remaining / 1000);
              socket.emit('question_started', qData);
            } else {
              sendQuestionToPlayer(game, playerId, state.questionIndex + 1);
            }
          } else {
            sendQuestionToPlayer(game, playerId, 0);
          }
        }
      } else if (game.status === 'finished') {
        const rows = await standings(game.id);
        ack({ ok: true, status: 'finished', pin, title: game.title, nickname: player.nickname, emoji: player.emoji });
        socket.emit('game_finished', { standings: rows, pin: game.pin, title: game.title });
      }
    } catch (error) { console.error(error); ack({ ok: false, error: 'Qayta ulanishda xatolik.' }); }
  });

  socket.on('host_start', (payload = {}, ack = () => {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (!game || game.hostSocket !== socket.id || game.status !== 'lobby') return ack({ ok: false, error: 'Xonani boshlash imkoni yo\'q.' });
    if (game.players.size === 0) return ack({ ok: false, error: 'Avval kamida bitta o\'yinchi qo\'shilsin.' });
    const gameDuration = Math.max(1, Math.min(120, Number(payload.duration) || 15));
    game.status = 'active';
    game.duration = gameDuration;
    game.endTime = Date.now() + gameDuration * 60000 + 3000;
    pool.query('UPDATE quiz_games SET status=$1, started_at=NOW() WHERE id=$2', ['active', game.id]).catch(console.error);
    ack({ ok: true, duration: gameDuration });

    io.to(pin).emit('countdown', { seconds: 3, title: game.title, totalQuestions: game.questions.length });
    setTimeout(() => io.to(pin).emit('countdown_tick', { seconds: 2 }), 1000);
    setTimeout(() => io.to(pin).emit('countdown_tick', { seconds: 1 }), 2000);
    setTimeout(() => {
      io.to(pin).emit('countdown_tick', { seconds: 0 });
      for (const [playerId] of game.players) {
        sendQuestionToPlayer(game, playerId, 0);
      }
      emitPlayerProgress(game);
    }, 3000);

    game.masterTimer = setTimeout(() => { forceFinishGame(game).catch(console.error); }, gameDuration * 60000 + 3000);
    game.timerInterval = setInterval(() => {
      const remaining = Math.max(0, game.endTime - Date.now());
      emitToAdmin(game, 'game_timer', { remaining });
      if (remaining <= 0) clearInterval(game.timerInterval);
    }, 1000);
  });

  socket.on('host_add_time', (payload = {}, ack = () => {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (!game || game.hostSocket !== socket.id || game.status !== 'active') return ack({ ok: false });
    const addMinutes = Math.max(1, Math.min(30, Number(payload.minutes) || 2));
    game.endTime += addMinutes * 60000;
    if (game.masterTimer) clearTimeout(game.masterTimer);
    const remaining = Math.max(0, game.endTime - Date.now());
    game.masterTimer = setTimeout(() => { forceFinishGame(game).catch(console.error); }, remaining);
    ack({ ok: true, remaining });
    emitToAdmin(game, 'game_timer', { remaining });
  });

  socket.on('host_stop', (payload = {}, ack = () => {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (!game || game.hostSocket !== socket.id || game.status !== 'active') return ack({ ok: false });
    ack({ ok: true });
    forceFinishGame(game).catch(console.error);
  });

  socket.on('submit_answer', async (payload = {}, ack = () => {}) => {
    const pin = socket.data.pin;
    const game = games.get(pin);
    const playerId = socket.data.playerId;
    if (!game || game.status !== 'active' || !game.players.has(playerId)) return ack({ ok: false, error: 'Hozir javob qabul qilinmayapti.' });

    const state = game.playerState.get(playerId);
    if (!state) return ack({ ok: false, error: 'Savol topilmadi.' });
    const questionIndex = state.questionIndex;
    const q = game.questions[questionIndex];
    const choiceIndex = Number(payload.choiceIndex);
    const ownerName = String(payload.ownerName || '');
    if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= q.choices.length || !team.some(p => p.name === ownerName))
      return ack({ ok: false, error: 'Qaror va mas\'ul xodimni tanlang.' });

    if (state.timer) clearTimeout(state.timer);

    const elapsed = Math.max(0, Math.min(q.duration * 1000, Date.now() - state.startedAt));
    const scores = q.scores || [0, 0, 0, 0];
    const decisionPoints = scores[choiceIndex] || 0;
    const isBestOwner = ownerName === q.owner;
    const isAltOwner = (q.altOwners || []).includes(ownerName);
    const delegationPoints = isBestOwner ? 40 : (isAltOwner ? 20 : 0);
    const points = decisionPoints + delegationPoints;
    const decisionCorrect = choiceIndex === q.correct;
    const ownerCorrect = isBestOwner;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(`INSERT INTO quiz_answers(game_id,player_id,question_index,choice_index,owner_name,
        decision_correct,owner_correct,elapsed_ms,points,decision_points,delegation_points)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
        [game.id, playerId, questionIndex, choiceIndex, ownerName, decisionCorrect, ownerCorrect, elapsed, points, decisionPoints, delegationPoints]);
      await client.query(`UPDATE quiz_players SET score=score+$1, correct_count=correct_count+$2,
        owner_correct_count=owner_correct_count+$3, answer_time_ms=answer_time_ms+$4 WHERE id=$5`,
        [points, Number(decisionCorrect), Number(ownerCorrect), elapsed, playerId]);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK').catch(() => {});
      if (error.code === '23505') return ack({ ok: false, error: 'Javobingiz qabul qilingan.' });
      console.error(error); return ack({ ok: false, error: 'Javobni saqlashda xatolik.' });
    } finally { client.release(); }

    try {
      const player = game.players.get(playerId);
      ack({ ok: true, points, decisionPoints, delegationPoints, decisionCorrect, ownerCorrect });
      socket.emit('answer_received', { points, decisionPoints, delegationPoints });

      socket.emit('answer_result', {
        questionIndex, bestIndex: q.correct, bestOwner: q.owner, explanation: q.explanation,
        choiceScores: q.scores || [0, 0, 0, 0], altOwners: q.altOwners || [],
        results: [{ playerId, decisionPoints, delegationPoints, points }]
      });

      emitToAdmin(game, 'player_answered', {
        playerId, nickname: player?.nickname || '', emoji: player?.emoji || '',
        choiceIndex, ownerName, decisionPoints, delegationPoints, points,
        elapsedMs: elapsed, questionIndex, timedOut: false
      });

      sendStandings(game);
      emitPlayerProgress(game);
      setTimeout(() => sendQuestionToPlayer(game, playerId, questionIndex + 1), RESULT_DELAY);
    } catch (error) { console.error(error); }
  });

  socket.on('host_standings', (payload = {}) => {
    const pin = String(payload.pin || socket.data.hostPin || '');
    const game = games.get(pin);
    if (game && game.hostSocket === socket.id) sendStandings(game);
  });

  socket.on('disconnect', () => {
    const pin = socket.data.pin, playerId = socket.data.playerId;
    const game = games.get(pin);
    if (game && playerId) {
      const player = game.players.get(playerId);
      if (player) {
        player.socketId = null;
        if (game.status === 'lobby') broadcastRoomUpdate(game);
      }
    }
  });
});

initDb().then(() => httpServer.listen(PORT, '0.0.0.0', () => console.log(`BiznesLab Live Quiz listening on ${PORT}`)))
  .catch(error => { console.error('Database initialization failed:', error); process.exit(1); });

process.on('SIGTERM', async () => { await pool.end(); process.exit(0); });
