// @ts-nocheck

// ==== DETAIL VIDEO + PLAYER + PROGRESS BAR ====

function mulaiProgressBar(player) {
  if (progressInterval) clearInterval(progressInterval);

  progressInterval = setInterval(() => {
    const progressBar = document.getElementById('progressBar');
    if (!progressBar || !player || typeof player.getCurrentTime !== 'function') return;

    const state = player.getPlayerState();
    if (state === 1 || state === 2) {
      const currentTime = player.getCurrentTime();
      const duration = player.getDuration();
      if (duration > 0) {
        progressBar.style.width = (currentTime / duration * 100) + '%';
      }
    }
  }, 250);
}

function keluarModePortrait() {
  if (!isPortrait) return;
  isPortrait = false;
  updateStatusBar('normal_video');
  updateContentLayout('normal_video');

  const detailPage = document.getElementById('videoDetailPage');
  const vContainer = document.getElementById('vContainer');
  const scrollContent = detailPage.querySelector('.detail-scroll-content');
  const playerWrapper = detailPage.querySelector('.player-wrapper');
  const bottomNav = document.getElementById('bottomNav');

  if (vContainer) vContainer.classList.remove('mode-portrait');

  const styleBalik = 'all 0.3s cubic-bezier(0.2, 0, 0, 1)';
  if (playerWrapper) playerWrapper.style.transition = styleBalik;
  if (scrollContent) scrollContent.style.transition = styleBalik;

  requestAnimationFrame(() => {
    if (playerWrapper) playerWrapper.style.transform = 'translateY(0)';
    if (scrollContent) {
      scrollContent.style.transform = 'translateY(0)';
      scrollContent.style.opacity = '1';
    }
    detailPage.style.backgroundColor = '#000';
    if (bottomNav) {
      bottomNav.style.transition = 'transform 0.3s ease';
      bottomNav.style.transform = 'translateY(100%)';
    }
  });
  setTimeout(() => {
    if (playerWrapper) playerWrapper.style.transition = '';
    if (scrollContent) scrollContent.style.transition = '';
  }, 300);
}

