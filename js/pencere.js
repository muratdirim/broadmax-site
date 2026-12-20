/* Pencereler: başvurular, banka, açılış, Airfiber'in beş adımı, canlı sohbet. */
let pen = null, acan = null;
/* Android'in geri tuşu ve iPhone'da kenardan kaydırma sayfadan çıkmasın, pencereyi kapatsın */
addEventListener('popstate', () => { if (pen && !history.state?.pen) pencereKapat(true); });
function pencereAc(ic, sinif = '') {
  const vardi = !!pen; pencereKapat(true); acan = document.activeElement; if (!vardi) { history.pushState({ pen: 1 }, ''); document.body.style.paddingRight = innerWidth - document.documentElement.clientWidth + 'px'; } const d = document.createElement('dialog'); d.innerHTML = `<div class="p-alan"><div class="pen ${sinif}" data-fibokart>${ic}</div></div>`;
  document.body.append(d); pen = d; $('.pen', d).insertAdjacentHTML('beforeend', `<button type="button" class="kapat" data-is="kapat" aria-label="Kapat">${ik('close')}</button>`);
  const b = $('h2', d); if (b) { b.id = 'pen-b'; b.tabIndex = -1; d.setAttribute('aria-labelledby', 'pen-b'); } d.showModal(); b?.focus({ preventScroll: true }); d.scrollTop = 0;
  let disa; d.addEventListener('pointerdown', e => disa = !e.target.closest('.pen') && e.clientX < d.clientWidth);
  d.addEventListener('click', e => { if (disa && !e.target.closest('.pen,#liste,#liste-perde') && !doluMu(d)) pencereKapat(); });
  d.addEventListener('cancel', e => { if (e.target !== d) return; e.preventDefault(); acikListe ? listeKapat(true) : pencereKapat(); });
  fiboIzle(d); return d;
}
/* Yazılmış bir form varken dışına dokunmak kapatmasın */
const doluMu = d => $$('input:not([type=checkbox]):not([type=hidden]),textarea', d).some(i => i.value && i.value !== i.defaultValue);
function pencereKapat(sessiz) { if (!pen) return; if (sessiz !== true && history.state?.pen) history.back(); document.body.style.paddingRight = ''; listeKapat(); document.body.append($('#bildirim')); const d = pen; pen = null; d.close(); d.remove(); if (acan?.isConnected) acan.focus({ preventScroll: true }); }
const pencere = (bas, ic, { sinif, yan = '' } = {}) => pencereAc(`${oturan()}<div class="bas-s"><h2>${bas}</h2>${yan}</div>${cizgi()}<div class="govde-p">${ic}</div>`, sinif);
const gonder = (t, ikon = 'arrow', s = '') => `<button class="btn ${s}">${t}${ikon ? ik(ikon) : ''}</button>`;
/* Formlar henüz sunucuya bağlı değil: alındı denmez, telefon ve bilgilerle doldurulmuş e-posta verilir. Bağlanınca burası değişecek. */
const ilet = (konu, b) => { const m = Object.entries(b).filter(([a, v]) => a !== 'guvenlik' && v).map(([a, v]) => `${a}: ${v}`).join('\r\n'); return `<div class="sonuc">${onayIsareti('phone', 1)}<h3 tabindex="-1">Bilgileriniz henüz gönderilmedi</h3><p>Online başvuru şu anda kapalı. Bizi arayın ya da bilgilerinizi hazır e-postayla gönderin.</p><div class="dikey">${btn('392 444 01 02', { url: TELH, ikon: 'phone', sinif: 'tam' })}${btn('E-posta ile gönder', { url: `mailto:${POSTA}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(m)}`, ikon: 'mail', sinif: 'tam soluk' })}</div></div>`; };
function iletGoster(f, konu) {
  const s = $('.secilen', f), ic = ilet(konu, { ...(s && { Paket: $$('span,b', s).map(x => x.textContent).join(' - ') }), ...topla(f) });
  if (pen) { $('.govde-p', pen).innerHTML = ic; $('.bas-s img', pen)?.remove(); pen.scrollTop = 0; } else pencere(konu, ic, { sinif: 'dar' });
  $('.pen', pen).style.setProperty('--w', '620px'); $('.sonuc h3', pen).focus({ preventScroll: true });
}

