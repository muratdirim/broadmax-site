/* Sayfalar. Her biri HTML döndürür; sekme ve kayan görsel davranışları alttadır. */
const KURUMSAL = [['Kullanıcı desteği', 'user'], ['7/24 müşteri temsilcisi', 'phone'], ['Geniş bant', 'wifi'], ['Yüksek hız', 'bolt'], ['Gün içinde arızaya müdahale', 'activity'], ['Güvenlik', 'shield'], ['Ücretsiz teknik destek', 'layers']];
const NEDEN_IK = ['kurulum', 'musteri', 'kapsama', 'hiz', 'temiz'];
const secili = {};   // hangi sayfada hangi sekme açık

const giris = (a, b, f, { alt = '', zemin = '#fff', sinif = '', ucan } = {}) => `<section class="giris ${alt ? 'alt' : ''} ${sinif}">${kanat()}${kavis(zemin)}<div class="ic"><h1 tabindex="-1">${a} <b>${b}</b></h1>${cizgi()}${alt ? `<p class="not">${alt}</p>` : ''}${fibo(f, ucan ? 'ucan' : 'golgeli', true)}</div></section>`;

/* ---- ana sayfa ---- */
const slaytBas = i => `${V.slayt[i].bas[0]} <b>${V.slayt[i].bas[1]}</b>`;
const hero = () => `<section class="hero" aria-label="Tanıtım"><div class="sahne">${V.slayt.map((s, i) => `${resim(s.img, { boy: BOY.hero, sinif: i ? '' : 'ilk ac', hizli: !i, sonra: i, ek: `style="--mx:${[75.5, 78.5, 86][i]}%"` })}`).join('')}<div class="isik"></div></div>${kavis()}${resim('hero-magusa-on', { boy: BOY.hero, sinif: 'tas ac', hizli: 1, ek: 'style="--mx:75.5%"' })}<div class="ic"><h1 tabindex="-1">${slaytBas(0)}</h1>${cizgi()}<p class="soz" aria-live="polite">${V.slayt[0].metin}</p>${btn('Hemen Başvur', { is: 'hemen' })}
  <div class="kontrol"><div class="nokta">${V.slayt.map((_, i) => `<button type="button" data-slayt="${i}" aria-label="${i + 1}. görsel" aria-current="${!i}"></button>`).join('')}</div><button type="button" class="ok" data-slayt="geri" aria-label="Önceki görsel">${ik('back')}</button><button type="button" class="ok" data-slayt="ileri" aria-label="Sonraki görsel">${ik('arrow')}</button></div></div></section>`;
