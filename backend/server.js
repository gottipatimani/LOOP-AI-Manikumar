import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const mysqlConfig = {
  host: process.env.MYSQL_HOST || '127.0.0.1',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || 'tanmay2305',
  database: process.env.MYSQL_DATABASE || 'loop_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

let pool = null;
let classifier = null;
const memoryState = {
  users: [],
  profiles: new Map(),
  feedback: [],
  insights: [],
};

class SimpleSentimentModel {
  constructor() {
    this.vocabulary = new Map();
    this.classCounts = { positive: 0, negative: 0 };
    this.tokenCounts = { positive: 0, negative: 0 };
  }

  train(examples) {
    for (const example of examples) {
      const tokens = this.tokenize(example.text);
      for (const token of tokens) {
        const existing = this.vocabulary.get(token) || new Map();
        existing.set(example.label, (existing.get(example.label) || 0) + 1);
        this.vocabulary.set(token, existing);
      }
      this.classCounts[example.label] += 1;
      this.tokenCounts[example.label] += this.tokenize(example.text).length;
    }
  }

  tokenize(text) {
    return text.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean);
  }

  predict(text) {
    const tokens = this.tokenize(text);
    const scores = {
      positive: Math.log((this.classCounts.positive || 1) / (this.classCounts.positive + this.classCounts.negative || 1)),
      negative: Math.log((this.classCounts.negative || 1) / (this.classCounts.positive + this.classCounts.negative || 1)),
    };
    for (const token of tokens) {
      const positiveCount = this.vocabulary.get(token)?.get('positive') || 0;
      const negativeCount = this.vocabulary.get(token)?.get('negative') || 0;
      const positiveProb = (positiveCount + 1) / (this.tokenCounts.positive + this.vocabulary.size + 1);
      const negativeProb = (negativeCount + 1) / (this.tokenCounts.negative + this.vocabulary.size + 1);
      scores.positive += Math.log(positiveProb);
      scores.negative += Math.log(negativeProb);
    }
    return scores.positive >= scores.negative ? 'positive' : 'negative';
  }
}

function buildClassifier() {
  const model = new SimpleSentimentModel();
  model.train([
    { label: 'positive', text: 'love amazing helpful great delightful smooth easy' },
    { label: 'positive', text: 'excellent fast intuitive beautiful friendly supportive' },
    { label: 'negative', text: 'bug issue broken slow frustrating awful confusing' },
    { label: 'negative', text: 'hate painful terrible crash error difficult' },
  ]);
  return model;
}

function getToken(req) {
  const authorization = req.get('authorization') || '';
  const token = authorization.startsWith('Bearer ') ? authorization.replace('Bearer ', '') : req.headers['x-token'];
  return typeof token === 'string' ? token : '';
}

function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET || 'loop-dev-secret', { expiresIn: '7d' });
}

function verifyToken(req, res, next) {
  const token = getToken(req);
  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'loop-dev-secret');
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

function seedMemoryState() {
  memoryState.users = [];
  memoryState.profiles = new Map();
  memoryState.feedback = [
    { id: 1, user_id: 1, customer: 'Ava Chen', handle: '@avachen', channel: 'app', sentiment: 'positive', theme: 'Onboarding friction', status: 'new', message: 'The onboarding flow is much smoother now and I reached value quickly.', score: 89, created_at: new Date().toISOString() },
    { id: 2, user_id: 1, customer: 'Diego Rossi', handle: '@diegorossi', channel: 'email', sentiment: 'negative', theme: 'Mobile experience', status: 'in_review', message: 'The analytics tab crashes on iOS after opening the report view.', score: 34, created_at: new Date().toISOString() },
    { id: 3, user_id: 1, customer: 'Priya Patel', handle: '@priyapatel', channel: 'survey', sentiment: 'neutral', theme: 'Pricing concerns', status: 'actioned', message: 'We would love a startup-friendly plan for smaller teams.', score: 61, created_at: new Date().toISOString() },
  ];
  memoryState.insights = [
    { id: 1, user_id: 1, title: 'Mobile crashes trending up', detail: 'iOS analytics issues are surfacing in new feedback this week.', severity: 'high' },
    { id: 2, user_id: 1, title: 'Users love the Themes view', detail: 'Positive sentiment remains strong around the AI themes surface.', severity: 'positive' },
  ];
}

