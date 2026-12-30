'use strict'

// Add approved relative asset paths only. The first factory photo leads the gallery.
const uretimBilgileri = {
  photos: [], // { src, alt, caption }
  certificates: [] // { name, logo, detail, pdf }
}

function bizMarkup() {
  return `<article class="mk-story" aria-labelledby="mk-title">
    <div class="mk-cover">
      ${pic('sahne',1,'Chocolate Cookie protein kornet','fetchpriority="high"')}
      <div class="wrap">
        <h1 id="mk-title">Prottie: <em>Biz Kimiz?</em></h1>
        <p>Prottie, tatlıdan vazgeçmek istemeyen ama hedefinden de vazgeçmeyenler için bir protein atıştırmalığı markası.</p>
      </div>
    </div>
    <div class="wrap mk-body">
      <div class="mk-split mk-intro">
        <p>Spor yapan, beslenmesine dikkat eden herkes aynı ikilemi yaşar. Canın tatlı çeker, ama elindeki seçenekler ya kuru ve tatsız bir protein bar olur ya da diyetini bozacak bir tatlı. Prottie bu ikisinin arasını kapatmak için var: tadıyla gerçekten tatlı yerine geçen, içeriğiyle de seni hedefinden uzaklaştırmayan bir ürün.</p>
        <p class="mk-motto">Mottomuz <em lang="en">"cheat but not cheating".</em> Tatlı krizine teslim olabilirsin, hedefini bırakmadan.</p>
      </div>
      <div class="mk-split mk-profile">
        <div class="mk-pair">
          ${pic('life',1,'Maçtan sonra kornet molası','loading="lazy"')}
          ${pic('macro',1,'Kakaolu kurabiye parçaları ve krema','loading="lazy"')}
        </div>
        <div>
          <h2>Kim için?</h2>
          <p>Sporcular, spor salonunun müdavimleri ve sağlıklı atıştırmayı sevenler için. Yani akşam tatlı canı çeken ama ertesi sabah antrenmanını da kaçırmayan herkes için.</p>
          <h2>Ne yapıyoruz?</h2>
          <p>İlk ürünümüz Prottie protein kornet: çıtır kornet, içinde protein kreması, ilave şeker yok. Üç lezzetle geliyoruz: Chocolate Cookie, Yer Fıstığı &amp; Karamel ve Antep Fıstıklı. Protein tablet ve yeni lezzetler de yolda.</p>
          ${frame('#magaza/kornet','Kornetleri keşfet')}
        </div>
      </div>
      <section class="mk-split mk-values">
        <h2>Neyi temsil ediyoruz?</h2>
        <div>
          <p><strong>Önce tat.</strong> Prottie'yi bir zorunluluk olarak değil, tatlı niyetine yersin.</p>
          <p><strong>Suçluluk yok.</strong> Yüksek protein var, ilave şeker yok. Hedefinle tatlın aynı tarafta.</p>
          <p><strong>Sade ve net.</strong> Ambalajda ne yazıyorsa içinde o var, abartı yok.</p>
        </div>
      </section>
      <p class="mk-signature">prottie: <em>protein, tatlı niyetine.</em></p>
    </div>
  </article>`
}

function sertifikaMarkup() {
  const marks = uretimBilgileri.certificates.filter(item => item.logo)
  return `<section class="mk-promo" aria-labelledby="mk-promo-title">
    <div class="mk-cover">
      ${pic('sahne',2,'','loading="lazy"')}
      <div class="wrap">
        <p class="mk-caption">Sertifikalı üretim</p>
        <h2 id="mk-promo-title">Avrupa standartlarında üretim</h2>
        ${frame('#uretim','Üretimi incele')}
      </div>
    </div>
    ${marks.length ? `<div class="wrap mk-marks">${marks.map(c => `<img src="${c.logo}" alt="${c.name}" loading="lazy">`).join('')}</div>` : ''}
  </section>`
}

function uretimMarkup() {
  const { photos, certificates } = uretimBilgileri
  return `<article class="mk-works wrap" aria-labelledby="mk-title">
    ${crumbs([['Üretim']])}
    <div class="mk-split mk-lead">
      <div>
        <p class="mk-caption">Sertifikalı üretim</p>
        <h1 id="mk-title">Avrupa standartlarında <em>üretim</em></h1>
        ${frame('#magaza','Ürünleri keşfet')}
      </div>
      <div class="mk-pair">${[0,1,2].map(n => pic('macro',n,titles[n])).join('')}</div>
    </div>
    <section class="mk-records">
      <h2>Üretim tesisi</h2>
      ${photos.length ? `<div class="mk-gallery">${photos.map(p => `<figure>
        <img src="${p.src}" alt="${p.alt}" loading="lazy">
        ${p.caption ? `<figcaption>${p.caption}</figcaption>` : ''}
      </figure>`).join('')}</div>` : '<p>Fabrikamızın fotoğraflarını yakında burada paylaşacağız.</p>'}
    </section>
    <section class="mk-records">
      <h2>Sertifikalar</h2>
      ${certificates.length ? `<div class="mk-certificates">${certificates.map(c => `<div>
        ${c.logo ? `<img src="${c.logo}" alt="" loading="lazy">` : ''}
        <div><h3>${c.name}</h3>${c.detail ? `<p>${c.detail}</p>` : ''}</div>
        ${c.pdf ? `<a class="textlink" href="${c.pdf}" aria-label="${c.name} belgesini aç (PDF)" target="_blank" rel="noopener">Belgeyi aç (PDF) ${icon('out')}</a>` : ''}
      </div>`).join('')}</div>` : '<p>Sertifikalarımızı yakında buradan inceleyebileceksin.</p>'}
    </section>
  </article>`
}
