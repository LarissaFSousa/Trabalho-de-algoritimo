import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { getAllForms, createForm } from '../services/formsService.js';
const router = Router();
router.get('/', async (req,res) => { try { res.json(await getAllForms()); } catch(e) { res.status(500).json({ error: 'Erro ao listar formulários' }); } });
router.post('/', validate(['questions']), async (req,res) => { try { res.status(201).json(await createForm(req.body)); } catch(e) { console.error(e); res.status(500).json({ error: 'Erro ao criar formulário' }); } });
export default router;