function bukaDetailVideo(video, isAutomatic = false, suaraDariVideoLama = true) {
  currentVideo = video;

  const detailPage        = document.getElementById('videoDetailPage');
  const playerArea        = document.getElementById('playerContent');
  const targetRekomendasi = document.getElementById('rekomendasiSection');
  const bottomNav         = document.getElementById('bottomNav');

  updateStatusBar('normal_video');
  updateContentLayout('normal_video');

  if (bottomNav) {
    bottomNav.style.transform  = 'translateY(100%)';
    bottomNav.style.transition = 'transform 0.3s ease';
  }
  lastPos = 0;

  if (targetRekomendasi) targetRekomendasi.innerHTML = "";
  const ytId = video.youtubeId || "";
  
  // Cek apakah ini video YouTube biasa atau file MP4 (Cloudinary)
  const isMp4 = ytId.endsWith('.mp4');

  if (isMp4) {
    // Jika video MP4 / Cloudinary
    playerArea.innerHTML = `
    <div class="video-container" id="vContainer" style="background:#000; position:relative;">
      <video id="nativeVideoPlayer" src="${ytId}" controls autoplay playsinline style="width:100%; height:100%; object-fit:contain;"></video>
    </div>`;
    
    const nativeVideo = document.getElementById('nativeVideoPlayer');
    if (nativeVideo) {
      nativeVideo.addEventListener('ended', () => putarVideoOtomatis());
    }
  } else {
    // Jika video YouTube biasa
    playerArea.innerHTML = `
    <div class="video-container" id="vContainer" style="background:#000;">
      <div id="ytPlayerApi" style="position:absolute; top:0; left:0; width:100%; height:100%;"></div>
      <div id="progressContainer" style="position:absolute; bottom:0; left:0; width:100%; height:2px; background:rgba(255,255,255,0.2); z-index:99; pointer-events:none;">
        <div id="progressBar" style="height:100%; width:0%; background:#ff0000; transition: width 0.1s linear;"></div>
      </div>
    </div>`;

    setTimeout(() => {
      if (typeof YT !== 'undefined' && YT.Player) {
        currentYouTubePlayer = new YT.Player('ytPlayerApi', {
          videoId: ytId,
          playerVars: { 'autoplay': 1, 'rel': 0, 'modestbranding': 1, 'iv_load_policy': 3 },
          events: {
            'onReady': function(event) {
              event.target.playVideo();
              mulaiProgressBar(event.target);
            },
            'onStateChange': function(event) {
              if (event.data === 0) {
                console.log("Video selesai, memutar video acak berikutnya...");
                putarVideoOtomatis();
              }
            }
          }
        });
      } else {
        console.error("YouTube API belum termuat!");
      }
    }, 100);
  }

  // ==== ISI DATA STATISTIK & DESKRIPSI ====
  const meta        = getMetaOtomatis(video.title);
  const stats       = getStatsOtomatis(video.title, meta.waktu);
  const jmlKomentar = getKomentarOtomatis(video.title);

  document.getElementById('detailTitle').innerText  = video.title;
  document.getElementById('detailViews').innerText  = stats.views + " x ditonton";
  document.getElementById('detailDate').innerText   = meta.waktu;

  document.getElementById('fullDescTitle').innerText  = video.title;
  document.getElementById('fullDescViews').innerText  = stats.views;
  document.getElementById('fullDescLikes').innerText  = stats.likes;

  const bulanIndo = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const sekarang  = new Date();
  let tahunKurang = 0;

  if (meta.waktu.includes("tahun")) tahunKurang = parseInt(meta.waktu);

  const tahunTampil  = sekarang.getFullYear() - tahunKurang;
  const indexBulan   = Math.floor(Math.random() * 12);
  const tanggalTampil = Math.floor(Math.random() * 28) + 1;
  const bulanTampil  = bulanIndo[indexBulan];

  document.getElementById('fullDescDate').innerHTML = `
    ${tahunTampil}<br><span style="font-size: 11px; font-weight: normal; color: #606060;">${tanggalTampil} ${bulanTampil}</span>
  `;

  // ==== LOGIKA DESKRIPSI BARU (deskripsi.js) ====
  const teksDefault = `Koleksi Ayah Bunda akan menemani bayi dan balita Anda belajar sambil bernyanyi! Lewat lagu-lagu anak dengan lirik sederhana serta melodi yang ceria, video ini dirancang untuk membantu perkembangan bahasa, motorik, dan kognitif si kecil.\n\nDalam video ini, si kecil diajak untuk aktif bergerak, menyanyi, dan belajar hal-hal baru dengan cara yang menyenangkan.`;
  
  const deskripsiManual = (typeof daftarDeskripsi !== 'undefined') ? daftarDeskripsi[video.id] : null;
  document.getElementById('fullDescText').innerText = deskripsiManual || teksDefault;

  const likeLabel = document.querySelector('.btn-group button span');
  if (likeLabel) likeLabel.innerText = stats.likes;

  const commentCountElement = document.getElementById('commentCount');
  if (commentCountElement) commentCountElement.innerText = jmlKomentar;

  const elementTeksKomentar  = document.getElementById('commentText');
  const elementFotoKomentar  = document.getElementById('commentUserImg');

  if (elementTeksKomentar && typeof daftarKomentar !== 'undefined') {
    const indexKomentar = generateSeed(video.title) % daftarKomentar.length;
    elementTeksKomentar.innerText = daftarKomentar[indexKomentar];
    if (elementFotoKomentar) elementFotoKomentar.src = "logo/user.jpg";
  }

  if (targetRekomendasi && typeof videoLibrary !== 'undefined') {
    const videoLainnya = videoLibrary
      .filter(v => v.title !== video.title)
      .sort(() => 0.5 - Math.random())
      .slice(0, 15);
    tambahRekomendasi(videoLainnya, targetRekomendasi);
  }

  detailPage.style.display = 'block';
  requestAnimationFrame(() => { detailPage.scrollTop = 0; });
  setTimeout(() => { detailPage.classList.add('active'); }, 40);
  document.body.style.overflow = 'hidden';

  history.pushState({ page: "detail" }, "Detail Video", "#detail");

  const scrollContent  = detailPage.querySelector('.detail-scroll-content');
  const playerWrapper  = detailPage.querySelector('.player-wrapper');

  if (isPortrait) {
    const vContainer = document.getElementById('vContainer');
    if (vContainer) vContainer.classList.add('mode-portrait');
    if (scrollContent) {
      scrollContent.style.transform = `translateY(${window.innerHeight}px)`;
      scrollContent.style.opacity = '0';
    }
    if (playerWrapper) {
      const midPoint = window.innerHeight * 0.3;
      playerWrapper.style.transform = `translateY(${midPoint}px)`;
    }
  }
}

