import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { register, login } from '../services/authService.js';
const router = Router();
router.post('/register', validate(['name','email','password']), async (req,res) => { try { res.status(201).json(await register(req.body)); } catch(e) { res.status(400).json({ error: e.message }); } });
router.post('/login', validate(['email','password']), async (req,res) => { try { res.json(await login(req.body)); } catch(e) { res.status(401).json({ error: e.message }); } });
export default router;
