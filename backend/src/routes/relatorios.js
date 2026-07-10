import { Router } from 'express';
import { getRelatoriosData } from '../services/relatoriosService.js';
const router = Router();
router.get('/', async (req,res) => { try { res.json(await getRelatoriosData(req.query)); } catch(e) { console.error(e); res.status(500).json({ error: 'Erro ao carregar relatórios' }); } });
export default router;