const anaKart = s => V.ana[s].map(p => kart(p, p.sure.replace('Aylık', 'Ay'))).join('');
const hesabim = () => `<section class="hesap">${kanat('yesil')}<div class="ic"><div><h2>Broadmax Hesabım <span>ile daha fazlasını yapın</span></h2>${cizgi()}<div class="satir"><img class="qr" src="img/qr.webp" alt="online.broadmax.net QR kodu" width="196" height="196" loading="lazy">${btn('online.broadmax.net', { git: 'online', sinif: 'siyah' })}</div></div>${resim('hesabim', { boy: '(max-width:1023px) 320px, 465px', sinif: 'tel', alt: 'Broadmax Hesabım uygulaması', ek: 'width="930" height="1120"' })}</div></section>`;
function ana() {
  const s = secili.ana ||= 'Wireless', f = V.fmx;
  return hero() + `<section class="neden"><div class="ic"><h2 class="bas">Neden <b>Broadmax?</b></h2><ul>${V.neden.map(([b, m], i) => `<li><span class="r"><img src="img/i-${NEDEN_IK[i]}.webp" alt=""></span><h3>${b}</h3><p>${m}</p></li>`).join('')}</ul></div></section>
  <section class="one">${kanat()}${kavis('#EEF6E4')}<div class="ic"><h2>Öne Çıkan Paketler</h2>${cizgi()}<p class="soz">Kesintisiz, kotasız WDSL, Plus, Gamer, ADSL, VDSL ve Apartman interneti paketleri</p>${fibo('router')}${sekmeler(Object.keys(V.ana), s, { id: 'ana', koyu: 1, cok: 1 })}
    <div class="kartlar ${V.ana[s].length === 2 ? 'ikili' : ''}" data-kartlar="ana">${anaKart(s)}</div><div class="tum">${btn('Tümünü Görüntüle', { sinif: 'beyaz', git: tumYol(s), ek: 'data-tum' })}</div></div></section>
  <section class="fmx-s"><div class="ic"><div class="fmx-b"><div class="kes">${kanat()}</div><img class="logo-f" src="img/fibermax-beyaz.svg" alt="Fibermax" width="300" height="83"><div class="sag"><p class="yer">${ik('pin')}Fibermax ile İskele’de</p><h2>Fiber Çağı Başlıyor!</h2><ul class="hucre">${f.hiz.map((h, i) => `<li><div><b>${h}</b>Mbps</div><div><strong>${f.fiyat['12 Ay'][i]}</strong>TL/ay</div></li>`).join('')}</ul><p class="kucuk">12 aylık paketin aylık fiyatlarıdır.</p><div class="son">${btn('Hemen Başvur', { git: 'fibermax' })}<p>${f.not_.split('. ').slice(1).join('. ')}</p></div></div>${fibo('kablo')}</div></div></section>
  ${hesabim()}
  <section class="abone"><div class="ic"><div class="abone-b"><div class="kes">${kanat()}</div>${fibo('hediye', 'hediye')}<div class="ice"><h2>Şimdi Abone Ol</h2><div data-abone><p>E-posta ve telefon numaranızla kayıt olarak güncel kampanyalarımızdan haberdar olabilirsiniz.</p><form class="satir" novalidate data-form="abone">${alan({ ad: 'E-posta', tur: 'mail', yer: 'eposta@email.com', ikon: 'mail' })}${alan({ ad: 'Telefon', tur: 'tel', yer: '+90 5** *** ****', ikon: 'phone' })}<button class="btn siyah">Kaydol${ik('arrow')}</button></form></div><div class="ilet"><a href="${TELH}">${ik('phone')}${TEL}</a><a href="mailto:${POSTA}">${ik('mail')}${POSTA}</a></div></div></div></div></section>`;
}
const tumYol = s => s === 'Wireless' ? 'wdsl' : s.toLowerCase();

