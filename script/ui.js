// ==== STATUS BAR & LAYOUT & INTRO ====

function updateStatusBar(state) {
  if (typeof Android !== "undefined") {
    Android.setStatusBarStyle(state);
  }
}

function updateContentLayout(state) {
  document.body.classList.remove('mode-home', 'mode-normal-video', 'mode-portrait-video');
  if (state !== 'none') {
    document.body.classList.add('mode-' + state);
  }
}

function showHomeAfterReady() {
  const intro = document.getElementById('introAnimation');
  if (!intro) return;
  intro.classList.add('intro-hide');
  setTimeout(() => { intro.remove(); }, 450);
}