const PENCERE = {
  hemen: d => $('.pen', pencere('Hemen Başvur', `<form class="form" novalidate data-form="basvuru">${d?.paket ? `<div class="secilen"><span>${esc(d.paket).replace(/(\d+) (Ay|Mbps)/g, '$1&nbsp;$2')}</span><b>${esc(d.fiyat)}</b></div>` : ''}${KADI()}${KTEL()}<p class="kucuk-y">${d?.paket ? V.fmx.not_ : V.not_}</p>${gonder('Şimdi Başvur')}</form>`)).style.setProperty('--w', '620px'),
  basvuru: d => pencere('Hemen Başvur', `<form class="form" novalidate data-form="basvuru"><div class="secilen"><span>${esc(d.paket).replace(/(\d+) (Ay|Mbps)/g, '$1&nbsp;$2')}</span><b>${esc(d.fiyat)}</b></div><div class="iki">${KADI()}${KTEL()}${KMAIL()}${KSEHIR()}</div><p class="kucuk-y">${V.not_}</p><div class="iki">${guvenlik()}${gonder('Şimdi Başvur')}</div></form>`),
  fiber: () => pencere('Fiber Hız Sorgulama', `<form class="form" novalidate data-form="basvuru"><p class="kucuk-y b">${V.fiberMetin}</p><div class="iki">${KADI()}${KTEL()}${KMAIL()}${KSEHIR()}</div><div class="iki">${guvenlik()}${gonder('Sorgula', 'search')}</div></form>`, { yan: '<img src="img/fibermax.svg" alt="Fibermax" width="148" height="41">' }),
  banka: () => pencere('Banka Hesap Numaraları', `<ul class="banka">${V.banka.map(([a, b, c]) => `<li>${ikk('card')}<div><small>${a}</small><b>${b}</b><span>${c}</span></div><button type="button" data-is="kopyala" data-metin="${b}" aria-label="Kopyala: ${a}">Kopyala</button></li>`).join('')}</ul>`),
  airpaket: d => {
    const p = V.paket.airfiber, l = p.sek.flatMap(s => p.p[s].map(x => `Broadmax - ${x.ad} - ${ayAdi(s)}`));
    pencere('Airfiber Başvurusu', `<form class="form" novalidate data-form="basvuru"><div class="iki">${KADI()}${alan({ ad: 'Telefon', tur: 'tel', yer: '05** *** ** **', ikon: 'phone' })}${KMAIL()}${KSEHIR()}${alan({ ad: 'Apartman Adı', ikon: 'building' })}${alan({ ad: 'Daire No', tur: 'daire', ikon: 'layers' })}</div>${alan({ ad: 'Paket Tipi', et: 'Paket Tipi', tur: 'sec', ikon: 'wifi', secenek: l, deger: d.paket || l[0] })}<div class="iki">${guvenlik()}${gonder('Hemen Başvur')}</div></form>`);
  },
  acilis: () => pencereAc(`<div class="gor">${acilisGor()}<div class="yz"><img src="img/broadmax-beyaz.svg" alt="Broadmax" width="170" height="42"><div class="dev">Airfiber</div><h2>Apartmanınızda<br>Airfiber var!</h2>${cizgi()}<p>Yüksek hızlı internet için hemen başvurun.</p></div></div><div class="alt-d">${btn('Hemen Başvur', { sinif: 'tam', is: 'airfiber' })}</div>`, 'acilis'),
  airfiber: () => { af = { adim: 1 }; pencere('Airfiber Başvurusu', '<div class="af" data-af></div>', { sinif: 'airf' }); afCiz(); }
};