/* ---- paketler ---- */
const kartlar = (ps, s, id, ek = '') => `<div class="kartlar ${ek}" data-kartlar="${id}">${ps.map(p => kart(p, s)).join('')}</div>`;
function paket(key) {
  const p = V.paket[key], s = secili[key] ||= p.sek[0], iki = p.p[s].length === 2, sek = sekmeler(p.sek, s, { id: key, cok: p.sek.length > 5 });
  const bas = giris(p.ad, 'Paketleri', p.fibo.slice(5), { alt: p.giris, zemin: iki ? '#EEF6E4' : '#fff', ucan: key === 'airfiber' || key === 'wdsl' });
  if (iki) return bas + `<section class="bolum gl yanli"><div class="ic"><div class="yan"><div class="yazi"><h2>${p.baslik}</h2><p>${p.alt}</p>${sek}</div>${kartlar(p.p[s], s, key)}</div>${notu()}</div></section>`;
  return bas + `<section class="bolum acik">${kanat('yesil')}<div class="ic"><div class="ust-b"><h2 class="bas">${p.baslik}</h2><p>${p.alt}</p>${sek}</div>${kartlar(p.p[s], s, key)}${notu()}</div></section>`;
}
function gamer() {
  const p = V.paket.gamer, a = secili.gamer ||= 'Aylık', b = secili.gamer2 ||= 'Aylık';
  return giris(p.ad, 'Paketleri', 'gamer', { zemin: '#0D120B' }) + `<section class="bolum koyu yanli">${kanat()}<div class="ic"><div class="yan"><div class="yazi"><h2>${p.baslik}</h2><p>${p.alt}</p>${sekmeler(p.sek, a, { id: 'gamer', koyu: 1 })}</div>${kartlar(p.p[a].slice(0, 2), a, 'gamer')}</div></div></section>
  <section class="bolum gl yanli"><div class="ic"><div class="yan"><div class="yazi"><h2>${p.baslik2}</h2><p>${p.alt2}</p>${sekmeler(p.sek, b, { id: 'gamer2' })}</div>${kartlar(p.p[b].slice(2), b, 'gamer2')}</div>${notu()}</div></section>`;
}
const fmxKartlar = s => V.fmx.hiz.map((h, i) => fmxKart(h, V.fmx.fiyat[s][i], s)).join('');
function fibermax() {
  const s = secili.fibermax ||= '1 Ay';
  return `<section class="giris fmx">${kanat()}${kavis()}<div class="ic"><div class="ust-s"><img src="img/fibermax-beyaz.svg" alt="Fibermax" width="270" height="75"><span class="bolge">${ik('pin')}Fibermax ile İskele’de</span></div><h1 tabindex="-1">Fiber Çağı <b>Başlıyor!</b></h1>${cizgi()}${fibo('kablo', 'golgeli', true)}</div></section>
  <section class="bolum acik"><div class="ic"><div class="ust-b"><h2 class="bas">Fibermax <b>Paketleri</b></h2><p>Daha Hızlı, Daha Güçlü Fiber İnternet!</p>${sekmeler(Object.keys(V.fmx.fiyat), s, { id: 'fibermax' })}</div><div class="kartlar" data-kartlar="fibermax">${fmxKartlar(s)}</div>
  <ul class="fmx-oz">${V.fmx.oz.map(([i, t]) => `<li>${ikk(i)}${t}</li>`).join('')}</ul>${notu(V.fmx.not_)}<div class="sorgu"><div class="kes">${kanat()}</div><div><h2>Fiber Hız Sorgulama</h2><p>${V.fiberKisa}</p></div>${btn('Sorgula', { sinif: 'siyah', ikon: 'search', is: 'fiber' })}</div></div></section>`;
}

