require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Project, Tech, Message } = require('./models');

const app = express();
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'secret_key';

// Middleware: Verify JWT
const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Token tidak ditemukan' });

  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(403).json({ error: 'Token tidak valid' });
  }
};

// --- AUTH ---
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Email atau password salah' });
    }
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- PROJECTS ---
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.findAll({
      include: [{ model: Tech, attributes: ['id', 'name'], through: { attributes: [] } }],
      order: [['createdAt', 'DESC']]
    });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/projects', authMiddleware, async (req, res) => {
  try {
    const { title, description, status, image, github_url, demo_url, techNames } = req.body;
    const project = await Project.create({
      user_id: req.user.id,
      title,
      description,
      status: status || 'Completed',
      image,
      github_url,
      demo_url: demo_url || null,
    });

    if (Array.isArray(techNames) && techNames.length > 0) {
      const techInstances = await Promise.all(
        techNames.map(async (name) => {
          const [tech] = await Tech.findOrCreate({ where: { name: name.trim() } });
          return tech;
        })
      );
      if (typeof project.setTeches === 'function') {
        await project.setTeches(techInstances);
      } else if (typeof project.setTechs === 'function') {
        await project.setTechs(techInstances);
      }
    }

    const fullProject = await Project.findByPk(project.id, {
      include: [{ model: Tech, attributes: ['id', 'name'], through: { attributes: [] } }],
    });
    res.status(201).json(fullProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/projects/:id', authMiddleware, async (req, res) => {
  try {
    const deleted = await Project.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: 'Proyek tidak ditemukan' });
    res.json({ message: 'Proyek berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- MESSAGES ---
app.post('/api/messages', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newMsg = await Message.create({ name, email, message });
    res.status(201).json(newMsg);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/messages', authMiddleware, async (req, res) => {
  try {
    const messages = await Message.findAll({ order: [['createdAt', 'DESC']] });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/messages/:id', authMiddleware, async (req, res) => {
  try {
    await Message.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Pesan dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));