// ==== FUNGSI TUTUP & OTOMATIS ====

function tutupDetailVideoManual() {
  if (progressInterval) clearInterval(progressInterval);
  progressInterval = null;

  const detailPage   = document.getElementById('videoDetailPage');
  const header       = document.getElementById('header');
  const bottomNav    = document.getElementById('bottomNav');
  const player       = document.getElementById('playerContent');

  isPortrait = false;

  updateStatusBar('home');
  updateContentLayout('home');

  const scrollContent = detailPage.querySelector('.detail-scroll-content');
  const playerWrapper = detailPage.querySelector('.player-wrapper');

  if (player) player.innerHTML = "";
  detailPage.classList.remove('active');
  detailPage.style.backgroundColor = "";
  detailPage.style.transition = "";

  if (scrollContent) {
    scrollContent.style.transform = "";
    scrollContent.style.opacity = "";
    scrollContent.style.transition = "";
  }
  if (playerWrapper) {
    playerWrapper.style.transform = "";
    playerWrapper.style.transition = "";
    playerWrapper.style.backgroundColor = "";
  }

  requestAnimationFrame(() => {
    if (header)    header.style.transform = 'translateY(0)';
    if (bottomNav) bottomNav.style.transform = 'translateY(0)';
    document.body.style.overflow = 'auto';
  });

  setTimeout(() => {
    detailPage.style.display = 'none';
    detailPage.scrollTop = 0;
  }, 400);
}

function putarVideoOtomatis() {
  if (typeof videoLibrary !== 'undefined' && videoLibrary.length > 0) {
    const judulSekarang = document.getElementById('detailTitle').innerText;
    const daftarPilihan = videoLibrary.filter(v => v.title !== judulSekarang);
    if (daftarPilihan.length === 0) return;

    const videoBerikutnya = daftarPilihan[Math.floor(Math.random() * daftarPilihan.length)];

    if (currentYouTubePlayer && typeof currentYouTubePlayer.destroy === 'function') {
      currentYouTubePlayer.destroy();
      currentYouTubePlayer = null;
    }

    const detailPage = document.getElementById('videoDetailPage');
    if (detailPage) detailPage.scrollTo({ top: 0, behavior: 'instant' });

    bukaDetailVideo(videoBerikutnya, false, false);
  }
}

// ==== SWIPE LOGIC DIPINDAHKAN KE SINI (ANTI-MEMORY LEAK) ====

