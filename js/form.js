/* Form alanları: çizimi, denetimi, açılır liste. */
let alanNo = 0;
const TUR = {
  ad: { tip: 'text', ek: 'autocomplete="name" autocapitalize="words"' },
  tel: { tip: 'tel', ek: 'inputmode="tel" autocomplete="tel-national" maxlength="17"' },
  mail: { tip: 'email', ek: 'inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false"' },
  daire: { tip: 'text', ek: 'inputmode="numeric" maxlength="5" autocomplete="off"' },
  kimlik: { tip: 'text', ek: 'inputmode="numeric" maxlength="12" autocomplete="off"' },
  sifre: { tip: 'password', ek: 'autocomplete="off"' },
  metin: { tip: 'text', ek: 'autocomplete="off"' }
};
/* a: {ad, tur, yer, ikon, et (görünen etiket), ipucu, secenek, bos (boşken yazılacak hata), deger} */
function alan(a) {
  const id = 'a' + ++alanNo, e = a.et || a.ad, hata = `<span class="hata" id="${id}h" role="alert"></span>`, ip = a.ipucu ? `<span class="ipucu" id="${id}i">${a.ipucu}</span>` : '';
  const ort = `id="${id}" aria-describedby="${id}h${a.ipucu ? ` ${id}i` : ''}"`, et = `<label class="${a.et ? 'et' : 'gizli'}" for="${id}">${e}</label>`;
  const veri = `data-alan="${a.ad}" data-tur="${a.tur || 'metin'}" ${a.bos ? `data-bos="${a.bos}"` : ''}`;
  if (a.tur === 'sec') return `<div class="alan" ${veri} data-secenek="${esc(JSON.stringify(a.secenek || []))}">${et}<button type="button" class="kutu" ${ort} aria-haspopup="listbox" aria-expanded="false">${a.ikon ? ik(a.ikon) : ''}<span class="deger ${a.deger ? 'var' : ''}">${esc(a.deger || a.yer || a.ad)}</span>${ik('chevron')}</button><input type="hidden" value="${esc(a.deger || '')}">${hata}${ip}</div>`;
  if (a.tur === 'uzun') return `<div class="alan" ${veri}>${et}<div class="kutu"><textarea ${ort} placeholder="${a.yer || a.ad}" maxlength="1000"></textarea></div>${hata}${ip}</div>`;
  const t = TUR[a.tur || 'metin'];
  return `<div class="alan" ${veri}>${et}<div class="kutu">${a.ikon ? ik(a.ikon) : ''}<input ${ort} type="${t.tip}" ${t.ek} placeholder="${a.yer || a.ad}" value="${esc(a.deger || '')}">${a.tur === 'sifre' ? `<button type="button" class="goz-d" data-is="goz" aria-pressed="false" aria-label="Şifreyi göster">${ik('eye')}</button>` : ''}</div>${hata}${ip}</div>`;
}
const guvenlik = () => `<div class="alan" data-alan="guvenlik" data-tur="guv"><label class="guv"><input type="checkbox">Güvenlik doğrulaması</label><span class="hata" role="alert"></span></div>`;
const telRakam = v => v.replace(/\D/g, '').replace(/^(0090|90(?=5\d{9}))/, '').replace(/^0/, '').slice(0, 10);
const telBicim = v => telRakam(v).replace(/^(\d{3})(\d{0,3})(\d{0,2})(\d{0,2}).*/, (_, a, b, c, d) => [a, b, c, d].filter(Boolean).join(' '));

