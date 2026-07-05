import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { getAllForms, createForm } from '../services/formsService.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    res.json(await getAllForms());
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar formulários' });
  }
});

router.post('/', validate(['questions']), async (req, res) => {
  try {
    const form = await createForm(req.body);
    res.status(201).json(form);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar formulário' });
  }
});

export default router;
