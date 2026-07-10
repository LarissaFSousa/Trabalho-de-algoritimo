import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { logger }           from './middlewares/logger.js';
import authRoutes           from './routes/auth.js';
import dashboardRoutes      from './routes/dashboard.js';
import formsRoutes          from './routes/forms.js';
import submissionsRoutes    from './routes/submissions.js';
import announcementsRoutes  from './routes/announcements.js';
import usersRoutes          from './routes/users.js';
import notificationsRoutes  from './routes/notifications.js';
import exportRoutes         from './routes/export.js';
import relatoriosRoutes     from './routes/relatorios.js';
import clientFeedbackRoutes from './routes/clientFeedback.js';

dotenv.config();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = process.env.PORT || 3000;

// ─── CORS ────────────────────────────────────────────────────────────────────
app.use((req, res, next) => {
  const allowed = ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:3000'];
  const origin  = req.headers.origin;
  if (allowed.includes(origin)) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// ─── MIDDLEWARES ─────────────────────────────────────────────────────────────
app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, '../../frontend')));

// ─── ROTAS ───────────────────────────────────────────────────────────────────
app.use('/api/auth',            authRoutes);
app.use('/api/dashboard',       dashboardRoutes);
app.use('/api/forms',           formsRoutes);
app.use('/api/submissions',     submissionsRoutes);
app.use('/api/announcements',   announcementsRoutes);
app.use('/api/users',           usersRoutes);
app.use('/api/notifications',   notificationsRoutes);
app.use('/api/export',          exportRoutes);
app.use('/api/relatorios',      relatoriosRoutes);
app.use('/api/client-feedback', clientFeedbackRoutes);

// ─── ROTA RAIZ ───────────────────────────────────────────────────────────────
app.get('/', (req, res) => res.redirect('/src/pages/login.html'));

// ─── START ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => console.log(`\x1b[35m[ECHO 2.0]\x1b[0m Servidor rodando em http://localhost:${PORT}`));
