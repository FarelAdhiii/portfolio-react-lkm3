import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { db, User, Project, Tech, Message } from './models/Index';

dotenv.config();

interface AuthPayload {
  id: number;
  email: string;
}

interface AuthRequest extends Request {
  user?: AuthPayload;
}

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header) {
    res.status(401).json({ error: 'Token tidak ditemukan' });
    return;
  }

  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET) as AuthPayload;
    next();
  } catch {
    res.status(403).json({ error: 'Token tidak valid' });
  }
};

// --- AUTH ---
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ error: 'Email dan password wajib diisi' });
      return;
    }

    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      res.status(401).json({ error: 'Email atau password salah' });
      return;
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '1d',
    });

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// --- PROJECTS ---
app.get('/api/projects', async (_req: Request, res: Response) => {
  try {
    const projects = await Project.findAll({
      include: [
        {
          model: Tech,
          as: 'techs',
          attributes: ['id', 'name'],
          through: { attributes: [] },
        },
      ],
      order: [['created_at', 'DESC']],
    });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.post('/api/projects', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, status, image, github_url, demo_url, techNames } = req.body as {
      title?: string;
      description?: string;
      status?: string | null;
      image?: string;
      github_url?: string;
      demo_url?: string | null;
      techNames?: string[];
    };

    if (!title?.trim()) {
      res.status(400).json({ error: 'Judul proyek wajib diisi' });
      return;
    }

    const project = await Project.create({
      user_id: req.user!.id,
      title: title.trim(),
      description: description ?? null,
      status: status?.trim() || 'Completed',
      image: image ?? null,
      github_url: github_url ?? null,
      demo_url: demo_url || null,
    });

    if (Array.isArray(techNames) && techNames.length > 0) {
      const techRows = await Promise.all(
        techNames
          .map((name) => name.trim())
          .filter(Boolean)
          .map(async (name) => {
            const [tech] = await Tech.findOrCreate({ where: { name } });
            return tech;
          })
      );
      await project.setTechs(techRows);
    }

    const created = await Project.findByPk(project.id, {
      include: [
        {
          model: Tech,
          as: 'techs',
          attributes: ['id', 'name'],
          through: { attributes: [] },
        },
      ],
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

app.delete('/api/projects/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID proyek tidak valid' });
      return;
    }

    const deleted = await Project.destroy({ where: { id } });
    if (!deleted) {
      res.status(404).json({ error: 'Proyek tidak ditemukan' });
      return;
    }
    res.json({ message: 'Proyek berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// --- MESSAGES ---
app.post('/api/messages', async (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body as {
      name?: string;
      email?: string;
      message?: string;
    };

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      res.status(400).json({ error: 'Nama, email, dan pesan wajib diisi' });
      return;
    }

    const created = await Message.create({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

app.get('/api/messages', authMiddleware, async (_req: Request, res: Response) => {
  try {
    const messages = await Message.findAll({ order: [['created_at', 'DESC']] });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.delete('/api/messages/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID pesan tidak valid' });
      return;
    }

    const deleted = await Message.destroy({ where: { id } });
    if (!deleted) {
      res.status(404).json({ error: 'Pesan tidak ditemukan' });
      return;
    }
    res.json({ message: 'Pesan dihapus' });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));

db.authenticate()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`TS backend running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
  });
