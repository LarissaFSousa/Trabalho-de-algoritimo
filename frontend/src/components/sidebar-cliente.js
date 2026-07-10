(function () {
  const user = JSON.parse(localStorage.getItem('echo_user') || '{}');
  const active = window.ACTIVE_CLIENT_PAGE || '';
  const pages = [
    { href: 'dashboard.html',      icon: 'fa-home',         label: 'Início',           group: 'PRINCIPAL' },
    { href: 'feedback.html',       icon: 'fa-comment-dots', label: 'Feedback da área', group: 'FUNCIONALIDADES' },
    { href: 'atendimento.html',    icon: 'fa-headset',      label: 'Atendimento',      group: '' },
    { href: 'produtos.html',       icon: 'fa-box',          label: 'Produtos',         group: '' },
    { href: 'processos.html',      icon: 'fa-sitemap',      label: 'Processos',        group: '' },
    { href: 'meus-feedbacks.html', icon: 'fa-list-check',   label: 'Meus Feedbacks',   group: 'CONTA' },
    { href: 'configuracoes.html',  icon: 'fa-gear',         label: 'Configurações',    group: '' },
  ];
  let nav = ''; let lastGroup = '';
  pages.forEach(p => {
    if (p.group && p.group !== lastGroup) { nav += `<div class="client-nav-group"><div class="client-nav-label">${p.group}</div>`; lastGroup = p.group; }
    nav += `<a href="${p.href}" class="client-menu-item ${active===p.href?'active':''}"><i class="fas ${p.icon}"></i><span>${p.label}</span></a>`;
  });
  nav += '</div>';
  const initials = user.name ? user.name.charAt(0).toUpperCase() : 'U';
  const html = `<aside class="client-sidebar">
    <div class="client-sidebar-logo"><img src="../../assets/Logo.png" alt="ECHO"><span class="logo-sub">Sua voz. Nosso propósito.</span></div>
    <nav>${nav}</nav>
    <div class="client-sidebar-footer">
      <div class="client-user-info">
        <div class="client-avatar">${initials}</div>
        <div><div class="client-user-name">${user.name||'Usuário'}</div><div class="client-user-role">Colaborador</div></div>
        <i class="fas fa-sign-out-alt client-logout" id="btn-logout" title="Sair"></i>
      </div>
    </div>
  </aside>`;
  const root = document.getElementById('client-sidebar-root');
  if (root) root.outerHTML = html;
  setTimeout(() => {
    const btn = document.getElementById('btn-logout');
    if (btn) btn.addEventListener('click', () => { localStorage.removeItem('echo_token'); localStorage.removeItem('echo_user'); window.location.href = '/src/pages/login.html'; });
  }, 100);
})();
