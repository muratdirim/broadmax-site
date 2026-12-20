/* Sayfa geçişi, düğmeler ve form gönderimleri. */
let simdikiYol = null;
function sayfaAc() {
  const yol = decodeURIComponent(location.hash.slice(1)) || 'bireysel', s = SAYFA[yol], ilk = simdikiYol === null; if (yol === simdikiYol) return;
  simdikiYol = yol; pencereKapat(); menuKapat(); const tek = s?.[2];
  $('#ust').innerHTML = tek ? '' : ustMenu(yol); $('#sayfa').innerHTML = s ? s[1]() : yok(); $('#alt').innerHTML = tek ? '' : altbilgi(); $('#yuzen').hidden = !!tek;
  document.title = s ? (yol === 'bireysel' ? s[0] : s[0] + ' | Broadmax') : 'Sayfa bulunamadı | Broadmax';
  if (!ilk) { scrollTo({ top: 0, behavior: 'instant' }); $('#sayfa h1')?.focus({ preventScroll: true }); }
  slaytBasla(); fiboIzle($('#sayfa'));
  if (ilk && yol === 'bireysel') setTimeout(async () => {   // önce ana görsel iner, pencere görseli hazır olunca açılır
    await Promise.race([Promise.all($$('.hero img[fetchpriority]').map(g => g.decode().catch(() => {}))).then(() => { const d = document.createElement('div'); d.innerHTML = acilisGor(); return $('img', d).decode(); }).catch(() => {}), new Promise(r => setTimeout(r, 3500))]);
    if (simdikiYol === 'bireysel' && !pen && scrollY < 300) PENCERE.acilis();
  }, 900);
}
addEventListener('hashchange', sayfaAc);

/* ---- menüler ---- */
const megaD = () => $('[data-is=mega]'), mobD = () => $('[data-is=mobilmenu]');
function mega(ac) { const m = $('#mega'); if (!m) return; if (ac) indir(m); m.classList.toggle('ac', ac); megaD().setAttribute('aria-expanded', ac); }
function mobilMenu(ac) { const m = $('#mobil-menu'), d = mobD(); if (!m || m.classList.contains('ac') === ac) return; m.classList.toggle('ac', ac); d.setAttribute('aria-expanded', ac); d.setAttribute('aria-label', ac ? 'Menüyü kapat' : 'Menü'); d.innerHTML = ik(ac ? 'close' : 'menu'); document.documentElement.classList.toggle('kilit', ac); }
function menuKapat() { mega(false); mobilMenu(false); }
let megaSaat;
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const ic = e.target.closest('[data-is=mega],#mega'); clearTimeout(megaSaat); if (ic) { if (!$('#mega').classList.contains('ac')) megaSaat = setTimeout(() => mega(true), 90); } else if ($('#mega.ac')) megaSaat = setTimeout(() => mega(false), 280); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape' || e.defaultPrevented || pen) return; if ($('#mega.ac')) { mega(false); megaD().focus(); } else if ($('#mobil-menu.ac')) { mobilMenu(false); mobD().focus(); } else if ($('#sohbet')) sohbetAc(); });
matchMedia('(min-width:1024px)').addEventListener('change', menuKapat);

