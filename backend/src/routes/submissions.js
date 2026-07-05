import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { getAllSubmissions, createSubmission } from '../services/submissionsService.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    res.json(await getAllSubmissions());
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar submissões' });
  }
});

router.post('/', validate(['formId']), async (req, res) => {
  try {
    const submission = await createSubmission(req.body);
    res.status(201).json({ success: true, id: submission.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao salvar submissão' });
  }
});

export default router;
