// ==== BOTTOM SHEET "SELENGKAPNYA" ====
document.addEventListener('DOMContentLoaded', () => {
  const selengkapnyaBtn = document.querySelector('.selengkapnya');
  const descOverlay     = document.getElementById('descriptionOverlay');
  const descBottomSheet = document.querySelector('.desc-bottom-sheet');
  const closeDescBtn    = document.getElementById('closeDescBtn');

  // Fungsi khusus untuk menutup panel (dipakai oleh X, klik overlay, dan tombol Back)
  function tutupPanel(tanpaAnimasi = false) {
    if (!descOverlay.classList.contains('active')) return;

    if (tanpaAnimasi) {
      descOverlay.classList.remove('active');
      descBottomSheet.style.transform = '';
    } else {
      descBottomSheet.style.transform = 'translateY(100%)';
      setTimeout(() => {
        descOverlay.classList.remove('active');
        setTimeout(() => { descBottomSheet.style.transform = ''; }, 50);
      }, 300);
    }
  }

  // ==== BUKA PANEL ====
  if (selengkapnyaBtn) {
    selengkapnyaBtn.addEventListener('click', () => {
      if (!descOverlay.classList.contains('active')) {
        descOverlay.classList.add('active');
        descBottomSheet.style.transform = '';
        
        // Tambahkan history baru agar tombol Back HP bisa mendeteksi panel ini
        history.pushState({ panel: "description" }, "", "#description");
      }
    });
  }

  // ==== TUTUP PANEL (TOMBOL X) ====
  if (closeDescBtn) {
    closeDescBtn.addEventListener('click', () => {
      // Gunakan history.back() agar URL kembali bersih, 
      // event 'popstate' di bawah yang akan menutup visualnya
      history.back(); 
    });
  }

  // ==== TUTUP PANEL (KLIK AREA GELAP) ====
  if (descOverlay) {
    descOverlay.addEventListener('click', (e) => {
      if (e.target === descOverlay) {
        history.back(); // Sama, gunakan history.back()
      }
    });
  }

  // ==== FITUR GESER KE BAWAH UNTUK TUTUP (DRAG) ====
  let startY = 0, currentY = 0, isDragging = false;

  if (descBottomSheet) {
    descBottomSheet.addEventListener('touchstart', (e) => {
      if (descBottomSheet.scrollTop <= 0) {
        startY = e.touches[0].clientY;
        isDragging = true;
        descBottomSheet.style.transition = 'none';
      }
    }, { passive: true });

    descBottomSheet.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      currentY = e.touches[0].clientY;
      const diffY = currentY - startY;
      if (diffY > 0) {
        descBottomSheet.style.transform = `translateY(${diffY}px)`;
      }
    }, { passive: true });

    descBottomSheet.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      descBottomSheet.style.transition = 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)';

      const diffY = currentY - startY;
      if (diffY > 100) {
        history.back(); // Gunakan history.back()
      } else {
        descBottomSheet.style.transform = 'translateY(0)';
      }
      startY = 0; currentY = 0;
    });
  }

  // ==== DETEKSI TOMBOL BACK HP (POPSTATE) ====
  window.addEventListener('popstate', () => {
    // Jika panel sedang terbuka, tutup panelnya!
    if (descOverlay.classList.contains('active')) {
      // Cek apakah kita mundur dari #description
      tutupPanel(); 
    }
  });
});