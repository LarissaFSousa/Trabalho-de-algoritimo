import { Router } from 'express';
import { getDashboardData } from '../services/dashboardService.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const data = await getDashboardData();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao carregar dashboard' });
  }
});

export default router;
