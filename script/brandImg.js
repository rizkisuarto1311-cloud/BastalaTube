const brandImg = document.getElementById('brandImg');

// ====== KONFIGURASI ======
const INTERVAL_MS = 50 * 1000;   // shine tiap 50 detik
const SHINE_MS    = 5000;        // durasi shine 5 detik
// =========================

function playShine() {
  // set durasi lewat CSS variable
  brandImg.style.setProperty('--shine-duration', `${SHINE_MS}ms`);

  // restart animasi: hapus class dulu, paksa reflow, lalu tambah lagi
  brandImg.classList.remove('shine');
  void brandImg.offsetWidth;        // trigger reflow
  brandImg.classList.add('shine');

  // hapus class setelah animasi selesai (biar bisa dipicu ulang)
  setTimeout(() => {
    brandImg.classList.remove('shine');
  }, SHINE_MS);
}

// main pertama kali (opsional, bisa hapus kalau mau diam dulu 50 detik)
playShine();

// ulang tiap 50 detik
setInterval(playShine, INTERVAL_MS);