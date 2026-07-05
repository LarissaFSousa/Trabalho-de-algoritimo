import prisma from '../lib/prisma.js';

export async function getAllForms() {
  return prisma.form.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function createForm({ title = 'Novo Formulário', questions }) {
  const form = await prisma.form.create({
    data: {
      id: 'form-' + Date.now(),
      title,
      questions
    }
  });

  await prisma.notification.create({
    data: {
      id: 'notif-' + Date.now(),
      message: `Novo formulário criado: "${title}"`,
      type: 'success'
    }
  });

  return form;
}
