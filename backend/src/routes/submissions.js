import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { getAllSubmissions, createSubmission } from '../services/submissionsService.js';
const router = Router();
router.get('/', async (req,res) => { try { res.json(await getAllSubmissions()); } catch(e) { res.status(500).json({ error: 'Erro ao listar submissões' }); } });
router.post('/', validate(['formId']), async (req,res) => { try { const s = await createSubmission(req.body); res.status(201).json({ success: true, id: s.id }); } catch(e) { console.error(e); res.status(500).json({ error: 'Erro ao salvar submissão' }); } });
export default router;
