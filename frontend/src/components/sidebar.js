(function () {
  const pages = [
    { href: 'dashboard.html',      icon: 'fa-th-large',      label: 'Dashboard' },
    { href: 'feed.html',           icon: 'fa-bullhorn',       label: 'Comunicados' },
    { href: 'empresa.html',        icon: 'fa-file-alt',       label: 'Formulários' },
    { href: 'feedback-match.html', icon: 'fa-chart-line',     label: 'Feedback Match' },
    { href: 'usuarios.html',       icon: 'fa-users',          label: 'Usuários' },
    { href: 'relatorios.html',     icon: 'fa-file-signature', label: 'Relatórios' },
    { href: 'configuracoes.html',  icon: 'fa-cog',            label: 'Configurações' },
  ];
  const active = window.ACTIVE_PAGE || '';
  const html = `<aside class="sidebar">
    <div class="sidebar-logo"><img src="../assets/Logo.png" alt="ECHO Logo"><span>ECHO</span></div>
    <nav class="sidebar-menu">
      ${pages.map(p=>`<a href="${p.href}" class="menu-item ${active===p.href?'active':''}"><i class="fas ${p.icon}"></i><span>${p.label}</span></a>`).join('')}
    </nav>
    <div class="sidebar-footer"><a href="/src/pages/login.html" class="menu-item logout-btn"><i class="fas fa-sign-out-alt"></i><span>Sair</span></a></div>
  </aside>`;
  const root = document.getElementById('sidebar-root');
  if (root) root.outerHTML = html;
})();
