import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { getAllAnnouncements, createAnnouncement } from '../services/announcementsService.js';
const router = Router();
router.get('/', async (req,res) => { try { res.json(await getAllAnnouncements()); } catch(e) { res.status(500).json({ error: 'Erro ao listar comunicados' }); } });
router.post('/', validate(['title','content']), async (req,res) => { try { res.status(201).json(await createAnnouncement(req.body)); } catch(e) { console.error(e); res.status(500).json({ error: 'Erro ao criar comunicado' }); } });
export default router;
