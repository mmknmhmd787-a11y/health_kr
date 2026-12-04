// التحكم في شاشة الدخولية الفاخرة
const introSplash = document.getElementById('intro-splash');
function closeIntro() {
  introSplash.classList.add('hide-intro');
}
setTimeout(closeIntro, 3600);

// تبديل العبارات الصحية في البانر العلوي كل 3 ثوانٍ
const slogans = [
  "معكم في كل حالة",
  "صحتكم أولويتنا الدائمة",
  "رعاية طبية موثوقة ومتكاملة",
  "جاهزون لخدمتكم على مدار الساعة"
];
let sIndex = 0;
const sloganEl = document.getElementById('hero-slogan');

setInterval(() => {
  sloganEl.classList.add('fade-swap');
  setTimeout(() => {
    sIndex = (sIndex + 1) % slogans.length;
    sloganEl.textContent = slogans[sIndex];
    sloganEl.classList.remove('fade-swap');
  }, 350);
}, 3000);

function go(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(id);
  target.classList.add('active');
  
  const cards = target.querySelectorAll('.anim-card');
  if (cards.length > 0) {
    cards.forEach(card => {
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = '';
    });
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleM() {
  document.getElementById('mDrop').classList.remove('show');
}

function tab(e, id) {
  document.querySelectorAll('.t-box').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  e.currentTarget.classList.add('active');
}
