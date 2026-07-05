(function () {
  const container = document.createElement('div');
  container.id = 'toast-container';
  container.style.cssText = 'position:fixed;bottom:24px;right:24px;display:flex;flex-direction:column;gap:10px;z-index:9999;';
  document.body.appendChild(container);

  const icons  = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  const colors = { success:'#10b981', error:'#ef4444', warning:'#f59e0b', info:'#7c3ded' };

  window.showToast = function (message, type = 'info', duration = 3500) {
    const toast = document.createElement('div');
    toast.style.cssText = `display:flex;align-items:center;gap:10px;background:#fff;border-left:4px solid ${colors[type]};border-radius:8px;padding:14px 18px;min-width:280px;max-width:360px;box-shadow:0 4px 16px rgba(0,0,0,0.12);font-family:'Outfit',Arial,sans-serif;font-size:14px;color:#0f172a;opacity:0;transform:translateX(40px);transition:all 0.3s ease;`;
    toast.innerHTML = `<span style="font-size:18px">${icons[type]}</span><span>${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => { toast.style.opacity='1'; toast.style.transform='translateX(0)'; });
    setTimeout(() => {
      toast.style.opacity='0'; toast.style.transform='translateX(40px)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };
})();