/* ---- düğmeler ---- */
const IS = {
  mega: () => { clearTimeout(megaSaat); mega(!$('#mega').classList.contains('ac') || matchMedia('(hover: hover)').matches); },
  mobilmenu: () => mobilMenu(!$('#mobil-menu').classList.contains('ac')),
  altmenu: d => { const a = $('#alt-menu').classList.toggle('ac'); d.setAttribute('aria-expanded', a); },
  en: () => bildir('İngilizce sayfalar henüz hazır değil.'), tr: () => {},
  kapat: () => pencereKapat(), sohbet: () => { mobilMenu(false); sohbetAc(); },
  sohbetbasla: () => { mesajlar = [['', 'Merhaba! Size nasıl yardımcı olabiliriz?']]; sohbetCiz(); },
  kopyala: async d => { try { await navigator.clipboard.writeText(d.dataset.metin); d.textContent = 'Kopyalandı'; setTimeout(() => d.textContent = 'Kopyala', 1800); } catch { const r = document.createRange(); r.selectNodeContents($('b', d.parentElement)); const s = getSelection(); s.removeAllRanges(); s.addRange(r); bildir('Numara seçildi, kopyalayabilirsiniz.'); } },
  goz: d => { const i = $('input', d.parentElement), g = i.type === 'password'; i.type = g ? 'text' : 'password'; d.setAttribute('aria-pressed', g); d.setAttribute('aria-label', g ? 'Şifreyi gizle' : 'Şifreyi göster'); i.focus(); gozKapat(i); },
  ofis: d => { $('.ofis') ? $('.ofis').remove() : d.closest('.harita').insertAdjacentHTML('beforeend', OFIS()); }, ofiskapat: () => { $('.ofis').remove(); $('.pim').focus({ preventScroll: true }); },
  haritaac: haritaAc, haritakapat: haritaKapat, haritasec: d => { af.apt = APT[+d.dataset.no]; af.adim = 2; afCiz(); },
  afgeri: () => { af.adim--; if (af.adim === 3) af.kisi = { ...af.kisi }; afCiz(); }, afileri: () => { af.adim++; afCiz(); }
};
document.addEventListener('click', e => {
  const d = e.target.closest('[data-is]'), a = e.target.closest('a[href^="#"]');
  if (d) { const n = d.dataset.is; if (PENCERE[n]) { const v = { ...d.dataset }; menuKapat(); PENCERE[n](v); } else IS[n](d); }
  if (a && a.hash.slice(1) === simdikiYol) { e.preventDefault(); menuKapat(); scrollTo({ top: 0 }); }
  if ($('#mega.ac') && !e.target.closest('#mega,[data-is=mega]')) mega(false);
});
/* parola alanındaki göz düğmesi alanın odağını bozmasın */
document.addEventListener('mousedown', e => { if (e.target.closest('[data-is=goz]')) e.preventDefault(); });

/* ---- formlar: denetler, sonuç ekranını gösterir. DİKKAT: sunucuya bağlanmadı, veri henüz gönderilmiyor ---- */
const FORM = {
  basvuru: alindiGoster, kurumsal: f => { f.reset(); $$('[data-tur=sec]', f).forEach(k => degerKoy(k, '')); alindiGoster(); },
  abonelik: f => { $('.o-kart').lastElementChild.remove(); $$('.o-kart h2,.o-kart .alt-y').forEach(x => x.remove()); $('.o-kart').insertAdjacentHTML('beforeend', `<div class="sonuc" style="padding-top:70px">${onayIsareti()}<h3 tabindex="-1">Başvurunuz alındı!</h3><p>${V.alindi}</p>${btn('Ana sayfaya git', { git: 'bireysel', sinif: 'tam' })}</div>`); elSalla($('.otur')); $('.sonuc h3').focus({ preventScroll: true }); $('.o-kart').scrollIntoView({ block: 'center' }); },
  abone: f => { $('[data-abone]').innerHTML = `<div class="tamam" role="status">${onayIsareti()}<div><h3>Kaydınız alındı!</h3><p>Güncel kampanyalarımızdan haberdar olacaksınız.</p></div></div>`; const g = $('.abone .hediye'); fiboOyna(g); konfeti(g, .62, .5); },
  mesaj: f => { const k = $('[data-mesaj]'); if (innerWidth > 1023) k.style.minHeight = k.offsetHeight + 'px'; k.innerHTML = `<div class="sonuc">${onayIsareti()}<h3 tabindex="-1">Mesajınız alındı!</h3><p>${V.alindi}</p></div>`; $('h3', k).focus({ preventScroll: true }); k.scrollIntoView({ block: 'center' }); fiboOyna($('.giris [data-oyun]')); },
  giris: () => bildir('Şu anda giriş yapılamıyor. Destek: 392 444 01 02'),
  af1: f => { af.bolge = topla(f)['Bölge']; af.adim = 2; afCiz(); }, af3: f => { af.kisi = topla(f); af.adim = 4; afCiz(); }, af4: () => { af.adim = 5; afCiz(); }
};
document.addEventListener('submit', e => {
  const f = e.target, n = f.dataset.form; if (!n) return; e.preventDefault();
  if (n === 'sohbet') { const i = $('input', f), t = i.value.trim(); if (t) sohbetYaz(t); return; }
  let ok = denetle(f, n.startsWith('af'));
  if (n === 'af1' && !af.apt) { const k = $('[data-alan=apartman]', f); hataYaz(k, V.hata.apt); ok = false; }
  if (!ok) return; const b = $('button.btn:not([type=button])', f); if (b.disabled) return; b.disabled = true; setTimeout(() => { if (!f.isConnected) return; b.disabled = false; FORM[n](f); }, 380);
});

$('#yuzen').innerHTML = `<button type="button" data-is="sohbet" aria-expanded="false" aria-label="Canlı sohbeti aç">${BALON}</button><button type="button" data-is="fiber" aria-label="Fiber hız sorgulama">${ik('search')}</button>`;
sayfaAc();
