// Öğrenci başarı tahmini: ogrenci-basari-tahmini deposundaki defterle aynı eğitim
// (test_size=0.25, random_state=42, StandardScaler + LogisticRegression).
const MODEL = {
  ortalama: [60.2, 7.63333, 4.36667, 2.487],
  sapma: [17.92652, 4.23071, 3.4106, 0.67555],
  katsayi: [0.97209, 0.96349, -1.13952, 0.89511],
  sabit: 1.15601,
};
const ALANLAR = [
  ['vize', v => v],
  ['saat', v => v + ' saat'],
  ['devamsizlik', v => v + ' gün'],
  ['ortalama', v => (+v).toFixed(1).replace('.', ',')],
];

function gecmeIhtimali(degerler) {
  const z = degerler.reduce(
    (t, x, i) => t + MODEL.katsayi[i] * (x - MODEL.ortalama[i]) / MODEL.sapma[i],
    MODEL.sabit
  );
  return 1 / (1 + Math.exp(-z));
}

function guncelle() {
  const degerler = ALANLAR.map(([id, yaz]) => {
    const v = document.getElementById(id).value;
    document.querySelector(`output[for=${id}]`).textContent = yaz(v);
    return +v;
  });
  // %0 ve %100 kesinlik anlamına gelir; model kesin konuşmaz.
  const yuzde = Math.min(99, Math.max(1, Math.round(gecmeIhtimali(degerler) * 100)));
  document.getElementById('yuzde').textContent = '%' + yuzde;
  document.getElementById('cubuk').style.width = yuzde + '%';
}

const form = document.getElementById('model');
form.addEventListener('input', guncelle);
form.addEventListener('submit', e => e.preventDefault());
guncelle();
