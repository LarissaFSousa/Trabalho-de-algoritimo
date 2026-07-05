import { Router } from 'express';
import { getAllNotifications, markAllAsRead } from '../services/notificationsService.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    res.json(await getAllNotifications());
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar notificações' });
  }
});

router.patch('/read-all', async (req, res) => {
  try {
    await markAllAsRead();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao marcar notificações' });
  }
});

export default router;
