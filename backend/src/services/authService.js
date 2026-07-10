import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';

export async function register({ name, email, password, role = 'colaborador', department }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error('E-mail já cadastrado');
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { id: 'user-' + Date.now(), name, email, password: hashed, role, department: department || null } });
  const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('E-mail ou senha incorretos');
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('E-mail ou senha incorretos');
  await prisma.user.update({ where: { id: user.id }, data: { status: 'online' } });
  const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}
