/* Ortak parçalar: ikon, düğme, kart, üst menü, altbilgi. Metinler veri.js'ten gelir. */
const V = window.V;
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
const TEL = '+90 392 444 01 02', TELH = 'tel:+903924440102', POSTA = 'info@broadmax.net';

/* Sayfaların adresleri (eski sitedekilerle aynı). Dosyadan açılınca bağlantılar .html ile biter. */
const ADRES = { bireysel: '', kurumsal: 'kurumsal', wdsl: 'hizmetler-wdsl', plus: 'hizmetler-fiber', gamer: 'hizmetler-gamer', apartman: 'hizmetler-apartman', adsl: 'hizmetler-adsl', vdsl: 'hizmetler-vdsl', airfiber: 'hizmetler-airfiber', fibermax: 'fibermax', sss: 'sikca-sorulan-sorular', kampanyalar: 'kampanyalar', iletisim: 'iletisim', online: 'online-islemler' };
let dosyadan = location.protocol === 'file:';
const yer = y => dosyadan ? (ADRES[y] || 'index') + '.html' : ADRES[y] || './';
const PORTAL = 'https://online.broadmax.net/';

const ik = n => `<svg class="ik ik-${n}" viewBox="0 0 24 24" aria-hidden="true">${V.ikon[n].split(/ (?=M)/).map(d => `<path d="${d}"/>`).join('')}</svg>`;
const IGNE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 24C6 16 3 12.5 3 9a9 9 0 1 1 18 0c0 3.500-3 7-9 15z" fill="currentColor" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="9" r="3.400" fill="#fff"/></svg>';
const ikk = n => `<span class="ikon-k">${ik(n)}</span>`;
/* Logodaki kanat yaprağı gibi incelen çizgi */
const cizgi = () => '<svg class="cizgi" viewBox="0 -3 100 10" aria-hidden="true"><path fill="currentColor" d="M0 5.500C30 .55 68-1.375 100 .66 70 2.310 35 4.125 0 5.500Z"/></svg>';
const kavis = (renk = '#fff') => `<svg class="kavis" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path fill="${renk}" d="M0 70C520 70 1080 43 1440 0V70Z"/></svg>`;
/* Görsel: tarayıcı ekrana uyan boyu ve AVIF / WebP'den bildiğini seçer. boy = ekranda kapladığı genişlik.
   hizli: hemen ve öncelikli iner; sonra: indir() çağrılana kadar inmez; ikisi de yoksa ekrana yaklaşınca iner. */
