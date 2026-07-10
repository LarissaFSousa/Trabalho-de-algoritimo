import { Router } from 'express';
import { generatePDF } from '../services/exportService.js';
const router = Router();
router.get('/pdf', async (req,res) => { try { await generatePDF(res); } catch(e) { console.error(e); res.status(500).json({ error: 'Erro ao gerar PDF' }); } });
export default router;
