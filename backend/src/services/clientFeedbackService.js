import prisma from '../lib/prisma.js';
export async function createClientFeedback({ userId, anonymous, rating, category, text, contact }) {
  const fb = await prisma.clientFeedback.create({ data: { id: 'cfb-' + Date.now(), userId: anonymous ? null : (userId || null), anonymous: !!anonymous, rating, category, text, contact: contact || null } });
  await prisma.notification.create({ data: { id: 'notif-' + Date.now(), message: `Novo feedback de cliente — categoria: ${category}`, type: 'info' } });
  return fb;
}
export async function getClientFeedbacks({ category, status } = {}) {
  const where = {};
  if (category) where.category = category;
  if (status) where.status = status;
  return prisma.clientFeedback.findMany({ where, orderBy: { createdAt: 'desc' }, include: { user: { select: { name: true, email: true } } } });
}
export async function getMyFeedbacks(userId) {
  return prisma.clientFeedback.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
}
