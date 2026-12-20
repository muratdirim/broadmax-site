/* Fibo'nun sürprizleri. Kural: kısa, bir kez, kullanıcı bir şey yapınca; kendi kendine dönüp durmaz. */
function oynat(el, sinif, sure) { if (!el || azHareket.matches || el.classList.contains(sinif)) return; el.classList.add(sinif); setTimeout(() => el.classList.remove(sinif), sure); }
/* El sallama: [kare, süre]. Kol kalkar, üç kez sallanır, iner; Fibo gülümser. */
const EL = [[1, 70], [2, 70], [3, 70], [4, 70], ...Array(3).fill([[5, 150], [6, 60], [7, 170], [6, 60]]).flat(), [4, 80], [3, 75], [2, 75], [1, 85], ['gul', 450]];
let elGorsel; const elHazir = () => elGorsel ||= Promise.all(['otur-el', 'otur-gul'].map(a => Object.assign(new Image(), { src: `img/${a}.webp` }).decode().catch(() => {})));
function elDur(o) { clearTimeout(o.elSaat); o.classList.remove('salla'); delete o.dataset.k; }
async function elSalla(o) {
  if (!o || azHareket.matches || o.classList.contains('salla') || o.classList.contains('gizle')) return;
  o.classList.add('salla'); await elHazir(); let i = 0;
  (function kare() { if (!o.classList.contains('salla')) return; if (i === EL.length) return elDur(o); const [k, s] = EL[i++]; o.dataset.k = k; o.elSaat = setTimeout(kare, s); })();
}
const fiboKart = e => $('.otur', e.closest?.('[data-fibokart]') || document.createElement('i'));

/* fare: kartın üzerine gelince el sallar, ayaktaki Fibo'lar oynar */
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return;
  const k = e.target.closest('[data-fibokart]'); if (k && !k.contains(e.relatedTarget)) elSalla($('.otur', k));
  const f = e.target.closest('[data-oyun]'); if (f && !f.contains(e.relatedTarget)) fiboOyna(f);
});
const SURE = { zipla: 700, kos: 900, sallan: 1100, suzul: 2600, parla: 1100 };
function fiboOyna(f) { oynat(f, 'oyna-' + f.dataset.oyun, SURE[f.dataset.oyun]); }
/* dokunma: Fibo'ya dokununca */
document.addEventListener('click', e => {
  const o = e.target.closest('[data-otur]'); if (o) elSalla(o);
  const f = e.target.closest('[data-oyun]'); if (f) { fiboOyna(f); if (f.classList.contains('hediye')) konfeti(f, .5, .62); }
});
/* telefonda: kart ekrana gelince bir kez el sallar; ayaktaki Fibo bir kez oynar */
const gorunce = new IntersectionObserver(l => l.forEach(x => {
  if (!x.isIntersecting) return; gorunce.unobserve(x.target); setTimeout(() => x.target.dataset.oyun ? fiboOyna(x.target) : elSalla(x.target), 650);
}), { threshold: .6 });
const dokunmatik = matchMedia('(hover: none)');
function fiboIzle(kok) { if ($('.otur', kok)) elHazir(); if (dokunmatik.matches) $$('.otur,[data-oyun]', kok).forEach(f => gorunce.observe(f)); else if (kok.tagName === 'DIALOG') setTimeout(() => elSalla($('.otur', kok)), 500); }

/* şifre yazılırken gözlerini kapatır; şifre gösterilince açar */
function gozKapat(i) { const o = fiboKart(i); if (!o) return; const k = i === document.activeElement && i.type === 'password'; if (k) elDur(o); o.classList.toggle('gizle', k); }
document.addEventListener('focusin', e => { if (e.target.closest?.('[data-tur=sifre]') && e.target.matches('input')) gozKapat(e.target); });
document.addEventListener('focusout', e => { if (e.target.closest?.('[data-tur=sifre]') && e.target.matches('input')) fiboKart(e.target)?.classList.remove('gizle'); });

/* hediye kutusundan yaprak konfeti: bir patlama */
function konfeti(el, x = .5, y = .5) {
  if (azHareket.matches || $('.konfeti')) return; const r = el.getBoundingClientRect(), k = document.createElement('div'); k.className = 'konfeti'; k.setAttribute('aria-hidden', 'true'); k.style.cssText = `position:fixed;left:${r.left + r.width * x}px;top:${r.top + r.height * y}px`;
  k.innerHTML = Array.from({ length: 26 }, (_, i) => { const a = -Math.PI * (.12 + .76 * Math.random()), g = 110 + Math.random() * 170; return `<i style="--x:${Math.cos(a) * g}px;--y:${Math.sin(a) * g + 60}px;--d:${Math.random() * 700 - 350}deg;background:${['#A6EB5C', '#fff', '#4A7A1E', '#12170F', '#C9FF8E'][i % 5]};animation-delay:${Math.random() * .12}s"></i>`; }).join('');
  document.body.append(k); setTimeout(() => k.remove(), 1800);
}
