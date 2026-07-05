import { Router } from 'express';
import { getAllUsers } from '../services/usersService.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    res.json(await getAllUsers());
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar usuários' });
  }
});

export default router;