/* ---- diğer sayfalar ---- */
const KADI = () => alan({ ad: 'Ad Soyad', tur: 'ad', ikon: 'user' }), KTEL = () => alan({ ad: 'Telefon', tur: 'tel', yer: '5** *** ****', ikon: 'phone' }), KMAIL = () => alan({ ad: 'E-posta', tur: 'mail', ikon: 'mail' }), KSEHIR = () => alan({ ad: 'Şehir', tur: 'sec', ikon: 'pin', secenek: V.il });
function kurumsal() {
  const k = V.kurumsal;
  return giris('Kurumsal', 'Müşterilere Özel', 'kurumsal', { alt: k.giris, sinif: 'kr' }) + `<section class="bolum beyaz"><p class="ic mobil-giris">${k.giris}</p><div class="ic kur">${resim('kurumsal', { boy: '(max-width:1023px) 92vw, 620px', alt: 'Ofiste çalışan ekip', ek: 'width="815" height="730"' })}<div><p class="ustbas">ŞİRKETİNİZE ÖZEL</p><h2>İNTERNET ÇÖZÜMLERİ</h2>${cizgi()}<p class="alt-y">${k.alt}</p><ul class="hizmet">${KURUMSAL.map(([t, i]) => `<li>${ikk(i)}${t}</li>`).join('')}</ul></div></div></section>
  <section class="bolum acik">${kanat('yesil')}<div class="ic dedike"><div><h2 class="bas">DEDİKE <b>BAĞLANTI</b></h2>${cizgi()}<p class="alt-y">${k.dedike}</p><ul class="madde">${k.madde.map(m => `<li>${ik('check')}<span>${m}</span></li>`).join('')}</ul></div>${resim('dedicated', { boy: '(max-width:1023px) 92vw, 620px', alt: 'Dizüstü bilgisayarda çalışan kişi', ek: 'width="814" height="730"' })}</div></section>
  <section class="bolum gl"><div class="ic"><div class="kur-f"><div class="kes">${kanat()}</div><div class="ice"><h2>Kurumsal Ailemizin Bir Parçası Olun</h2><form class="form" novalidate data-form="kurumsal"><div class="uc">${KADI()}${KTEL()}${KMAIL()}${KSEHIR()}${alan({ ad: 'Kurumsal Hizmet', tur: 'sec', ikon: 'layers', secenek: ['Business', 'Dedike Bağlantı', 'Fiber'] })}${guvenlik()}</div><button class="btn siyah">Başvur${ik('arrow')}</button></form></div></div></div></section>`;
}
const sss = () => giris('Sıkça', 'Sorulan Sorular', 'soru') + `<section class="bolum acik"><div class="ic"><div class="sss">${V.sss.map(([s, c], i) => `<div class="soru ${i ? '' : 'ac'}"><h2><button type="button" data-soru aria-expanded="${!i}" aria-controls="c${i}"><i>${String(i + 1).padStart(2, '0')}</i><span>${esc(s)}</span><span class="ak"></span></button></h2><div class="cevap" id="c${i}"><div><p>${esc(c)}</p></div></div></div>`).join('')}</div></div></section>` + hesabim();
const kampanyalar = () => giris('KAMPANYA ve', 'FIRSATLARIMIZ', 'kampanya', { sinif: 'kr' }) + `<section class="kampanya"><div class="ic"><div class="afis"><div class="kes">${kanat()}</div><h2><span class="et"><span>12 AY ALANA</span>${ik('wifi')}</span><span class="buyuk">+2 AY</span><span class="hed-y">HEDİYE</span></h2>${cizgi()}${fibo('hediye', 'hediye')}</div></div></section>`;
function iletisim() {
  const Z = V.hata.zorunlu, k = (i, b, ic) => `<li>${ikk(i)}<div><h2>${b}</h2>${ic}</div></li>`;
  return giris('Bize', 'Ulaşın', 'destek') + `<section class="bolum acik"><div class="ic"><div class="ilt"><ul class="ilt-k">${k('phone', 'Destek', `<a href="${TELH}">${TEL}</a><a href="mailto:${POSTA}">${POSTA}</a>`)}${k('pin', 'Mağusa Merkez', 'İsmet İnönü Bulvarı No 79/B, Broadmax Apt, Dumlupınar, 99450, KIBRIS')}${k('pin', 'Girne', 'Karaoğlanoğlu Cd. Dima Discount Karaoğlanoğlu / Girne 99300 Kıbrıs')}</ul>
  <div class="mesaj" data-mesaj><h2>BİZE MESAJ GÖNDERİN</h2>${cizgi()}<form class="form" novalidate data-form="mesaj"><div class="iki">${alan({ ad: 'Ad Soyad', tur: 'ad', ikon: 'user', bos: Z })}${alan({ ad: 'E-posta', tur: 'mail', ikon: 'mail', bos: Z })}${alan({ ad: 'Konu', ikon: 'layers', bos: Z })}${alan({ ad: 'Telefon', tur: 'tel', yer: '5** *** ****', ikon: 'phone', bos: Z })}</div>${alan({ ad: 'Mesajınız', tur: 'uzun', bos: Z })}<div class="son">${guvenlik()}<button class="btn">Gönder${ik('arrow')}</button></div></form></div></div>
  <div class="harita"><div class="tas">${resim('harita', { alt: 'Kuzey Kıbrıs haritasında Broadmax hizmet noktaları', ek: 'width="1424" height="630"' })}<button type="button" class="pim" data-is="ofis" aria-label="Mağusa Merkez Ofis bilgisini göster"></button></div></div></div></section>`;
}
const OFIS = () => `<div class="ofis"><h3>MAĞUSA MERKEZ OFİS</h3>İsmet İnönü Bulvarı, Dumlupınar Broadmax Apartmanı No 81/B, Gazimağusa<a href="${TELH}">Tel: 444 01 02</a><button type="button" data-is="ofiskapat" aria-label="Kapat">${ik('close')}</button></div>`;
const yok = () => `<section class="yok">${kanat()}<div class="ic"><div><p class="sayi" aria-hidden="true">404</p><h1 tabindex="-1">Aradığınız sayfa bulunamadı</h1>${cizgi()}${btn('Ana sayfaya git', { git: 'bireysel' })}</div>${fibo('kopuk')}</div></section>`;

