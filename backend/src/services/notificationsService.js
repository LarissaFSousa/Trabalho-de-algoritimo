import prisma from '../lib/prisma.js';

export async function getAllNotifications() {
  return prisma.notification.findMany({
    orderBy: { createdAt: 'desc' },
    take: 20
  });
}

export async function markAllAsRead() {
  return prisma.notification.updateMany({ data: { readStatus: true } });
}