async function initDb() {
  try {
    const connection = await mysql.createConnection({
      host: mysqlConfig.host,
      port: mysqlConfig.port,
      user: mysqlConfig.user,
      password: mysqlConfig.password,
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${mysqlConfig.database}\``);
    await connection.end();

    pool = mysql.createPool(mysqlConfig);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(100) DEFAULT 'Member',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL UNIQUE,
        timezone VARCHAR(100) DEFAULT 'UTC',
        language VARCHAR(100) DEFAULT 'English',
        bio TEXT,
        team VARCHAR(100) DEFAULT 'Product',
        joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS feedback_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        customer VARCHAR(255),
        handle VARCHAR(255),
        channel VARCHAR(50),
        sentiment VARCHAR(50),
        theme VARCHAR(255),
        status VARCHAR(50) DEFAULT 'new',
        message TEXT NOT NULL,
        score INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS ai_insights (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        title VARCHAR(255) NOT NULL,
        detail TEXT NOT NULL,
        severity VARCHAR(50) DEFAULT 'medium',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    try {
      await pool.query('ALTER TABLE ai_insights ADD COLUMN user_id INT');
      await pool.query('ALTER TABLE ai_insights ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL');
    } catch (e) {
      // Ignore if column already exists
    }

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', ['demo@loop.app']);
    if (!existing.length) {
      const hash = await bcrypt.hash('Password123!', 10);
      const [result] = await pool.query('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', ['Demo User', 'demo@loop.app', hash, 'Admin']);
      const userId = result.insertId;
      await pool.query('INSERT INTO profiles (user_id, timezone, language, team, bio) VALUES (?, ?, ?, ?, ?)', [userId, 'Europe/Berlin', 'English', 'Product', 'Demo workspace owner']);
    }

    const [seedRows] = await pool.query('SELECT COUNT(*) as count FROM feedback_items');
    if (seedRows[0].count === 0) {
      const initialFeedback = [
        { customer: 'Ava Chen', handle: '@avachen', channel: 'app', sentiment: 'positive', theme: 'Onboarding friction', status: 'new', message: 'The onboarding flow is much smoother now and I reached value quickly.', score: 89 },
        { customer: 'Diego Rossi', handle: '@diegorossi', channel: 'email', sentiment: 'negative', theme: 'Mobile experience', status: 'in_review', message: 'The analytics tab crashes on iOS after opening the report view.', score: 34 },
        { customer: 'Priya Patel', handle: '@priyapatel', channel: 'survey', sentiment: 'neutral', theme: 'Pricing concerns', status: 'actioned', message: 'We would love a startup-friendly plan for smaller teams.', score: 61 },
      ];
      for (const item of initialFeedback) {
        await pool.query('INSERT INTO feedback_items (customer, handle, channel, sentiment, theme, status, message, score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [item.customer, item.handle, item.channel, item.sentiment, item.theme, item.status, item.message, item.score]);
      }
    }

    const [insightRows] = await pool.query('SELECT COUNT(*) as count FROM ai_insights');
    if (insightRows[0].count === 0) {
      const [demoUser] = await pool.query('SELECT id FROM users WHERE email = ?', ['demo@loop.app']);
      const seedUserId = demoUser.length ? demoUser[0].id : null;

      await pool.query('INSERT INTO ai_insights (user_id, title, detail, severity) VALUES (?, ?, ?, ?)', [seedUserId, 'Mobile crashes trending up', 'iOS analytics issues are surfacing in new feedback this week.', 'high']);
      await pool.query('INSERT INTO ai_insights (user_id, title, detail, severity) VALUES (?, ?, ?, ?)', [seedUserId, 'Users love the Themes view', 'Positive sentiment remains strong around the AI themes surface.', 'positive']);
    }

    classifier = buildClassifier();
    console.log(`MySQL backend ready at http://localhost:${port}`);
  } catch (error) {
    pool = null;
    seedMemoryState();
    classifier = buildClassifier();
    console.log(`MySQL unavailable; using in-memory data store at http://localhost:${port}`);
  }
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, database: pool ? mysqlConfig.database : 'memory' });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }
    if (!pool) {
      const existing = memoryState.users.find((entry) => entry.email === email);
      if (existing) {
        return res.status(409).json({ message: 'That email is already registered.' });
      }
      const passwordHash = await bcrypt.hash(password, 10);
      const user = { id: Date.now(), name, email, password_hash: passwordHash, role: 'Member' };
      memoryState.users.push(user);
      memoryState.profiles.set(user.id, { user_id: user.id, timezone: 'UTC', language: 'English', team: 'Product', bio: 'New LOOP member', joined_at: new Date().toISOString() });
      const token = signToken({ id: user.id, email });
      return res.json({ token, user: { id: user.id, name, email, role: user.role } });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', [name, email, passwordHash, 'Member']);
    const userId = result.insertId;
    await pool.query('INSERT INTO profiles (user_id, timezone, language, team, bio) VALUES (?, ?, ?, ?, ?)', [userId, 'UTC', 'English', 'Product', 'New LOOP member']);
    const token = signToken({ id: userId, email });
    res.json({ token, user: { id: userId, name, email, role: 'Member' } });
  } catch (error) {
    if (error?.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'That email is already registered.' });
    }
    console.error(error);
    res.status(500).json({ message: 'Registration failed.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!pool) {
      const user = memoryState.users.find((entry) => entry.email === email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials.' });
      }
      const match = await bcrypt.compare(password, user.password_hash);
      if (!match) {
        return res.status(401).json({ message: 'Invalid credentials.' });
      }
      const token = signToken({ id: user.id, email: user.email });
      return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    }

    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }
    const token = signToken({ id: user.id, email: user.email });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Login failed.' });
  }
});

