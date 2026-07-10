import prisma from '../lib/prisma.js';
export async function getAllSubmissions() {
  return prisma.submission.findMany({ orderBy: { submittedAt: 'desc' } });
}
export async function createSubmission({ formId, userId, department = 'Outros', answers = {}, rating = 3 }) {
  const submission = await prisma.submission.create({ data: { id: 'sub-' + Date.now(), formId, userId: userId || 'anonymous', department, answers, rating } });
  const deptSubs = await prisma.submission.findMany({ where: { department } });
  const avg = deptSubs.reduce((acc, s) => acc + s.rating, 0) / deptSubs.length;
  await prisma.departmentStat.upsert({ where: { department }, update: { matchPercent: Math.round((avg/5)*100) }, create: { department, matchPercent: Math.round((avg/5)*100) } });
  await prisma.notification.create({ data: { id: 'notif-' + Date.now(), message: `Novo feedback recebido do departamento: ${department}`, type: 'info' } });
  return submission;
}