/* ---- online işlemler ---- */
const GRUP = { WDSL: 'wdsl', ADSL: 'adsl', VDSL: 'vdsl', 'WDSL Plus': 'plus', 'Net Gamer': 'gamer', Airfiber: 'airfiber' };
const online = ic => `<section class="online">${kanat()}<div class="ic"><div class="sol"><div class="ust-c"><a class="geri-d" href="#bireysel" aria-label="Sayfaya geri dön">${ik('back')}</a><a class="logo" href="#bireysel" aria-label="Broadmax ana sayfa"><img src="img/broadmax-beyaz.svg" alt="Broadmax" width="190" height="47"></a></div><div class="govde"><p class="ustbas">ONLİNE İŞLEMLER</p><h1 tabindex="-1"><span>Broadmax Hesabım</span> <span>ile daha fazlasını</span> <span>yapın</span></h1>${cizgi()}<p class="adres">online.broadmax.net</p></div><a class="geri-d" href="#bireysel">${ik('back')}Sayfaya geri dön</a></div>
  <div class="sag-s"><div class="o-kart" data-fibokart>${oturan()}${ic}</div><p class="destek-s">${ik('phone')}7/24 Müşteri Destek <a href="${TELH}">392 444 01 02</a></p></div></div></section>`;
const karsilama = () => online(`<h2>Hoş Geldiniz!</h2>${cizgi()}<div class="dikey">${btn('YENİ ABONELİK', { git: 'abonelik', sinif: 'tam' })}${btn('ABONE GİRİŞİ', { git: 'giris', sinif: 'tam soluk', ikon: 'user' })}</div>`);
const girisYap = () => online(`<h2>Giriş Yapınız</h2><p class="alt-y">Devam etmek için abone bilgilerinizi kullanın.</p><form class="form" novalidate data-form="giris">${alan({ ad: 'Kimlik No', et: 'Kimlik No', tur: 'kimlik', yer: 'Kimlik Numarası', ikon: 'user' })}${alan({ ad: 'Şifre', et: 'Şifre', tur: 'sifre', yer: 'Şifreniz', ikon: 'shield' })}${guvenlik()}<a class="metin-btn" href="#sifre">Şifremi Unuttum</a><button class="btn tam">Giriş${ik('arrow')}</button></form>`);
const sifre = () => online(`<a class="metin-btn" href="#giris">${ik('back')}Giriş sayfasına dön</a><h2>Şifremi Unuttum</h2><p class="alt-y">${V.sifre}</p><a class="numara" href="${TELH}">${ikk('phone')}<span><b>392 444 01 02</b><span>7/24 Müşteri Destek</span></span></a>`);
const abonelik = () => online(`<h2 class="k">ŞİMDİ HIZLI İNTERNET İSTER MİSİNİZ?</h2><p class="alt-y y">Hemen Başvurun</p><form class="form" novalidate data-form="abonelik">${KADI()}${alan({ ad: 'Telefon', tur: 'tel', yer: '5XX XXX XXXX', ikon: 'phone' })}${KMAIL()}${KSEHIR()}${alan({ ad: 'Paket Tipi', tur: 'sec', ikon: 'wifi', secenek: Object.keys(GRUP) })}${alan({ ad: 'Paketinizi Seçiniz', tur: 'sec', ikon: 'layers' }).replace('data-alan', 'data-onemli="Önce paket tipini seçin." data-alan')}<button class="btn tam">Başvur${ik('arrow')}</button></form>`);
document.addEventListener('secildi', e => {
  if (e.target.dataset.alan !== 'Paket Tipi' || !e.target.closest('[data-form=abonelik]')) return;
  const k = $('[data-alan="Paketinizi Seçiniz"]'), p = V.paket[GRUP[e.detail]]; k.dataset.secenek = JSON.stringify(p.p[p.sek[0]].map(x => x.ad)); degerKoy(k, '');
});

