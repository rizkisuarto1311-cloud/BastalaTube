// ==== RENDER KARTU VIDEO (reusable) ====

function displayVideos(videos, append = false) {
  const videoFeed = document.getElementById('videoFeed');
  if (!videoFeed) return;
  if (!append) videoFeed.innerHTML = "";

  videos.forEach((video, index) => {
    const meta  = getMetaOtomatis(video.title);
    const stats = getStatsOtomatis(video.title, meta.waktu);

    const card = document.createElement('div');
    card.className = 'video-card';

    card.innerHTML = `
      <div class="thumb-container">
        <img src="https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg" loading="lazy" alt="${video.title}" onerror="this.src='fallback.jpg'">
        <span class="duration">${video.duration || "0:00"}</span>
      </div>
      <div class="v-details">
        <div class="v-avatar-container">
          <img src="logo/profil.webp" alt="Channel Avatar" class="v-avatar-img">
        </div>
        <div class="v-text">
          <div class="title-row">
            <h3 class="video-title">${video.title}</h3>
            <i class="bi bi-three-dots-vertical menu-btn"></i>
          </div>
          <p><b>${meta.channel}</b> • ${stats.views} ditonton • ${meta.waktu}</p>
        </div>
      </div>
    `;

    card.onclick = () => bukaDetailVideo(video);
    videoFeed.appendChild(card);

    requestAnimationFrame(() => {
      setTimeout(() => { card.classList.add('muncul'); }, index * 10);
    });
  });
}

function buatElemenVideo(v) {
  const stats = getStatsOtomatis(v.title);
  const meta  = getMetaOtomatis(v.title);

  const card = document.createElement('div');
  card.className = 'video-card';

  card.innerHTML = `
    <div class="thumb-container">
      <img src="https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg" loading="lazy" alt="${v.title}" onerror="this.src='fallback.jpg'">
      <span class="duration">${v.duration || "0:00"}</span>
    </div>
    <div class="v-details">
      <div class="v-avatar-container">
        <img src="logo/profil.webp" alt="Avatar" class="v-avatar-img">
      </div>
      <div class="v-text">
        <div class="title-row">
          <h3 class="video-title">${v.title}</h3>
          <i class="bi bi-three-dots-vertical menu-btn"></i>
        </div>
        <p><b>${meta.channel}</b> • ${stats.views} ditonton • ${meta.waktu}</p>
      </div>
    </div>
  `;
  return card;
}

function tambahRekomendasi(videos, target, append = true) {
  if (!target) return;
  if (!append) target.innerHTML = "";

  videos.forEach((v, index) => {
    const card = buatElemenVideo(v);
    card.onclick = () => {
      const detailPage = document.getElementById('videoDetailPage');
      if (detailPage) detailPage.scrollTo({ top: 0, behavior: 'instant' });
      bukaDetailVideo(v);
    };
    target.appendChild(card);
    requestAnimationFrame(() => {
      setTimeout(() => card.classList.add('muncul'), index * 15);
    });
  });
}

function kocokVideo(array) {
  let copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}