const resim = (ad, { boy = '100vw', alt = '', sinif = '', hizli, sonra, ek = '' } = {}) => {
  const l = GORSEL[ad], d = sonra ? 'data-' : '', k = t => l.length > 1 ? l.map(w => `img/${ad}-${w}.${t} ${w}w`).join(', ') : `img/${ad}-${l[0]}.${t}`, s = l.length > 1 ? `sizes="${boy}"` : '';
  return `<picture><source type="image/avif" ${d}srcset="${k('avif')}" ${s}><img ${s} ${d}srcset="${k('webp')}" ${d}src="img/${ad}-${l.at(-1)}.webp" alt="${alt}" class="${sinif}" ${hizli ? 'fetchpriority="high"' : sonra ? '' : 'loading="lazy"'} ${ek}></picture>`;
};
const acilisGor = () => resim('acilis-girne', { boy: BOY.acilis, alt: 'Fibo, Girne Limanı’nda', hizli: 1 });
const indir = kok => $$('[data-srcset]', kok).forEach(g => { g.srcset = g.dataset.srcset; if (g.dataset.src) g.src = g.dataset.src; g.removeAttribute('data-srcset'); g.removeAttribute('data-src'); });
const BOY = { hero: '(max-width:767px) 560px, (max-width:1023px) 1075px, max(100vw, 1860px)', fibo: '(max-width:1023px) 200px, 400px', acilis: '(max-width:1023px) 330px, 986px' };
const kanat = (r = 'beyaz') => `<img class="kanat" src="img/kanat-${r}.webp" alt="" loading="lazy">`;
/* Tıklama: is = pencere ya da iş, git = sayfa, url = başka adres */
const btn = (t, { git, url = git && yer(git), is, sinif = '', ikon = 'arrow', ek = '' } = {}) => {
  const ic = `${t}${ikon ? ik(ikon) : ''}`;
  return url ? `<a class="btn ${sinif}" href="${url}" ${ek}>${ic}</a>` : `<button type="button" class="btn ${sinif}" ${is ? `data-is="${is}"` : ''} ${ek}>${ic}</button>`;
};
/* Ayakta duran Fibo: dokununca / üzerine gelince küçük bir hareket yapar */
const OYUN = { router: 'zipla', kosan: 'kos', gamer: 'sallan', apartman: 'zipla', kablo: 'parla', destek: 'sallan', airfiber: 'suzul', wdsl: 'parla', plus: 'zipla', adsl: 'parla', vdsl: 'parla', kampanya: 'zipla', kopuk: 'sallan', kurumsal: 'zipla', soru: 'sallan', hediye: 'zipla' };
const fibo = (ad, sinif = '', hizli = false) => `<button type="button" class="fibo-k ${sinif}" data-oyun="${OYUN[ad]}" aria-label="Fibo" tabindex="-1">${resim('fibo-' + ad, { boy: BOY.fibo, sinif: 'fibo', alt: 'Broadmax maskotu Fibo', hizli })}</button>`;
/* Kartın kenarında oturan Fibo: el sallar, şifre yazarken gözlerini kapatır */
const oturan = () => `<button type="button" class="otur" data-otur aria-label="Fibo’ya el salla">${resim('otur', { sinif: 'normal', hizli: 1 })}<span class="el"></span><span class="gul"></span>${resim('otur-goz', { sinif: 'goz' })}</button>`;

const sekmeler = (ad, secili, { id, koyu, cok } = {}) => `<div class="sekme ${koyu ? 'koyu' : ''} ${cok ? 'cok' : ''}" role="tablist" data-sekme="${id}">${ad.map(a => `<button type="button" role="tab" aria-selected="${a === secili}" tabindex="${a === secili ? 0 : -1}">${a}</button>`).join('')}</div>`;
const onayIsareti = (ikon = 'check', sari) => `<div class="onay ${sari ? 'sari' : ''}"><span>${ik(ikon)}</span></div>`;

/* ---- paket kartı ---- */
const ayAdi = s => s === 'Aylık' ? '1 Ay' : s;
const kart = (p, sure) => {
  const paket = `Broadmax - ${p.ad} - ${ayAdi(sure)}`;
  return `<article class="kart">${kanat('yesil')}
  <div class="ust-k"><small>Broadmax</small><h3 class="${p.ad.length > 17 ? 'uzun' : ''}">${p.ad}</h3></div>
  <div class="rozet">${p.fiyat}${p.sure ? `<span>${p.sure}</span>` : ''}</div>
  <div class="hiz ${p.ek[0] === ' ' ? 'ayri' : ''}"><b>${p.hiz}</b>${p.ek.trim()}</div>
  ${p.hediye ? '<div class="hed"><span><b>12 Ay</b>paket</span>+<span><b>2 Ay</b>bedava</span></div>' : ''}
  <ul class="oz">${p.oz.map(o => `<li>${ik('check')}${o}</li>`).join('')}</ul>
  ${btn('Şimdi Başvur', { sinif: 'tam', is: p.ad.startsWith('Airfiber') ? 'airpaket' : 'basvuru', ek: `data-paket="${esc(paket)}" data-fiyat="${p.fiyat}" aria-label="Şimdi Başvur: ${esc(paket)}"` })}</article>`;
};
const fmxKart = (h, f, s) => `<article class="kart fk">${kanat('yesil')}<div class="ust-k"><img src="img/fibermax.svg" alt="Fibermax" width="1198" height="332"></div>
  <div class="rozet">${f} TL<span>/ ay</span></div><div class="hiz"><b data-say="${h}">${h}</b>Mbps</div>${btn('Hemen Başvur', { sinif: 'tam', is: 'hemen', ek: `data-paket="Fibermax ${h} Mbps - ${s}" data-fiyat="${f} TL / ay" aria-label="Hemen Başvur: Fibermax ${h} Mbps"` })}</article>`;
