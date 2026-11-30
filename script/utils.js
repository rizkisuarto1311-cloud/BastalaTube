// ==== FUNGSI HELPER (pure functions) ====

function generateSeed(judul) {
  let hash = 0;
  for (let i = 0; i < judul.length; i++) {
    hash = judul.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function formatAngkaYoutube(angka) {
  if (angka >= 1000000) {
    return (angka / 1000000).toFixed(1).replace('.', ',') + " jt";
  } else if (angka >= 1000) {
    return Math.floor(angka / 1000) + " rb";
  }
  return angka.toString();
}

function getMetaOtomatis(judul) {
  const seed = generateSeed(judul);
  const peluang = seed % 100;
  let kategori;

  if (peluang < 30)        kategori = { unit: "tahun",  min: 1, max: 8 };
  else if (peluang < 55)   kategori = { unit: "bulan",  min: 1, max: 11 };
  else if (peluang < 75)   kategori = { unit: "minggu", min: 1, max: 3 };
  else if (peluang < 90)   kategori = { unit: "jam",    min: 1, max: 23 };
  else                     kategori = { unit: "menit",  min: 1, max: 59 };

  const angka = (seed % (kategori.max - kategori.min + 1)) + kategori.min;

  return {
    waktu: `${angka} ${kategori.unit} yang lalu`,
    channel: "Koleksi Ayah Bunda"
  };
}

function getStatsOtomatis(judul, waktu) {
  const seed = generateSeed(judul);
  let rawViews = (seed % 1990000) + 10000;

  if (waktu) {
    if (waktu.includes("menit")) {
      rawViews = (seed % 4000) + 1000;
    } else if (waktu.includes("jam")) {
      const angkaJam = parseInt(waktu) || 1;
      rawViews = Math.floor((seed % 20000) * (angkaJam / 2)) + 5000;
    } else if (waktu.includes("minggu")) {
      const angkaMinggu = parseInt(waktu) || 1;
      rawViews = Math.floor((seed % 500000) * (angkaMinggu / 4)) + 50000;
    } else if (waktu.includes("bulan")) {
      const angkaBulan = parseInt(waktu) || 1;
      rawViews = Math.floor((seed % 1000000) * (angkaBulan / 12)) + 100000;
    }
  }

  const persentaseLike = (seed % 6) + 2;
  const rawLikes = Math.floor(rawViews * (persentaseLike / 100));

  return {
    views: formatAngkaYoutube(rawViews),
    likes: formatAngkaYoutube(rawLikes)
  };
}

function getKomentarOtomatis(judul) {
  const seed = generateSeed(judul);
  const jumlah = (seed % 900) + 50;
  if (jumlah > 850 && seed % 2 === 0) {
    return (jumlah / 100).toFixed(1).replace('.', ',') + " rb";
  }
  return jumlah.toLocaleString('id-ID');
}

function formatWaktu(detik) {
  if (isNaN(detik)) return "0:00";
  let m = Math.floor(detik / 60);
  let s = Math.floor(detik % 60);
  return m + ":" + (s < 10 ? "0" + s : s);
}