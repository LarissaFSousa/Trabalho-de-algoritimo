document.addEventListener('DOMContentLoaded', () => {
  const bell    = document.querySelector('.notification-bell');
  const badge   = document.querySelector('.notification-bell .badge');
  if (!bell) return;

  const dropdown = document.createElement('div');
  dropdown.id = 'notif-dropdown';
  dropdown.style.cssText = 'display:none;position:absolute;top:44px;right:0;width:320px;background:#fff;border:1px solid #f1f5f9;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.10);z-index:500;overflow:hidden;font-family:"Outfit",Arial,sans-serif;';
  dropdown.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #f1f5f9;">
      <span style="font-weight:600;font-size:15px;color:#0f172a">Notificações</span>
      <span id="mark-all-read" style="font-size:12px;color:#7c3ded;cursor:pointer;font-weight:500">Marcar todas como lidas</span>
    </div>
    <div id="notif-list" style="max-height:300px;overflow-y:auto;"></div>`;
  bell.style.position = 'relative';
  bell.appendChild(dropdown);

  const typeIcons  = { info:'ℹ️', success:'✅', warning:'⚠️', error:'❌' };
  const typeColors = { info:'#7c3ded', success:'#10b981', warning:'#f59e0b', error:'#ef4444' };

  async function loadNotifications() {
    try {
      const res    = await fetch((window.API||'')+'/api/notifications');
      const notifs = await res.json();
      const unread = notifs.filter(n => !n.read_status && !n.readStatus).length;
      if (badge) badge.style.display = unread > 0 ? 'block' : 'none';
      const list = document.getElementById('notif-list');
      if (!list) return;
      list.innerHTML = notifs.length === 0
        ? '<p style="text-align:center;padding:20px;color:#64748b;font-size:13px">Sem notificações</p>'
        : notifs.map(n => {
            const read = n.read_status || n.readStatus;
            return `<div style="display:flex;gap:10px;align-items:flex-start;padding:12px 16px;border-bottom:1px solid #f8fafc;background:${read?'#fff':'#faf8ff'}">
              <span style="font-size:16px;margin-top:1px">${typeIcons[n.type]||'ℹ️'}</span>
              <div><p style="font-size:13px;color:#0f172a;margin-bottom:3px">${n.message}</p>
              <p style="font-size:11px;color:#94a3b8">${new Date(n.created_at||n.createdAt).toLocaleString('pt-BR')}</p></div>
              ${!read?`<span style="width:8px;height:8px;border-radius:50%;background:${typeColors[n.type]||'#7c3ded'};flex-shrink:0;margin-top:4px"></span>`:''}
            </div>`;
          }).join('');
    } catch(e) { console.error('Erro notificações:', e); }
  }

  bell.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = dropdown.style.display === 'block';
    dropdown.style.display = isOpen ? 'none' : 'block';
    if (!isOpen) loadNotifications();
  });
  document.addEventListener('click', () => { dropdown.style.display = 'none'; });
  dropdown.addEventListener('click', e => e.stopPropagation());
  dropdown.addEventListener('click', async e => {
    if (e.target.id === 'mark-all-read') {
      await fetch((window.API||'')+'/api/notifications/read-all', { method: 'PATCH' });
      if (badge) badge.style.display = 'none';
      loadNotifications();
      if (window.showToast) showToast('Todas as notificações foram lidas.', 'success');
    }
  });

  loadNotifications();
  setInterval(loadNotifications, 30000);
});