/* ---------- Airfiber başvurusu ---------- */
/* Apartman listesi sunucuya bağlanınca buradan kaldırılacak. */
const APT = [{ ad: V.apt[0], var: 1, uz: 45, x: 0, y: 0 }, { ad: V.apt[1], var: 1, uz: 70, x: -50, y: 30 }, { ad: V.apt[2], var: 0, uz: 85, x: 48, y: -34 }];
let af = {};
const kucult = s => s.toLocaleLowerCase('tr');
const adimlar = n => `<div class="adimlar"><div><small>BAŞVURU ADIMI</small><span class="n"><b>${n}</b> / 5</span></div><div class="c" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'd' : ''}"></i>`).join('')}</div></div>`;
const afSol = () => `<div class="sol"><span class="et">Airfiber</span><h3>APARTMANINIZDA AIRFIBER VAR!</h3><p>Yüksek hızlı internet için hemen başvurun.</p><div class="gorsel" role="img" aria-label="Kuzey Kıbrıs haritası"></div></div>`;
const geri = () => btn('Geri', { sinif: 'cizgili', is: 'afgeri', ikon: null }).replace('>Geri', `>${ik('back')}Geri`);
const ikiDugme = (d, ters) => `<div class="dugmeler2 ${ters ? 'ters' : ''}">${geri()}${d}</div>`;
function afCiz() {
  const k = $('[data-af]', pen); if (!k) return; const n = af.adim, b = (t, a) => `<h3 class="b" tabindex="-1">${t}</h3><p class="a">${a}</p>`; let ic = '';
  if (n === 1) ic = b('Konum ve Apartman', 'Airfiber hizmetinin verileceği bölgeyi ve binayı seçin.') + `<form class="form" novalidate data-form="af1">${alan({ ad: 'Bölge', et: 'Bölge', tur: 'sec', yer: 'Seçiniz', ikon: 'pin', secenek: V.il, deger: af.bolge })}${alan({ ad: 'apartman', et: 'Apartman / Bina', yer: 'En az 3 harf yazın (örn. Levent)', ikon: 'building', deger: af.apt?.ad, ipucu: 'Apartman, bölge genelinde aranır; listeden seçim yapmanız gerekir.', bos: V.hata.apt })}<p class="veya">VEYA</p><button type="button" class="metin-btn" data-is="haritaac">${ik('pin')}Yaklaşık Konumu Haritada Göster</button><div class="har-u alan" data-haruyari><span class="hata" role="alert">${V.hata.harita}</span></div>${gonder('Airfiber Sorgula', 'search', 'tam')}</form>`;
  if (n === 2) ic = `<div class="sonuc kutulu k ${af.apt.var ? '' : 'sari'}">${onayIsareti(af.apt.var ? 'wifi' : 'timer', !af.apt.var)}<h3 tabindex="-1">Belirttiğiniz apartmanda Airfiber ${af.apt.var ? 'mevcuttur.' : 'çok yakında hizmetinizde.'}</h3></div>` + ikiDugme(btn('Yeni Abonelik Başvurusu Yapın', { is: 'afileri' }), 1);
  if (n === 3) { const k3 = af.kisi || {}; ic = b('İletişim Bilgileri', 'Sizi arayabileceğimiz ad soyad ve cep telefonu numarası.') + `<form class="form" novalidate data-form="af3"><div class="iki">${alan({ ad: 'Ad Soyad', et: 'Ad Soyad', tur: 'ad', ikon: 'user', deger: k3['Ad Soyad'] })}${alan({ ad: 'Tel', et: 'Tel', tur: 'tel', yer: '5XX XXX XX XX', ikon: 'phone', ipucu: V.telx, deger: k3.Tel })}${alan({ ad: 'E-posta', et: 'E-posta', tur: 'mail', ikon: 'mail', deger: k3['E-posta'] })}${alan({ ad: 'Daire No', et: 'Daire No', tur: 'daire', ikon: 'layers', ipucu: 'Başvurduğunuz dairenin numarası.', deger: k3['Daire No'] })}</div>${ikiDugme(gonder('Devam'))}</form>`; }
  if (n === 4) ic = b('Başvuru Bilgileri', 'Bilgilerinizi kontrol edip başvurunuzu gönderin.') + `<form novalidate data-form="af4"><ul class="ozet">${[['Bölge', af.bolge, 'pin'], ['Apartman / Bina', af.apt.ad, 'building'], ['Daire No', af.kisi['Daire No'], 'layers'], ['Ad Soyad', af.kisi['Ad Soyad'], 'user'], ['Tel', telBicim(af.kisi.Tel), 'phone'], ['E-posta', af.kisi['E-posta'], 'mail']].map(([e, v, i]) => `<li>${ik(i)}<span>${e}</span><b>${esc(v)}</b></li>`).join('')}</ul>${guvenlik()}${ikiDugme(gonder('Başvuruyu Gönder', 'send'))}</form>`;
  if (n === 5) ic = ilet('Airfiber Başvurusu', { Bölge: af.bolge, 'Apartman / Bina': af.apt.ad, ...af.kisi });
  k.innerHTML = afSol() + `<div class="sag-a">${adimlar(n)}<div data-afic>${ic}</div></div>`;
  if (af.cizildi) $('h3[tabindex]', k)?.focus({ preventScroll: true }); af.cizildi = 1; if (pen) pen.scrollTop = 0;
}
/* apartman arama: 3 harften sonra */
let araSaat;
function oneriKapat() { $('.oneri')?.remove(); }
document.addEventListener('input', e => {
  const k = e.target.closest('[data-alan=apartman]'); if (!k) return; af.apt = null; clearTimeout(araSaat); oneriKapat(); const v = kucult(e.target.value.trim()); if (v.length < 3) return;
  const o = document.createElement('div'); o.className = 'oneri'; o.setAttribute('role', 'listbox'); o.setAttribute('aria-label', 'Apartmanlar'); o.innerHTML = `<div class="durum" role="status">${ik('timer')}Aranıyor…</div>`; $('.kutu', k).append(o); $('.kutu', k).style.position = 'relative';
  araSaat = setTimeout(() => { const l = APT.filter(a => kucult(a.ad).includes(v)); o.innerHTML = l.length ? l.map((a, i) => `<div role="option" aria-selected="false" class="${i ? '' : 'odak'}" data-apt="${APT.indexOf(a)}">${ik('building')}${a.ad}</div>`).join('') : `<div class="durum" role="status">${ik('search')}Sonuç bulunamadı.</div>`; }, 450);
});
function aptSec(a) { af.apt = a; const k = $('[data-alan=apartman]', pen); if (k) { $('input', k).value = a.ad; hataYaz(k, ''); } oneriKapat(); }
document.addEventListener('mousedown', e => { if (e.target.closest('.oneri')) e.preventDefault(); });
document.addEventListener('click', e => { const o = e.target.closest('[data-apt]'); if (o && !o.closest('.hs')) aptSec(APT[+o.dataset.apt]); else if (!e.target.closest('[data-alan=apartman]')) oneriKapat(); });
document.addEventListener('keydown', e => {
  const o = $('.oneri'); if (!o || !e.target.closest?.('[data-alan=apartman]')) return; const l = $$('[role=option]', o), i = l.findIndex(x => x.classList.contains('odak'));
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); oneriKapat(); } if (!l.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); l[i].classList.remove('odak'); l[(i + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length].classList.add('odak'); }
  if (e.key === 'Enter') { e.preventDefault(); aptSec(APT[+l[i].dataset.apt]); }
}, true);
/* haritadan seçim: geniş ekranda solda, telefonda adımın yerinde açılır */
const HIP = 'Haritada bir noktaya dokunun; yakındaki apartmanlar işaretlenir.';
function haritaAc() {
  const u = $('[data-haruyari]', pen); af.bolge = degeri($('[data-alan="Bölge"]', pen)); u.classList.toggle('hatali', !af.bolge); if (!af.bolge) return;
  const hs = `<div class="hs"><button type="button" class="zemin" aria-label="Harita: ${esc(af.bolge)}">${resim('harita-yakin', { hizli: 1 })}</button><div class="bilgi" role="status">${af.bolge}</div><button type="button" class="hk" data-is="haritakapat" aria-label="Haritayı kapat">${ik('close')}</button><div data-igne></div></div>`;
  if (getComputedStyle($('.af .sol', pen)).display === 'none') { $('[data-afic]', pen).innerHTML = `<p class="a" style="margin:0 0 12px">${HIP}</p>${hs}`; pen.scrollTop = 0; } else $('.af .sol', pen).innerHTML = hs + `<p style="font-size:12px;margin-top:10px">${HIP}</p>`;
}
function haritaKapat() { if ($('[data-afic] .hs', pen)) afCiz(); else $('.af .sol', pen).outerHTML = afSol(); }
let harSaat;
document.addEventListener('click', e => {
  const z = e.target.closest('.hs .zemin'); if (z) {
    const h = z.parentElement, r = h.getBoundingClientRect(), x = Math.min(r.width - 82, Math.max(82, e.detail ? e.clientX - r.left : r.width / 2)), y = Math.min(r.height - 260, Math.max(132, e.detail ? e.clientY - r.top : 150));
    const g = $('[data-igne]', h), b = $('.bilgi', h); g.innerHTML = `<div class="daire" style="left:${x}px;top:${y}px"></div>`; b.textContent = 'Yakındaki apartmanlar aranıyor…'; clearTimeout(harSaat);
    harSaat = setTimeout(() => { b.textContent = '3 apartman bulundu · yarıçap 100 m'; g.insertAdjacentHTML('beforeend', APT.map((a, i) => `<button type="button" class="igne ${a.var ? '' : 'gri'}" data-igneno="${i}" aria-label="${a.ad}" aria-pressed="false" style="left:${x + a.x}px;top:${y + a.y}px;animation-delay:${i * .08}s">${IGNE}</button>`).join('')); igneSec(g, 0); }, 600);
  }
  const i = e.target.closest('[data-igneno]'); if (i) igneSec(i.parentElement, +i.dataset.igneno);
});
function igneSec(g, n) {
  const a = APT[n]; $$('.igne', g).forEach((x, i) => x.setAttribute('aria-pressed', i === n)); $('.a-kart', g)?.remove();
  g.insertAdjacentHTML('beforeend', `<div class="a-kart"><h4>Apartman Bilgileri</h4><p>Konum ve Bağlantı Detayları</p><ul><li>${ik('building')}Apartman Adı<b>${a.ad}</b></li><li>${ik('activity')}Mesafe<b>${a.uz} m</b></li><li>${ik('wifi')}Airfiber Durumu<span><b class="durum-r ${a.var ? '' : 'yok-r'}">${a.var ? 'Mevcut' : 'Mevcut Değil'}</b></span></li></ul>${btn('Bu apartmanla devam et', { sinif: 'tam', is: 'haritasec', ek: `data-no="${n}"` })}</div>`);
}

/* ---------- canlı sohbet ---------- */
const SOHBET_BAS = `<header>${ikk('headset')}<div><b>Broadmax</b><small>Genellikle birkaç dakika içinde yanıt verir</small></div><button type="button" data-is="sohbet" aria-label="Sohbeti kapat">${ik('close')}</button></header>`;
let mesajlar = null;
function sohbetAc() {
  const v = $('#sohbet'); const dg = $('#yuzen [data-is=sohbet]');
  if (v) { v.remove(); document.documentElement.classList.remove('kilit'); } else {
    const s = document.createElement('section'); s.id = 'sohbet'; s.setAttribute('aria-label', 'Canlı sohbet'); document.body.append(s); if (innerWidth < 640) document.documentElement.classList.add('kilit');
    if (mesajlar) sohbetCiz(); else { s.innerHTML = SOHBET_BAS + `<div class="orta">${fibo('destek', '', true)}</div><div class="alt-k"><b>Çevrimiçiyiz</b><p>Genellikle birkaç dakika içinde yanıt verir</p>${btn('Konuşmayı Başlat', { sinif: 'tam', is: 'sohbetbasla' })}</div>`; $('.btn', s).focus({ preventScroll: true }); }
  }
  if (dg) { dg.innerHTML = v ? BALON : ik('close'); dg.setAttribute('aria-expanded', !v); dg.setAttribute('aria-label', v ? 'Canlı sohbeti aç' : 'Canlı sohbeti kapat'); }
}
const BALON = '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M21 11.500a8.400 8.400 0 0 1-8.500 8.300 8.700 8.700 0 0 1-3.800-.9L3 21l2-5.400a8.200 8.200 0 0 1-1-4.100 8.400 8.400 0 0 1 8.500-8.300 8.400 8.400 0 0 1 8.500 8.300z"/></svg>';
function sohbetCiz() {
  const s = $('#sohbet'); if (!s) return;
  s.innerHTML = SOHBET_BAS + `<div class="orta" role="log">${mesajlar.map(m => `<div class="balon ${m[0]}">${esc(m[1])}</div>`).join('')}</div><form data-form="sohbet" novalidate><label class="gizli" for="sm">Mesajınız</label><div class="kutu"><input id="sm" autocomplete="off" enterkeyhint="send" placeholder="Mesajınız" maxlength="500"></div><button aria-label="Gönder">${ik('send')}</button></form>`;
  const o = $('.orta', s); o.scrollTop = o.scrollHeight; $('#sm').focus({ preventScroll: true });
}
function sohbetYaz(t) { mesajlar.push(['ben', t]); if (mesajlar.filter(m => m[0] === 'ben').length === 1) mesajlar.push(['not-b', 'Şu anda canlı desteğe bağlanılamıyor. Bize 392 444 01 02 numarasından ulaşabilirsiniz.']); sohbetCiz(); }
