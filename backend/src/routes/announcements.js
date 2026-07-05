import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { getAllAnnouncements, createAnnouncement } from '../services/announcementsService.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    res.json(await getAllAnnouncements());
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar comunicados' });
  }
});

router.post('/', validate(['title', 'content']), async (req, res) => {
  try {
    const ann = await createAnnouncement(req.body);
    res.status(201).json(ann);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar comunicado' });
  }
});

export default router;
