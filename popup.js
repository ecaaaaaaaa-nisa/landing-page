// popup.js
(function(){
  // load popup.html and append to body (only once)
  async function loadPopup() {
    try {
      const res = await fetch('popup.html', {cache: "no-store"});
      if (!res.ok) throw new Error('popup.html not found');
      const html = await res.text();
      const wrapper = document.createElement('div');
      wrapper.innerHTML = html;
      document.body.appendChild(wrapper);
      initPopupHandlers();
    } catch (err) {
      console.warn('Popup load failed:', err);
    }
  }

  function initPopupHandlers() {
    const overlay = document.getElementById('sayurku-popup-overlay');
    if (!overlay) return;

    const closeBtn = overlay.querySelector('.popup-close');
    const loginForm = overlay.querySelector('#loginForm');
    const pwdToggle = overlay.querySelector('.pwd-toggle');
    const loginBtn = overlay.querySelector('#popupLoginBtn');

    // copy header logo markup if available
    const pageLogo = document.querySelector('.logo');
    const popupLogo = document.getElementById('popupLogo');
    if (pageLogo && popupLogo) {
      popupLogo.innerHTML = pageLogo.innerHTML;
    }

    // helpers
    function open() {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      // focus first input
      const email = overlay.querySelector('#popupEmail');
      if (email) setTimeout(()=>email.focus(), 120);
    }
    function close() {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // global event to open popup from other scripts
    window.addEventListener('openPopup', (e) => {
      open();
      // optionally put context info into form dataset
      if (e.detail && overlay) overlay.dataset.source = e.detail.source || '';
    });

    // close with close btn or overlay click or ESC
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (ev) => {
      if (ev.target === overlay) close();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && overlay.classList.contains('open')) close();
    });

    // pwd toggle
    if (pwdToggle) {
      pwdToggle.addEventListener('click', () => {
        const pwd = overlay.querySelector('#popupPassword');
        if (!pwd) return;
        pwd.type = pwd.type === 'password' ? 'text' : 'password';
      });
    }

    // simulate login submit (just close for now)
    if (loginForm) {
      loginForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        // here you can add real auth; for now close popup
        close();
        // optionally dispatch event for success
        window.dispatchEvent(new CustomEvent('popupLoginSuccess', { detail: { source: overlay.dataset.source || null } }));
      });
    }

    // allow other code to programmatically open/close
    window.popup = { open: () => window.dispatchEvent(new CustomEvent('openPopup')), close };

  }

  // load CSS for popup if not already loaded (guard)
  (function ensurePopupCSS() {
    const href = 'popup.css';
    if (!document.querySelector(`link[href="${href}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    }
  })();

  // start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadPopup);
  } else loadPopup();

})();
