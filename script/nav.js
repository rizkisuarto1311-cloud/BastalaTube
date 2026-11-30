// ==== HEADER & NAV DINAMIS ====
document.addEventListener('DOMContentLoaded', () => {
  const header     = document.getElementById('header');
  const bottomNav  = document.getElementById('bottomNav');
  const detailPage = document.getElementById('videoDetailPage');

  const statusbarHeight = 30;
  const hHeight = (header?.offsetHeight || 105) + statusbarHeight;
  const bHeight = bottomNav?.offsetHeight || 60;

  // hTrans & bTrans tetap lokal karena cuma dipakai di sini
  let hTrans = 0;
  let bTrans = 0;

  const updateNav = (currentPos) => {
    const isDetail = detailPage?.classList.contains('active');
    const diff = currentPos - lastPos;

    if (!isDetail) {
      hTrans = Math.max(-(hHeight + 35), Math.min(0, hTrans - diff));
    } else {
      hTrans = -hHeight;
    }

    if (!isDetail) {
      bTrans = Math.max(0, Math.min(bHeight, bTrans + diff));
    } else {
      bTrans = bHeight;
    }

    requestAnimationFrame(() => {
      if (header)    header.style.transform    = `translateY(${hTrans}px)`;
      if (bottomNav) bottomNav.style.transform = `translateY(${bTrans}px)`;
    });

    lastPos = currentPos;
  };

  const scrollTarget = [
    { el: window,     getPos: () => window.scrollY },
    { el: detailPage, getPos: () => detailPage.scrollTop }
  ];

  scrollTarget.forEach(target => {
    if (!target.el) return;
    target.el.addEventListener('scroll', () => {
      const isDetail = detailPage?.classList.contains('active');
      const pos = target.getPos();
      if ((target.el === window && !isDetail) || (target.el === detailPage && isDetail)) {
        updateNav(pos);
      }
    }, { passive: true });
  });
});