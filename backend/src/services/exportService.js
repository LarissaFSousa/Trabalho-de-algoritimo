import prisma from '../lib/prisma.js';
import PDFDocument from 'pdfkit';

export async function generatePDF(res) {
  const [submissions, deptStats] = await Promise.all([
    prisma.submission.findMany({ orderBy: { submittedAt: 'desc' } }),
    prisma.departmentStat.findMany({ orderBy: { matchPercent: 'desc' } })
  ]);

  const doc = new PDFDocument({ margin: 50, size: 'A4' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="relatorio-echo.pdf"');
  doc.pipe(res);

  // Cabeçalho
  doc.fontSize(22).fillColor('#7c3ded').text('ECHO 2.0 — Relatório de Feedbacks', { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(11).fillColor('#64748b').text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, { align: 'center' });
  doc.moveDown(1.5);

  // Match por departamento
  doc.fontSize(14).fillColor('#0f172a').text('Feedback Match por Departamento', { underline: true });
  doc.moveDown(0.5);
  deptStats.forEach(d => {
    doc.fontSize(11).fillColor('#0f172a').text(`${d.department}: `, { continued: true });
    doc.fillColor('#7c3ded').text(`${d.matchPercent}%`);
  });
  doc.moveDown(1.5);

  // Submissões
  doc.fontSize(14).fillColor('#0f172a').text('Submissões Recentes', { underline: true });
  doc.moveDown(0.5);

  if (submissions.length === 0) {
    doc.fontSize(11).fillColor('#64748b').text('Nenhuma submissão registrada.');
  } else {
    submissions.slice(0, 30).forEach((s, i) => {
      const answers = typeof s.answers === 'string' ? JSON.parse(s.answers) : s.answers;
      const date    = new Date(s.submittedAt).toLocaleString('pt-BR');
      doc.fontSize(12).fillColor('#7c3ded').text(`#${i + 1} — ${s.department}  |  Nota: ${s.rating}/5  |  ${date}`);
      Object.entries(answers).forEach(([q, a]) => {
        doc.fontSize(10).fillColor('#334155').text(`   • ${q}: ${Array.isArray(a) ? a.join(', ') : a}`);
      });
      doc.moveDown(0.8);
      if (doc.y > 700) doc.addPage();
    });
  }

  doc.moveDown(1);
  doc.fontSize(10).fillColor('#94a3b8').text('© 2025 ECHO — Plataforma de Feedback Interno', { align: 'center' });
  doc.end();
}