document.addEventListener('DOMContentLoaded', () => {
  const detailPage = document.getElementById('videoDetailPage');
  if (!detailPage) return;

  let startY = 0, distY = 0, startTime = 0;
  const scrollContent = detailPage.querySelector('.detail-scroll-content');
  const playerWrapper = detailPage.querySelector('.player-wrapper');

  detailPage.addEventListener('touchstart', (e) => {
    const videoHeight = playerWrapper ? playerWrapper.offsetHeight : 250;
    const touchY = e.touches[0].clientY;
    if (detailPage.scrollTop <= 0 && touchY > videoHeight) {
      startY = touchY;
      startTime = Date.now();
      detailPage.classList.add('dragging');
      if(scrollContent) scrollContent.style.transition = 'none';
      if(playerWrapper) playerWrapper.style.transition = 'none';
    }
  }, { passive: true });

  detailPage.addEventListener('touchmove', (e) => {
    if (!detailPage.classList.contains('dragging')) return; 

    const currentY = e.touches[0].clientY;
    distY = currentY - startY;
    const bottomNav = document.getElementById('bottomNav');

    if (distY > 0 && !isPortrait) {
      if (e.cancelable) e.preventDefault();
      detailPage.style.backgroundColor = `rgba(0, 0, 0, ${Math.min(distY / 300, 1)})`;
      if(scrollContent) {
        scrollContent.style.transform = `translateY(${distY}px)`;
        scrollContent.style.opacity   = Math.max(0, 1 - (distY / 200));
      }
      if(playerWrapper) {
        playerWrapper.style.transform = `translateY(${Math.min(distY * 0.4, window.innerHeight * 0.3)}px)`;
      }
    }

    if (bottomNav) bottomNav.style.transform = `translateY(100%)`;

    if (isPortrait && distY < 0) {
      if (e.cancelable) e.preventDefault();
      const viewHeight = window.innerHeight;
      const posisiTengah = viewHeight * 0.3;
      const jarakMaksimal = posisiTengah;
      const currentDist = Math.abs(distY);
      const progress = Math.min(currentDist / jarakMaksimal, 1);
      const moveVideo = posisiTengah - (posisiTengah * progress);
      
      if(playerWrapper) playerWrapper.style.transform = `translateY(${moveVideo}px)`;
      if(scrollContent) {
        const moveContent = viewHeight - (viewHeight * progress);
        scrollContent.style.transform = `translateY(${moveContent}px)`;
        scrollContent.style.opacity = progress;
      }
      detailPage.style.backgroundColor = `rgba(0, 0, 0, ${0.5 + (progress * 0.5)})`;
    }
  }, { passive: false });

  detailPage.addEventListener('touchend', () => {
    if (Math.abs(distY) < 5) return;
    if (!detailPage.classList.contains('dragging')) return;
    detailPage.classList.remove('dragging');

    const duration = Date.now() - startTime;
    const velocity = distY / duration;
    const vContainer = document.getElementById('vContainer');
    const bottomNav = document.getElementById('bottomNav');

    if (isPortrait) {
      if (distY < -50) {
        history.back(); 
      } else {
        if(playerWrapper) {
          playerWrapper.style.transition = 'all 0.3s cubic-bezier(0.2, 0, 0, 1)';
          const midPoint = window.innerHeight * 0.3;
          playerWrapper.style.transform = `translateY(${midPoint}px)`;
        }
        if(scrollContent) {
          scrollContent.style.transition = 'all 0.3s ease';
          scrollContent.style.transform = `translateY(${window.innerHeight}px)`;
          scrollContent.style.opacity = '0';
        }
        detailPage.style.backgroundColor = '#000';
      }
      distY = 0;
      return;
    }

    if (velocity > 0.5 || distY > 100) {
      isPortrait = true;
      history.pushState({ page: "portrait" }, "", "#portrait"); 
      
      updateStatusBar('portrait_video');
      updateContentLayout('portrait_video');
      if (vContainer) vContainer.classList.add('mode-portrait');
      if (bottomNav) {
        bottomNav.style.transition = 'transform 0.3s ease';
        bottomNav.style.transform = 'translateY(100%)';
      }
      const midPoint = window.innerHeight * 0.3;
      if(playerWrapper) {
        playerWrapper.style.transition = 'all 0.3s cubic-bezier(0.2, 0, 0, 1)';
        playerWrapper.style.transform = `translateY(${midPoint}px)`;
      }
      if(scrollContent) {
        scrollContent.style.transition = 'all 0.3s ease';
        scrollContent.style.transform = `translateY(${window.innerHeight}px)`;
        scrollContent.style.opacity = '0';
      }
      detailPage.style.backgroundColor = '#000';
    } else {
      if (vContainer) vContainer.classList.remove('mode-portrait');
      const styleBalik = 'all 0.25s ease-out';
      if(playerWrapper) playerWrapper.style.transition = styleBalik;
      if(scrollContent) scrollContent.style.transition = styleBalik;

      requestAnimationFrame(() => {
        if(playerWrapper) playerWrapper.style.transform = 'translateY(0)';
        if(scrollContent) {
          scrollContent.style.transform = 'translateY(0)';
          scrollContent.style.opacity = '1';
        }
        detailPage.style.backgroundColor = '#000';
        if (bottomNav) bottomNav.style.transform = 'translateY(100%)';
      });
      setTimeout(() => {
        if(playerWrapper) playerWrapper.style.transition = '';
        if(scrollContent) scrollContent.style.transition = '';
      }, 250);
    }
    distY = 0;
  });
}); // <--- INI TUTUP KURUNG YANG SEBELUMNYA HILANG