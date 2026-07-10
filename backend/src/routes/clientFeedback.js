import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { authMiddleware } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { createClientFeedback, getClientFeedbacks, getMyFeedbacks } from '../services/clientFeedbackService.js';
const router = Router();
router.post('/', validate(['rating','category','text']), async (req,res) => {
  let userId = null;
  try { const t = req.headers.authorization?.split(' ')[1]; if(t) { const d = jwt.verify(t, process.env.JWT_SECRET); userId = d.id; } } catch {}
  try { const fb = await createClientFeedback({ ...req.body, userId }); res.status(201).json({ success: true, id: fb.id }); } catch(e) { console.error(e); res.status(500).json({ error: 'Erro ao salvar feedback' }); }
});
router.get('/', authMiddleware, async (req,res) => { try { res.json(await getClientFeedbacks(req.query)); } catch(e) { res.status(500).json({ error: 'Erro ao listar feedbacks' }); } });
router.get('/meus', authMiddleware, async (req,res) => { try { res.json(await getMyFeedbacks(req.user.id)); } catch(e) { res.status(500).json({ error: 'Erro ao listar seus feedbacks' }); } });
export default router;