const notu = (t = V.not_) => `<div class="notu"><div>${ikk('shield')}<h3>Fiyat bilgisi</h3></div><p>${t}</p></div>`;

/* ---- üst menü ---- */
const MENU = [['Bireysel', 'bireysel'], ['Kurumsal', 'kurumsal'], ['Paketler', null], ['Sıkça Sorulan Sorular', 'sss'], ['Kampanyalar', 'kampanyalar'], ['İletişim', 'iletisim']];
const PAKET = [['WDSL', 'wifi', 'wdsl'], ['Plus', 'bolt', 'plus'], ['Gamer', 'gamepad', 'gamer'], ['Apartman', 'building', 'apartman'], ['ADSL', 'phone', 'adsl'], ['VDSL', 'activity', 'vdsl'], ['Airfiber', 'send', 'airfiber'], ['Fibermax', 'plug', 'fibermax']];
function ustMenu(yol) {
  const pk = PAKET.some(p => p[2] === yol), akt = y => y === yol || (y === null && pk) ? 'aktif' : '';
  const simdi = y => y === yol ? 'aria-current="page"' : '';
  return `<div class="serit"><div class="ic"><a href="${yer('iletisim')}">Bize Ulaşın</a><i></i><a href="${TELH}">${ik('phone')}${TEL}</a><i></i><a href="mailto:${POSTA}">${ik('mail')}${POSTA}</a><i></i><button type="button" data-is="banka">${ik('card')}Banka Hesap</button><i></i><button type="button" aria-current="true" data-is="tr">TR</button><button type="button" data-is="en">EN</button></div></div>
  <nav class="nav" aria-label="Ana menü"><div class="ic"><a class="logo" href="${yer('bireysel')}" aria-label="Broadmax ana sayfa"><img src="img/broadmax-beyaz.svg" alt="Broadmax" width="160" height="40"></a>
    <ul class="liste">${MENU.map(([t, y]) => `<li>${y ? `<a class="${akt(y)}" href="${yer(y)}" ${simdi(y)}>${t}</a>` : `<button type="button" class="${akt(null)}" data-is="mega" aria-expanded="false" aria-controls="mega">${t}${ik('chevron')}</button>`}</li>`).join('')}</ul>
    <div class="sag">${btn('Airfiber Başvuru', { sinif: 'cam', is: 'airfiber', ikon: null })}${btn('Online İşlemler', { git: 'online', ikon: null })}</div></div>
    <div class="mega" id="mega"><div><h2>Paketler</h2><ul>${PAKET.map(([t, i, y]) => `<li><a href="${yer(y)}" class="${y === yol ? 'secili' : ''}" ${simdi(y)}>${ikk(i)}${y === 'fibermax' ? '<img class="f" src="img/fibermax.svg" alt="Fibermax" width="122" height="34">' : t}${ik('arrow')}</a></li>`).join('')}</ul></div><div class="yan-g">${kanat()}${resim('fibo-kosan', { boy: '320px', sinif: 'fibo', sonra: 1 })}</div></div></nav>
  <div class="mobil-ust"><a class="logo" href="${yer('bireysel')}" aria-label="Broadmax ana sayfa"><img src="img/broadmax-beyaz.svg" alt="Broadmax" width="136" height="34"></a>
    <button type="button" class="k" data-is="fiber" aria-label="Fiber hız sorgulama">${ik('search')}</button><a class="k y" href="${yer('online')}" aria-label="Online İşlemler">${ik('user')}</a><button type="button" class="k" data-is="mobilmenu" aria-label="Menü" aria-expanded="false" aria-controls="mobil-menu">${ik('menu')}</button></div>
  <nav class="mobil-menu" id="mobil-menu" aria-label="Mobil menü">${kanat()}<ul class="ana-l">${MENU.map(([t, y]) => y ? `<li><a class="s ${akt(y)}" href="${yer(y)}" ${simdi(y)}>${t}${ik('arrow')}</a></li>` : `<li><button type="button" class="s" data-is="altmenu" aria-expanded="${pk}" aria-controls="alt-menu">${t}<span class="ak"></span></button><div class="alt-menu ${pk ? 'ac' : ''}" id="alt-menu"><ul>${PAKET.map(([p, i, a]) => `<li><a href="${yer(a)}" ${simdi(a)}>${ikk(i)}${a === 'fibermax' ? '<img src="img/fibermax-beyaz.svg" alt="Fibermax" width="96" height="27">' : p}</a></li>`).join('')}</ul></div></li>`).join('')}</ul>
    <div class="dugmeler">${btn('Online İşlemler', { git: 'online', ikon: 'user' })}${btn('Airfiber Başvuru', { sinif: 'cam', is: 'airfiber' })}</div>
    <div><a class="il" href="${TELH}">${ik('phone')}${TEL}</a></div><div><a class="il" href="mailto:${POSTA}">${ik('mail')}${POSTA}</a></div><div><button type="button" class="il" data-is="sohbet">${ik('headset')}Canlı Destek</button></div><div><button type="button" class="il" data-is="banka">${ik('card')}Banka Hesap</button><a class="il" href="${yer('iletisim')}">${ik('pin')}Bize Ulaşın</a></div>
    <div class="dil"><button type="button" aria-current="true" data-is="tr">TR</button><button type="button" data-is="en">EN</button></div></nav>`;
}
const altbilgi = () => `<footer>${kanat('yesil')}<div class="ic"><div class="sutun">
  <a class="logo logo-s" href="${yer('bireysel')}" aria-label="Broadmax ana sayfa"><img src="img/broadmax-beyaz.svg" alt="Broadmax" width="230" height="57" loading="lazy"></a>
  <div class="kunye"><h3>${ik('pin')}Mağusa Merkez</h3><p>İsmet İnönü Bulvarı No: 79/B Broadmax Apt. Dumlupınar Mağusa / Kıbrıs</p></div>
  <div class="kunye"><h3>${ik('pin')}Girne</h3><p>Karaoğlanoğlu Cd. Dima Discount Karaoğlanoğlu / Girne 99300</p></div>
  <div class="ilk"><div class="kunye"><h3>${ik('phone')}Çağrı Merkezi</h3><a href="${TELH}">${TEL}</a></div><div class="kunye"><h3>${ik('mail')}E-posta</h3><a href="mailto:${POSTA}">${POSTA}</a></div></div>
  <div class="sos-k"><h3>Bizi Takip Edin</h3><div class="sos"><a href="https://www.facebook.com/broadmaxinternet/" target="_blank" rel="noopener" aria-label="Facebook">${ik('facebook')}</a><a href="https://www.instagram.com/broadmaxcyprus/" target="_blank" rel="noopener" aria-label="Instagram">${ik('instagram')}</a></div></div>
  </div><div class="dip"><span>Tüm hakları saklıdır. Broadmax - © 2026</span></div></div></footer>`;

let bildirimSaat;
function bildir(t) { const b = $('#bildirim'); b.textContent = t; ($('dialog[open]') || document.body).append(b); requestAnimationFrame(() => b.classList.add('ac')); clearTimeout(bildirimSaat); bildirimSaat = setTimeout(() => b.classList.remove('ac'), 3600); }
