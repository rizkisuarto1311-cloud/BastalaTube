// ==== GLOBAL STATE ====
let lastPos = 0;
let isPortrait = false;
let currentYouTubePlayer = null;
let sedangMemuat = false;
let progressInterval = null;

// BARU: dipakai bottom-sheet untuk tahu video mana yang harus di-fetch
let currentVideo = null;