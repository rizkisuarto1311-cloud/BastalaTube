// ==== INIT + BACK BUTTON HANDLER ====

// Set awal status bar & layout setelah load
window.addEventListener('load', () => {
  updateStatusBar('home');
  updateContentLayout('home');
});

  if (window.location.hash) {
    history.replaceState({ page: "home" }, "", window.location.pathname);
  }

// Handle tombol back HP
window.addEventListener('popstate', function(event) {
  
  // 1. CEK: Apakah user mundur dari mode PORTRAIT ke mode NORMAL?
  if (event.state && event.state.page === "detail") {
    if (typeof isPortrait !== 'undefined' && isPortrait) {
      keluarModePortrait(); // Panggil fungsi yang kita buat di video-detail.js
    }
    return; // Jangan tutup videonya!
  }

  // 2. CEK: Apakah user menekan back dari Halaman Video kembali ke Menu Awal?
  const detailPage = document.getElementById('videoDetailPage');
  if (detailPage && detailPage.classList.contains('active')) {
    tutupDetailVideoManual();
  }
});