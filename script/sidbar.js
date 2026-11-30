const hamburgerBtn = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

// Buka sidebar
hamburgerBtn.addEventListener('click', () => {
  sidebar.classList.add('open');
  overlay.classList.add('show');
  sidebar.style.transform = ''; // pastikan posisi normal
  sidebar.style.transition = 'transform 0.3s ease';
});

// Tutup via overlay
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  sidebar.style.transform = '';
  overlay.style.opacity = '';
});

// --- SWIPE ---
let startX = 0;
let currentX = 0;
let isSwiping = false;
let hasMoved = false;
let isDragging = false; // <-- tambahan: penanda sedang geser aktif

sidebar.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  currentX = startX;
  isSwiping = true;
  hasMoved = false;
  isDragging = false;
  sidebar.style.transition = 'none';
}, { passive: true });

sidebar.addEventListener('touchmove', (e) => {
  if (!isSwiping) return;

  currentX = e.touches[0].clientX;
  let distance = currentX - startX;

  // Tandai swipe hanya jika geser > 5px DAN ke kiri
  if (distance < -5) {
    hasMoved = true;
    isDragging = true;
    sidebar.style.transform = `translateX(${distance}px)`;

    let opacity = 1 + (distance / sidebar.offsetWidth);
    overlay.style.opacity = opacity < 0 ? 0 : opacity;
    overlay.style.transition = 'none';
  }
}, { passive: true });

sidebar.addEventListener('touchend', (e) => {
  if (!isSwiping) return;

  // Kembalikan transisi
  sidebar.style.transition = 'transform 0.3s ease';
  overlay.style.transition = 'opacity 0.3s ease';

  let distance = currentX - startX;

  if (isDragging) {
    // === MODE SWIPE AKTIF ===
    if (distance < -100) {
      // Cukup jauh → tutup sidebar
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
      sidebar.style.transform = '';
      overlay.style.opacity = '';
    } else {
      // Belum cukup jauh → kembalikan sidebar ke posisi semula
      sidebar.style.transform = 'translateX(0)';
      overlay.style.opacity = '1';
    }
  } else {
    // === MODE TAP (tidak ada geseran ke kiri) ===
    // Tidak melakukan apa-apa. Biarkan click berjalan.
    // Pastikan transform tidak nyangkut
    if (sidebar.classList.contains('open')) {
      sidebar.style.transform = '';
    }
  }

  // **PENTING:** Reset semua state setelah touchend
  isSwiping = false;
  hasMoved = false;
  isDragging = false;
  startX = 0;
  currentX = 0;
}, { passive: true });