/* VlazyZx Bio Links — minimal vanilla JS */

// ─── Theme ───────────────────────────────────────────────────────────────────
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  const icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = theme === 'dark' ? 'ph ph-sun' : 'ph ph-moon';
}

applyTheme(localStorage.getItem('theme') || 'dark');

document.getElementById('themeToggle')?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// ─── Toast ───────────────────────────────────────────────────────────────────
function showToast(message) {
  const container = document.getElementById('toast');
  if (!container) return;

  const item = document.createElement('div');
  item.className = 'toast-item';
  item.textContent = message;
  container.appendChild(item);

  setTimeout(() => {
    item.classList.add('out');
    item.addEventListener('animationend', () => item.remove(), { once: true });
  }, 2200);
}

// ─── Clipboard ───────────────────────────────────────────────────────────────
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }
}

// ─── Link actions (event delegation) ─────────────────────────────────────────
document.querySelector('.links')?.addEventListener('click', async (e) => {
  const card = e.target.closest('.link-card');
  if (!card) return;

  const url = card.dataset.url;
  const action = card.dataset.action;

  if (action === 'open') {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else if (action === 'copy') {
    const ok = await copyToClipboard(url);
    showToast(ok ? 'Link copied to clipboard' : 'Could not copy link');
  }
});