/* adres -> [başlık, sayfa, üst menü var mı] */
const SAYFA = {
  bireysel: ['Broadmax İnternet', ana], kurumsal: ['Kurumsal', kurumsal], gamer: ['Gamer İnternet Paketleri', gamer], fibermax: ['Fibermax Paketleri', fibermax],
  ...Object.fromEntries(Object.keys(V.paket).filter(k => k !== 'gamer').map(k => [k, [V.paket[k].ad + ' Paketleri', () => paket(k)]])),
  sss: ['Sıkça Sorulan Sorular', sss], kampanyalar: ['Kampanyalar', kampanyalar], iletisim: ['İletişim', iletisim],
  online: ['Online İşlemler', karsilama, 1], giris: ['Abone Girişi', girisYap, 1], sifre: ['Şifremi Unuttum', sifre, 1], abonelik: ['Yeni Abonelik', abonelik, 1]
};

/* ---- sekmeler ---- */
function sekmeSec(d) {
  const g = d.parentElement, id = g.dataset.sekme, ad = d.textContent; if (d.getAttribute('aria-selected') === 'true') return;
  $$('button', g).forEach(b => { b.setAttribute('aria-selected', b === d); b.tabIndex = b === d ? 0 : -1; }); secili[id] = ad;
  const k = $(`[data-kartlar=${id}]`), y = k.offsetHeight;
  if (id === 'ana') { k.innerHTML = anaKart(ad); k.classList.toggle('ikili', V.ana[ad].length === 2); $('[data-tum]').href = '#' + tumYol(ad); }
  else if (id === 'fibermax') k.innerHTML = fmxKartlar(ad);
  else { const p = V.paket[id === 'gamer2' ? 'gamer' : id].p[ad]; k.innerHTML = (id === 'gamer' ? p.slice(0, 2) : id === 'gamer2' ? p.slice(2) : p).map(x => kart(x, ad)).join(''); }
  if (innerWidth > 1023) { k.style.minHeight = y + 'px'; setTimeout(() => k.style.minHeight = '', 450); }
  k.classList.remove('yeni'); void k.offsetWidth; k.classList.add('yeni');
}
document.addEventListener('click', e => {
  const s = e.target.closest('.sekme button'); if (s) sekmeSec(s);
  const q = e.target.closest('[data-soru]'); if (q) { const k = q.closest('.soru'), a = k.classList.toggle('ac'); q.setAttribute('aria-expanded', a); }
  const n = e.target.closest('[data-slayt]'); if (n) { const v = n.dataset.slayt; slaytGit(v === 'geri' ? slayt - 1 : v === 'ileri' ? slayt + 1 : +v); slaytDur(); }
});
document.addEventListener('keydown', e => {
  const b = e.target.closest?.('.sekme button'), y = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!b || !y) return;
  const l = $$('button', b.parentElement), n = l[(l.indexOf(b) + y + l.length) % l.length]; n.focus(); sekmeSec(n);
});

/* ---- kayan görsel: kendiliğinden bir tur döner, dokununca durur ---- */
let slayt = 0, slaytSaat, tur = 0;
function slaytGit(i) {
  const h = $('.hero'); if (!h) return slaytDur(); const n = V.slayt.length; i = (i + n) % n; if (i === slayt) return; slayt = i;
  indir($('.sahne', h)); $$('.sahne img', h).forEach((g, j) => { g.classList.toggle('ac', j === i); }); $('.tas', h).classList.toggle('ac', !i); $$('.nokta button', h).forEach((b, j) => b.setAttribute('aria-current', j === i)); $('h1', h).innerHTML = slaytBas(i); $('.soz', h).textContent = V.slayt[i].metin;
  const s = $('.sahne', h); s.classList.remove('gec'); void s.offsetWidth; s.classList.add('gec');
}
function slaytDur() { clearInterval(slaytSaat); slaytSaat = 0; }
function slaytBasla() {
  slayt = 0; tur = 0; slaytDur(); const h = $('.hero'); if (!h) return;
  setTimeout(() => indir($('.sahne', h)), 4000);
  if (!azHareket.matches) slaytSaat = setInterval(() => { if (document.hidden || $('dialog[open]') || scrollY > 500) return; slaytGit(slayt + 1); if (++tur >= V.slayt.length) slaytDur(); }, 6500);
  let x0, y0; h.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  h.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) { slaytGit(slayt + (dx < 0 ? 1 : -1)); slaytDur(); } }, { passive: true });
}
