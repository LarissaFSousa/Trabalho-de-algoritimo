import prisma from '../lib/prisma.js';
export async function getRelatoriosData({ startDate, endDate, department, formId } = {}) {
  const where = {};
  if (startDate && endDate) where.submittedAt = { gte: new Date(startDate), lte: new Date(endDate + 'T23:59:59Z') };
  if (department && department !== 'todos') where.department = department;
  if (formId && formId !== 'todos') where.formId = formId;
  const submissions = await prisma.submission.findMany({ where, orderBy: { submittedAt: 'asc' } });
  const total = submissions.length;
  const avgRating = total > 0 ? submissions.reduce((a,s) => a + s.rating, 0) / total : 0;
  const satisfactionIndex = Math.round((avgRating / 5) * 100);
  const dist = { 1:0, 2:0, 3:0, 4:0, 5:0 };
  submissions.forEach(s => { dist[s.rating] = (dist[s.rating]||0) + 1; });
  const byDept = {};
  submissions.forEach(s => { if (!byDept[s.department]) byDept[s.department]={sum:0,count:0}; byDept[s.department].sum+=s.rating; byDept[s.department].count++; });
  const byDeptResult = Object.entries(byDept).map(([name,d]) => ({ name, percent: Math.round((d.sum/d.count/5)*100) })).sort((a,b) => b.percent-a.percent);
  const monthly = {};
  submissions.forEach(s => { const key = new Date(s.submittedAt).toLocaleDateString('pt-BR',{month:'short',year:'2-digit'}); if(!monthly[key]) monthly[key]={sum:0,count:0}; monthly[key].sum+=s.rating; monthly[key].count++; });
  const evolution = Object.entries(monthly).map(([label,d]) => ({ label, value: Math.round((d.sum/d.count/5)*100) }));
  const sentiments = { insatisfatorio: submissions.filter(s=>s.rating<=2).length, neutro: submissions.filter(s=>s.rating===3).length, satisfatorio: submissions.filter(s=>s.rating===4).length, excelente: submissions.filter(s=>s.rating===5).length };
  const departments = await prisma.submission.groupBy({ by: ['department'] });
  const forms = await prisma.form.findMany({ select: { id: true, title: true } });
  return { kpis: { satisfactionIndex, total, avgRating: avgRating.toFixed(1), participationPercent: total > 0 ? Math.min(100, Math.round((total/50)*100)) : 0 }, evolution, byDept: byDeptResult, distribution: dist, sentiments, filters: { departments: departments.map(d=>d.department), forms } };
}
