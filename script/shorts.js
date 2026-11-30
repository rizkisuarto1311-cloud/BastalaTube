// ==== FITUR SHORTS ====

let shortPlayers = []; 

function bukaShorts() {
  const shortsPage = document.getElementById('shortsPage');
  const container  = document.getElementById('shortsContainer');
  
  shortsPage.style.display = 'block';
  document.body.style.overflow = 'hidden'; 
  container.innerHTML = ''; 
  
  if (typeof shortsLibrary === 'undefined' || shortsLibrary.length === 0) return;

  shortsLibrary.forEach((video, index) => {
    const item = document.createElement('div');
    item.className = 'short-item';
    item.dataset.id = video.id;

    const isMp4 = video.youtubeId.endsWith('.mp4');
    let mediaHtml = '';

    if (isMp4) {
      mediaHtml = `<video src="${video.youtubeId}" loop playsinline></video>`;
    } else {
      mediaHtml = `<div id="ytShortPlayer-${index}" style="width:100%; height:100%;"></div>`;
    }

    item.innerHTML = mediaHtml;
    container.appendChild(item);
  });

  // Set UI untuk video pertama
  updateShortsUI(shortsLibrary[0]);
  mulaiIntersectionObserver();
  history.pushState({ page: "shorts" }, "Shorts", "#shorts");
}

// Fungsi update teks UI saat swipe
function updateShortsUI(videoData) {
  document.getElementById('shortChannelName').innerText = `@${videoData.artist || 'KoleksiAyahBunda'}`;
  document.getElementById('shortTitle').innerText = videoData.title;
  document.getElementById('shortLikeCount').innerText = videoData.likes || '12 rb';
  document.getElementById('shortMusicText').innerText = videoData.songTitle || 'Lagu Original';
  document.querySelector('.music-disc-container img').src = videoData.cover || 'logo/profil.webp';
}

function mulaiIntersectionObserver() {
  const container = document.getElementById('shortsContainer');
  const items = document.querySelectorAll('.short-item');
  const disc = document.querySelector('.music-disc-container');
  
  shortPlayers.forEach(p => { if(p && p.pauseVideo) p.pauseVideo(); });
  shortPlayers = [];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const item = entry.target;
      const videoId = item.dataset.id;
      const videoData = shortsLibrary.find(v => v.id === videoId);
      if (!videoData) return;

      if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
        
        // Update Teks UI
        updateShortsUI(videoData);
        if (disc) disc.classList.add('playing');

        const isMp4 = videoData.youtubeId.endsWith('.mp4');
        if (isMp4) {
          const vid = item.querySelector('video');
          if (vid) { vid.muted = false; vid.play().catch(e => {}); }
        } else {
          const playerDiv = item.querySelector('[id^="ytShortPlayer-"]');
          if (playerDiv && !playerDiv.hasChildNodes()) {
            const newPlayer = new YT.Player(playerDiv.id, {
              videoId: videoData.youtubeId,
              playerVars: { 
                'autoplay': 1, 
                'controls': 0, // Sembunyikan kontrol YouTube karena kita punya UI sendiri
                'loop': 1, 
                'playlist': videoData.youtubeId, 
                'playsinline': 1 
              },
              events: {
                'onReady': (e) => {
                  e.target.unMute(); // Langsung nyalakan suara
                  e.target.playVideo();
                }
              }
            });
            shortPlayers.push(newPlayer);
          } else if (playerDiv && playerDiv.hasChildNodes()) {
            const p = shortPlayers.find(p => p.getIframe().id === playerDiv.id);
            if (p) { p.unMute(); p.playVideo(); }
          }
        }
      } else {
        if (disc) disc.classList.remove('playing');
        
        const isMp4 = videoData.youtubeId.endsWith('.mp4');
        if (isMp4) {
          const vid = item.querySelector('video');
          if (vid) vid.pause();
        } else {
          const playerDiv = item.querySelector('[id^="ytShortPlayer-"]');
          if (playerDiv) {
             const p = shortPlayers.find(p => p.getIframe().id === playerDiv.id);
             if (p && p.pauseVideo) p.pauseVideo();
          }
        }
      }
    });
  }, { threshold: 0.6, root: container });

  items.forEach(item => observer.observe(item));
}

function tutupShorts() {
  document.querySelectorAll('.short-item video').forEach(v => v.pause());
  shortPlayers.forEach(p => { if(p && p.pauseVideo) p.pauseVideo(); });
  
  const shortsPage = document.getElementById('shortsPage');
  if (shortsPage) shortsPage.style.display = 'none';
  document.body.style.overflow = 'auto';
  
  document.querySelectorAll('[id^="ytShortPlayer-"]').forEach(el => el.innerHTML = '');
  shortPlayers = [];
}

// EVENT LISTENER NAVIGASI
document.addEventListener('DOMContentLoaded', () => {
  const navShortsBtn = document.getElementById('navShortsBtn');
  const navHomeBtn   = document.getElementById('navHomeBtn');
  const closeBtn     = document.getElementById('closeShortsBtn');

  if (navShortsBtn) {
    navShortsBtn.addEventListener('click', () => {
      const shortsPage = document.getElementById('shortsPage');
      if (shortsPage && shortsPage.style.display === 'block') return;
      navShortsBtn.classList.add('active');
      if(navHomeBtn) navHomeBtn.classList.remove('active');
      bukaShorts();
    });
  }

  if (navHomeBtn) {
    navHomeBtn.addEventListener('click', () => {
      const shortsPage = document.getElementById('shortsPage');
      if (shortsPage && shortsPage.style.display === 'block') {
        tutupShorts(); 
        history.replaceState({ page: "home" }, "", window.location.pathname);
      } else {
        navHomeBtn.classList.add('active');
        if(navShortsBtn) navShortsBtn.classList.remove('active');
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      tutupShorts();
      history.replaceState({ page: "home" }, "", window.location.pathname);
      if (navHomeBtn) navHomeBtn.classList.add('active');
      if (navShortsBtn) navShortsBtn.classList.remove('active');
    });
  }
});