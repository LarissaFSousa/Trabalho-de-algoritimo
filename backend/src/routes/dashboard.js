import { Router } from 'express';
import { getDashboardData } from '../services/dashboardService.js';
const router = Router();
router.get('/', async (req,res) => { try { res.json(await getDashboardData()); } catch(e) { console.error(e); res.status(500).json({ error: 'Erro ao carregar dashboard' }); } });
export default router;
