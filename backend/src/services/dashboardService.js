import prisma from '../lib/prisma.js';

export async function getDashboardData() {
  const [
    announcementsCount,
    formsCount,
    onlineUsersCount,
    feedbacksCount,
    announcements,
    deptStats,
    unread
  ] = await Promise.all([
    prisma.announcement.count({ where: { status: 'ativo' } }),
    prisma.form.count({ where: { active: true } }),
    prisma.user.count({ where: { status: 'online' } }),
    prisma.submission.count({
      where: {
        submittedAt: {
          gte: new Date(new Date().setHours(0, 0, 0, 0))
        }
      }
    }),
    prisma.announcement.findMany({
      where: { status: 'ativo' },
      orderBy: { createdAt: 'desc' },
      take: 3
    }),
    prisma.departmentStat.findMany({ orderBy: { matchPercent: 'desc' } }),
    prisma.notification.count({ where: { readStatus: false } })
  ]);

  const departmentStats = {};
  deptStats.forEach(d => { departmentStats[d.department] = d.matchPercent; });

  const vals = deptStats.map(d => d.matchPercent);
  const generalMatch = vals.length > 0
    ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
    : 72;

  return {
    kpis: { announcementsCount, formsCount, feedbacksCount, onlineUsersCount },
    announcements,
    departmentStats,
    generalMatch,
    unreadNotifications: unread
  };
}
