import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import { logger }              from './middlewares/logger.js';
import dashboardRoutes         from './routes/dashboard.js';
import formsRoutes             from './routes/forms.js';
import submissionsRoutes       from './routes/submissions.js';
import announcementsRoutes     from './routes/announcements.js';
import usersRoutes             from './routes/users.js';
import notificationsRoutes     from './routes/notifications.js';
import exportRoutes            from './routes/export.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = process.env.PORT || 3000;

// ─── MIDDLEWARES GLOBAIS ──────────────────────────────────────────────────────
app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, '../../frontend')));

// ─── ROTAS ───────────────────────────────────────────────────────────────────
app.use('/api/dashboard',     dashboardRoutes);
app.use('/api/forms',         formsRoutes);
app.use('/api/submissions',   submissionsRoutes);
app.use('/api/announcements', announcementsRoutes);
app.use('/api/users',         usersRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/export',        exportRoutes);

// ─── ROTA RAIZ ───────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.redirect('/src/pages/dashboard.html');
});

// ─── START ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\x1b[35m[ECHO 2.0]\x1b[0m Servidor rodando em http://localhost:${PORT}`);
});
