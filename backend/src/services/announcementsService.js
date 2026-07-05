import prisma from '../lib/prisma.js';

export async function getAllAnnouncements() {
  return prisma.announcement.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function createAnnouncement({ title, content, type = 'geral' }) {
  const announcement = await prisma.announcement.create({
    data: {
      id:   'ann-' + Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString('pt-BR'),
      type
    }
  });

  await prisma.notification.create({
    data: {
      id:      'notif-' + Date.now(),
      message: `Novo comunicado publicado: "${title}"`,
      type:    'warning'
    }
  });

  return announcement;
}
