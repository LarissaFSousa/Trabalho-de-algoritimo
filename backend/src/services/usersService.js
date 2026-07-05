import prisma from '../lib/prisma.js';

export async function getAllUsers() {
  return prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, department: true, status: true },
    orderBy: { name: 'asc' }
  });
}
