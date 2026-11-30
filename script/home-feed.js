// ==== FILTER CHIP + INFINITE SCROLL (home & rekomendasi) ====

document.addEventListener('DOMContentLoaded', () => {
  const detailPage         = document.getElementById('videoDetailPage');
  const rekomendasiSection = document.getElementById('rekomendasiSection');
  const categories         = document.querySelectorAll('.chip');

  // Infinite scroll rekomendasi di halaman detail
  if (detailPage) {
    detailPage.addEventListener('scroll', () => {
      const sisaScroll = detailPage.scrollHeight - detailPage.scrollTop - detailPage.clientHeight;
      if (sisaScroll < 1000 && !sedangMemuat) {
        sedangMemuat = true;
        setTimeout(() => {
          if (typeof videoLibrary !== 'undefined') {
            const videoBaru = kocokVideo(videoLibrary).slice(0, 6);
            tambahRekomendasi(videoBaru, rekomendasiSection);
          }
          sedangMemuat = false;
        }, 200);
      }
    }, { passive: true });
  }

  // Filter chip
  categories.forEach(chip => {
    chip.addEventListener('click', function() {
      const currentActive = document.querySelector('.chip.active');
      if (currentActive) currentActive.classList.remove('active');
      this.classList.add('active');

      const kategoriNama = this.innerText.trim();
      if (typeof videoLibrary !== 'undefined') {
        if (kategoriNama === "Semua") {
          displayVideos(videoLibrary);
        } else {
          displayVideos(videoLibrary.filter(v => v.category === kategoriNama));
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Render awal
  if (typeof videoLibrary !== 'undefined') {
    displayVideos(videoLibrary);
  }
});

// ==== INFINITE SCROLL HOME ====
function muatVideoLagi() {
  if (sedangMemuat) return;
  sedangMemuat = true;

  if (typeof videoLibrary !== 'undefined') {
    const videoAcak = kocokVideo(videoLibrary).slice(0, 6);
    requestAnimationFrame(() => {
      displayVideos(videoAcak, true);
      setTimeout(() => { sedangMemuat = false; }, 100);
    });
  }
}

window.addEventListener('scroll', () => {
  const tinggiKonten   = document.body.offsetHeight;
  const posisiSekarang = window.innerHeight + window.scrollY;
  const sisaPixel      = tinggiKonten - posisiSekarang;
  const sisaPersen     = (sisaPixel / tinggiKonten) * 100;

  if ((sisaPixel < 2500 || sisaPersen < 30) && !sedangMemuat) {
    muatVideoLagi();
  }
}, { passive: true });