app.get('/api/auth/me', verifyToken, async (req, res) => {
  try {
    if (!pool) {
      const user = memoryState.users.find((entry) => entry.id === req.user.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found.' });
      }
      const profile = memoryState.profiles.get(user.id) || {};
      return res.json({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          timezone: profile.timezone || 'UTC',
          language: profile.language || 'English',
          team: profile.team || 'Product',
          bio: profile.bio || '',
          joinedAt: profile.joined_at,
          initials: (user.name || '').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase(),
        },
      });
    }

    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.user.id]);
    const user = rows[0];
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    const [profileRows] = await pool.query('SELECT * FROM profiles WHERE user_id = ?', [user.id]);
    const profile = profileRows[0] || {};
    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        timezone: profile.timezone || 'UTC',
        language: profile.language || 'English',
        team: profile.team || 'Product',
        bio: profile.bio || '',
        joinedAt: profile.joined_at,
        initials: (user.name || '').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase(),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load profile.' });
  }
});

app.put('/api/profile', verifyToken, async (req, res) => {
  try {
    const { name, timezone, language, team, bio } = req.body || {};
    if (!pool) {
      const user = memoryState.users.find((entry) => entry.id === req.user.id);
      if (user) {
        user.name = name || user.name;
      }
      memoryState.profiles.set(req.user.id, {
        user_id: req.user.id,
        timezone: timezone || 'UTC',
        language: language || 'English',
        team: team || 'Product',
        bio: bio || '',
        joined_at: new Date().toISOString(),
      });
      return res.json({ ok: true });
    }

    await pool.query('UPDATE users SET name = ? WHERE id = ?', [name, req.user.id]);
    await pool.query('INSERT INTO profiles (user_id, timezone, language, team, bio) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE timezone = VALUES(timezone), language = VALUES(language), team = VALUES(team), bio = VALUES(bio)', [req.user.id, timezone || 'UTC', language || 'English', team || 'Product', bio || '']);
    res.json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Profile update failed.' });
  }
});

