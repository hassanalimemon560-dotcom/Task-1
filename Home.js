const screensInner = document.getElementById('screensInner');
const previewOverlay = document.getElementById('previewOverlay');
const gotItBtn = document.getElementById('gotItBtn');
const modalDont = document.getElementById('modalDont');
const dontShowSmall = document.getElementById('dontShow');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const leftNav = document.getElementById('leftNav');
const rightNav = document.getElementById('rightNav');
const homeNav = document.getElementById('homeNav');
const fsBtn = document.getElementById('fsBtn');
const btnPreview = document.getElementById('btnPreview');
const btnOverview = document.getElementById('btnOverview');
const useTemplateBtn = document.getElementById('useTemplate');
const toast = document.getElementById('toast');
const phoneWrap = document.getElementById('phoneWrap');

let currentIndex = 0;
const total = screensInner ? screensInner.children.length : 0;

function updatePosition() {
  if (!screensInner || !prevBtn || !nextBtn) return;
  screensInner.style.transform = `translateX(-${currentIndex * 100}%)`;
  prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
  nextBtn.style.opacity = currentIndex === total - 1 ? '0.5' : '1';
}

function showToast(msg, time = 1800) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), time);
}

updatePosition();

if (prevBtn && nextBtn) {
  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updatePosition();
  });
  nextBtn.addEventListener('click', () => {
    currentIndex = Math.min(total - 1, currentIndex + 1);
    updatePosition();
  });
}

if (leftNav) leftNav.addEventListener('click', () => prevBtn?.click());
if (rightNav) rightNav.addEventListener('click', () => nextBtn?.click());
if (homeNav) homeNav.addEventListener('click', () => {
  currentIndex = 0;
  updatePosition();
  showToast('Home');
});

if (screensInner) {
  screensInner.addEventListener('click', (e) => {
    const action = e.target.getAttribute('data-action');
    if (action === 'got-it') {
      hideModal();
      showToast('Preview dismissed');
    }
  });
}

const STORAGE_KEY = 'uizard_preview_hide';
function hideModal(persist = false) {
  if (!previewOverlay) return;
  previewOverlay.style.display = 'none';
  if (persist) localStorage.setItem(STORAGE_KEY, '1');
}
function showModal() {
  if (previewOverlay) previewOverlay.style.display = 'flex';
}
if (localStorage.getItem(STORAGE_KEY) === '1') {
  if (previewOverlay) previewOverlay.style.display = 'none';
} else {
  if (previewOverlay) previewOverlay.style.display = 'flex';
}

gotItBtn?.addEventListener('click', () => hideModal(false));
modalDont?.addEventListener('click', () => {
  hideModal(true);
  showToast("We won't show this again");
});
dontShowSmall?.addEventListener('click', () => {
  localStorage.setItem(STORAGE_KEY, '1');
  hideModal(true);
  showToast('Preview suppressed');
});

btnPreview?.addEventListener('click', () => {
  btnPreview.classList.add('active');
  btnOverview?.classList.remove('active');
  if (phoneWrap) {
    phoneWrap.style.transform = 'scale(1)';
    phoneWrap.style.opacity = '1';
  }
  showToast('Preview mode');
});
btnOverview?.addEventListener('click', () => {
  btnOverview.classList.add('active');
  btnPreview?.classList.remove('active');
  if (phoneWrap) {
    phoneWrap.style.transform = 'scale(0.78)';
    phoneWrap.style.opacity = '0.92';
  }
  showToast('Overview mode');
});

useTemplateBtn?.addEventListener('click', () => {
  showToast('Template applied');
  useTemplateBtn.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(0.98)' }, { transform: 'scale(1)' }],
    { duration: 300 }
  );
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') prevBtn?.click();
  if (e.key === 'ArrowRight') nextBtn?.click();
  if (e.key === 'Escape' && previewOverlay?.style.display !== 'none') hideModal(false);
});

(function enableSwipe() {
  let startX = 0, dx = 0, dragging = false;
  const el = document.getElementById('screens');
  if (!el) return;
  el.addEventListener('touchstart', (ev) => {
    startX = ev.touches[0].clientX;
    dragging = true;
  }, { passive: true });
  el.addEventListener('touchmove', (ev) => {
    if (!dragging) return;
    dx = ev.touches[0].clientX - startX;
  }, { passive: true });
  el.addEventListener('touchend', () => {
    dragging = false;
    if (Math.abs(dx) > 50) {
      if (dx < 0) {
        currentIndex = Math.min(total - 1, currentIndex + 1);
      } else {
        currentIndex = Math.max(0, currentIndex - 1);
      }
      updatePosition();
    }
    dx = 0;
  });
})();

document.querySelectorAll('button, [role="tab"], .primary-btn, .ghost, .nav-btn, .got').forEach(el => {
  el.addEventListener('keyup', (e) => {
    if (e.key === 'Enter' || e.key === ' ') el.click();
  });
});

window._uizard = { goto: i => { currentIndex = Math.max(0, Math.min(total - 1, i)); updatePosition(); } };

previewOverlay?.addEventListener('click', (e) => {
  if (e.target === previewOverlay) hideModal(false);
});

setTimeout(() => {
  phoneWrap?.animate([{ transform: 'translateY(6px)' }, { transform: 'translateY(0px)' }], { duration: 600, easing: 'ease-out' });
}, 250);

// ✅ FIXED PART — safe fullscreen button
const fullscreenBtn = document.getElementById('fullscreenBtn');
if (fullscreenBtn) {
  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  });
} else {
  console.warn("⚠️ fullscreenBtn not found in DOM — skipping fullscreen setup");
}
  const passInput = document.getElementById('password');
    const togglePass = document.getElementById('togglePass');
    togglePass.addEventListener('click', () => {
      const type = passInput.type === 'password' ? 'text' : 'password';
      passInput.type = type;
      togglePass.textContent = type === 'password' ? '👁️' : '🙈';
    });

    // ✅ Fake Sign-in function (demo)
    const signInBtn = document.getElementById('signInBtn');
    signInBtn.addEventListener('click', () => {
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      if (email === '' || password === '') {
        alert('Please fill in both fields.');
      } else {
        alert(`Welcome back, ${email.split('@')[0]}! 👋`);
      }
    });