const degeri = k => k.dataset.tur === 'guv' ? $('input', k).checked : ($('textarea', k) || $('input', k)).value.trim();
function hataBul(k, uzunMetin) {
  const v = degeri(k), t = k.dataset.tur, H = V.hata;
  if (t === 'guv') return v ? '' : H.guvenlik;
  if (!v) return k.dataset.bos || H.bos;
  if (t === 'tel' && !/^5\d{9}$/.test(telRakam(v))) return uzunMetin ? H.tel : H.tel2;
  if (t === 'mail' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return uzunMetin ? H.mail : H.mail2;
  if (t === 'daire' && !/^[1-9]\d{0,3}[a-zA-Z]?$/.test(v)) return H.daire;
  return '';
}
function hataYaz(k, m) {
  k.classList.toggle('hatali', !!m); $('.hata', k).textContent = m || '';
  const g = $('input:not([type=hidden]),textarea,button.kutu', k); if (g) m ? g.setAttribute('aria-invalid', 'true') : g.removeAttribute('aria-invalid');
}
/* Bütün alanları denetler; ilk hatalıya götürür */
function denetle(kok, uzunMetin) {
  let ilk; for (const k of $$('[data-alan]', kok)) { const m = hataBul(k, uzunMetin); hataYaz(k, m); if (m && !ilk) ilk = k; }
  if (ilk) { const g = $('input:not([type=hidden]),textarea,button.kutu', ilk); g.focus({ preventScroll: true }); ilk.scrollIntoView({ block: 'center', behavior: azHareket.matches ? 'auto' : 'smooth' }); }
  return !ilk;
}
const topla = kok => Object.fromEntries($$('[data-alan]', kok).map(k => [k.dataset.alan, degeri(k)]));

document.addEventListener('input', e => {
  const k = e.target.closest('[data-alan]'); if (!k) return;
  if (k.dataset.tur === 'tel' && e.target.selectionStart === e.target.value.length && e.inputType !== 'deleteContentBackward') e.target.value = telBicim(e.target.value);
  if (k.classList.contains('hatali') && !hataBul(k, !!k.closest('.af'))) hataYaz(k, '');
});

/* ---- açılır liste ---- */
let acikListe = null;
function listeKapat(odak) { if (!acikListe) return; const { d, l, p } = acikListe; acikListe = null; l.remove(); p.remove(); d.setAttribute('aria-expanded', 'false'); d.removeAttribute('aria-activedescendant'); if (odak) d.focus({ preventScroll: true }); }
function listeAc(d) {
  const k = d.closest('[data-alan]'), sec = JSON.parse(k.dataset.secenek), deger = $('input', k).value; if (!sec.length) { if (k.dataset.onemli) bildir(k.dataset.onemli); return; }
  const p = document.createElement('div'); p.id = 'liste-perde'; const l = document.createElement('div'); l.id = 'liste'; l.setAttribute('role', 'listbox'); l.setAttribute('aria-label', k.dataset.alan);
  l.innerHTML = `<h3>${k.dataset.alan}</h3>` + sec.map((s, i) => `<div role="option" id="sec${i}" aria-selected="${s === deger}">${esc(s)}${s === deger ? ik('check') : ''}</div>`).join('');
  (d.closest('dialog') || document.body).append(p, l); d.setAttribute('aria-expanded', 'true');
  const r = d.getBoundingClientRect(), y = Math.min(l.scrollHeight, 320), alta = innerHeight - r.bottom - 14;
  l.style.left = r.left + 'px'; l.style.width = r.width + 'px'; l.style.top = (alta >= y || alta > r.top ? r.bottom + 6 : r.top - y - 6) + 'px'; if (alta < y && alta > r.top) l.style.maxHeight = alta + 'px';
  acikListe = { d, l, p, k, sec, i: Math.max(0, sec.indexOf(deger)) }; odakla(0);
  p.addEventListener('click', () => listeKapat(true));
  l.addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o) secimYap(+o.id.slice(3)); });
}
function odakla(adim) {
  const a = acikListe, o = $$('[role=option]', a.l); a.i = (a.i + adim + o.length) % o.length; o.forEach((x, i) => x.classList.toggle('odak', i === a.i));
  a.d.setAttribute('aria-activedescendant', 'sec' + a.i); const x = o[a.i]; if (x.offsetTop < a.l.scrollTop + 60 || x.offsetTop + x.offsetHeight > a.l.scrollTop + a.l.clientHeight) a.l.scrollTop = x.offsetTop - a.l.clientHeight / 2;
}
function degerKoy(k, v) { const y = $('.deger', k); $('input', k).value = v; y.textContent = v || y.dataset.yer || k.dataset.alan; y.classList.toggle('var', !!v); }
function secimYap(i) { const { k, sec } = acikListe; degerKoy(k, sec[i]); hataYaz(k, ''); listeKapat(true); k.dispatchEvent(new CustomEvent('secildi', { bubbles: true, detail: sec[i] })); }
document.addEventListener('click', e => { const d = e.target.closest('button.kutu[aria-haspopup]'); if (d) acikListe?.d === d ? listeKapat(true) : (listeKapat(), listeAc(d)); });
document.addEventListener('keydown', e => {
  const d = e.target.closest?.('button.kutu[aria-haspopup]');
  if (!acikListe) { if (d && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); listeAc(d); } return; }
  const t = { ArrowDown: () => odakla(1), ArrowUp: () => odakla(-1), Enter: () => secimYap(acikListe.i), ' ': () => secimYap(acikListe.i), Escape: () => listeKapat(true) }[e.key];
  if (t) { e.preventDefault(); e.stopPropagation(); t(); } else if (e.key === 'Tab') listeKapat();
  else if (e.key.length === 1) { const i = acikListe.sec.findIndex(s => s.toLocaleLowerCase('tr').startsWith(e.key.toLocaleLowerCase('tr'))); if (i >= 0) odakla(i - acikListe.i); }
}, true);
addEventListener('resize', () => listeKapat());
addEventListener('scroll', e => { if (acikListe && innerWidth > 639 && e.target !== acikListe.l) listeKapat(); }, true);