app.get('/api/dashboard', verifyToken, async (req, res) => {
  try {
    const computeTrend = (items) => {
      const days = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d.toISOString().split('T')[0];
      });
      return days.map((day, index) => {
        const dayItems = items.filter((item) => (item.created_at || new Date().toISOString()).toString().startsWith(day));
        return {
          date: `D${index + 1}`,
          volume: dayItems.length,
          positive: dayItems.filter((i) => i.sentiment === 'positive').length,
          negative: dayItems.filter((i) => i.sentiment === 'negative').length,
          neutral: dayItems.filter((i) => i.sentiment === 'neutral').length,
        };
      });
    };

    if (!pool) {
      const userFeedback = memoryState.feedback.filter((item) => item.user_id === req.user.id);
      const userInsights = memoryState.insights.filter((item) => item.user_id === req.user.id);
      const total = userFeedback.length;
      const positive = userFeedback.filter((item) => item.sentiment === 'positive').length;
      const negative = userFeedback.filter((item) => item.sentiment === 'negative').length;
      const neutral = userFeedback.filter((item) => item.sentiment === 'neutral').length;
      const survey = userFeedback.filter((item) => item.channel === 'survey').length;
      const avgScore = userFeedback.length ? Math.round(userFeedback.reduce((sum, item) => sum + Number(item.score), 0) / userFeedback.length) : 0;
      const trend = computeTrend(userFeedback);
      return res.json({ total, positive, negative, neutral, avgScore, survey, trend, insights: userInsights, feedback: userFeedback.slice(0, 8) });
    }

    const [feedbackRows] = await pool.query('SELECT * FROM feedback_items WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    const [insightRows] = await pool.query('SELECT * FROM ai_insights WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    const total = feedbackRows.length;
    const positive = feedbackRows.filter((item) => item.sentiment === 'positive').length;
    const negative = feedbackRows.filter((item) => item.sentiment === 'negative').length;
    const neutral = feedbackRows.filter((item) => item.sentiment === 'neutral').length;
    const survey = feedbackRows.filter((item) => item.channel === 'survey').length;
    const avgScore = feedbackRows.length ? Math.round(feedbackRows.reduce((sum, item) => sum + Number(item.score), 0) / feedbackRows.length) : 0;

    const trend = computeTrend(feedbackRows);

    const insights = insightRows.map((item) => ({ title: item.title, detail: item.detail, severity: item.severity }));
    res.json({ total, positive, negative, neutral, avgScore, survey, trend, insights, feedback: feedbackRows.slice(0, 8) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load dashboard.' });
  }
});

app.get('/api/feedback', verifyToken, async (req, res) => {
  try {
    if (!pool) {
      return res.json(memoryState.feedback.filter(item => item.user_id === req.user.id));
    }
    const [rows] = await pool.query('SELECT * FROM feedback_items WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load feedback.' });
  }
});

app.post('/api/feedback', verifyToken, async (req, res) => {
  try {
    const { customer, handle, channel, theme, message } = req.body || {};
    if (!pool) {
      const sentiment = classifier.predict(message || '');
      const score = Math.max(45, Math.min(95, 55 + (message.length % 20)));
      const item = { id: Date.now(), user_id: req.user.id, customer: customer || 'Anonymous', handle: handle || '@anonymous', channel: channel || 'app', sentiment, theme: theme || 'General feedback', status: 'new', message: message || 'New feedback', score, created_at: new Date().toISOString() };
      memoryState.feedback.unshift(item);
      return res.status(201).json({ id: item.id, sentiment, score });
    }

    const sentiment = classifier.predict(message || '');
    const score = Math.max(45, Math.min(95, 55 + (message.length % 20)));
    const [result] = await pool.query('INSERT INTO feedback_items (user_id, customer, handle, channel, sentiment, theme, message, score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [req.user.id, customer || 'Anonymous', handle || '@anonymous', channel || 'app', sentiment, theme || 'General feedback', message || 'New feedback', score]);
    res.status(201).json({ id: result.insertId, sentiment, score });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Feedback submission failed.' });
  }
});

app.patch('/api/feedback/:id', verifyToken, async (req, res) => {
  try {
    if (!pool) {
      memoryState.feedback = memoryState.feedback.map((item) => item.id === Number(req.params.id) ? { ...item, status: 'actioned' } : item);
      return res.json({ ok: true });
    }
    await pool.query('UPDATE feedback_items SET status = ? WHERE id = ?', ['actioned', req.params.id]);
    res.json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to update feedback.' });
  }
});

app.get('/api/ai/insights', verifyToken, async (_req, res) => {
  try {
    if (process.env.GROQ_API_KEY) {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: 'Summarize three actionable customer feedback insights for a SaaS dashboard in simple language.' }],
          temperature: 0.7,
        }),
      });
      const payload = await response.json();
      const content = payload.choices?.[0]?.message?.content || 'AI insight unavailable';
      return res.json([{ title: 'Groq AI insight', detail: content, severity: 'positive' }]);
    }

    if (!pool) {
      return res.json(memoryState.insights.filter(item => item.user_id === req.user.id));
    }
    const [rows] = await pool.query('SELECT * FROM ai_insights WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'AI insights unavailable.' });
  }
});

app.listen(port, async () => {
  await initDb();
});
