// ---- guest name from URL ?to= ----
const params = new URLSearchParams(window.location.search);
const guest = params.get('to');
if (guest) {
  document.getElementById('guestName').textContent = decodeURIComponent(guest.replace(/\+/g, ' '));
}

// ---- open invitation ----
document.body.style.overflow = 'hidden';
document.getElementById('openBtn').addEventListener('click', () => {
  document.getElementById('cover').classList.add('hide');
  document.body.style.overflow = 'auto';
});

// ---- floating petals ----
const petalContainer = document.getElementById('petals');
for (let i = 0; i < 18; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.animationDuration = (8 + Math.random() * 8) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  p.style.width = p.style.height = (8 + Math.random() * 8) + 'px';
  petalContainer.appendChild(p);
}

// ---- countdown ----
const weddingDate = new Date('2026-07-26T09:00:00');
function updateCountdown() {
  const now = new Date();
  let diff = weddingDate - now;
  if (diff < 0) diff = 0;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor(diff / (1000 * 60 * 60) % 24);
  const m = Math.floor(diff / (1000 * 60) % 60);
  const s = Math.floor(diff / 1000 % 60);
  document.getElementById('cd-days').textContent = String(d).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ---- scroll reveal ----
const revealEls = document.querySelectorAll('.couple-card, .event-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
}, { threshold: .2 });
revealEls.forEach(el => observer.observe(el));

// ---- RSVP: muncul seperti komentar saat orang mengisi ----
const avatarColors = ['#1f6f5c', '#c9702f', '#7d1a2b', '#6a4fa6', '#2c6e91', '#a3762f'];

function getInitials(name) {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function badgeClass(status) {
  if (status === 'Hadir') return 'badge-hadir';
  if (status === 'Tidak Hadir') return 'badge-tidak';
  return 'badge-ragu';
}

// ---- modal konfirmasi hapus (2 langkah) ----
const confirmModal = document.getElementById('confirmModal');
const confirmDeleteBtn = document.getElementById('confirmDelete');
const confirmCancelBtn = document.getElementById('confirmCancel');
let pendingDeleteEl = null;

function openDeleteModal(wishEl) {
  pendingDeleteEl = wishEl;
  confirmModal.classList.add('show');
}
function closeDeleteModal() {
  confirmModal.classList.remove('show');
  pendingDeleteEl = null;
}
confirmCancelBtn.addEventListener('click', closeDeleteModal);
confirmModal.addEventListener('click', (e) => {
  if (e.target === confirmModal) closeDeleteModal(); // klik di luar box = batal
});
confirmDeleteBtn.addEventListener('click', () => {
  if (pendingDeleteEl) {
    pendingDeleteEl.remove();
  }
  closeDeleteModal();
});

// ---- wedding gift: salin nomor rekening ----
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const accNumber = btn.dataset.copy;
    navigator.clipboard.writeText(accNumber).then(() => {
      const originalText = btn.textContent;
      btn.textContent = 'Tersalin ✓';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('copied');
      }, 1800);
    });
  });
});

document.getElementById('rsvpForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('rsvpName').value.trim();
  const status = document.getElementById('rsvpStatus').value;
  const msg = document.getElementById('rsvpMsg').value.trim();
  if (!name) return;

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const color = avatarColors[Math.floor(Math.random() * avatarColors.length)];

  const wish = document.createElement('div');
  wish.className = 'wish-item';
  wish.innerHTML = `
    <div class="wish-avatar" style="background:${color};">${getInitials(name)}</div>
    <div class="wish-body">
      <button type="button" class="wish-delete" aria-label="Hapus ucapan">
        <svg viewBox="0 0 24 24" fill="none"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
      </button>
      <div class="wish-head"><b>${name}</b><span class="badge ${badgeClass(status)}">${status}</span></div>
      <p class="wish-text">${msg || '(tanpa ucapan)'}</p>
      <span class="wish-time">${dateStr} at ${timeStr}</span>
    </div>
  `;
  wish.querySelector('.wish-delete').addEventListener('click', () => openDeleteModal(wish));

  document.getElementById('wishesList').prepend(wish);
  this.reset();
});
