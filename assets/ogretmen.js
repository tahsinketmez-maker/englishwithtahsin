/* =========================================================
   ÖĞRETMEN KÖŞESİ İÇERİĞİ — güncellemeler sadece bu bölümde yapılır
   Sayfalar: /ogretmen/ (genel) ve /ogretmen/9-sinif/ … /ogretmen/12-sinif/
   ========================================================= */

// Sınıf seviyeleri. Yeni seviye eklenirse /ogretmen/<no>-sinif/index.html sayfası da kopyalanmalı.
const OGRETMEN_SINIFLAR = [9, 10, 11, 12];

// Evrak türleri (sayfadaki bölümler, bu sırayla görünür)
const OGRETMEN_KATEGORILER = [
  { id: "yillik-plan",     ad: "Yıllık plan",                 aciklama: "Güncel MEB İngilizce öğretim programına göre haftalık dağılım." },
  { id: "unite-plan",      ad: "Ünitelendirilmiş plan",       aciklama: "Ünite, kazanım, süre ve ölçme yöntemleriyle ayrıntılı plan." },
  { id: "zumre",           ad: "Zümre tutanakları",           aciklama: "Dönem başı ve dönem sonu zümre öğretmenler kurulu tutanakları." },
  { id: "yazili",          ad: "Yazılı sınav örnekleri",      aciklama: "Cevap anahtarlı, kazanımlara uygun yazılı örnekleri." },
  { id: "dinleme-konusma", ad: "Dinleme ve konuşma sınavları", aciklama: "Ses dosyalı dinleme sınavları ve konuşma sınavı değerlendirme ölçekleri." },
  { id: "calisma",         ad: "Çalışma kağıtları",           aciklama: "Ünitelere göre sınıfta kullanılabilecek alıştırmalar." }
];

// Evraklar. Her evrak için:
//   sinif: 9-12, kategori: yukarıdaki id'lerden biri, baslik, aciklama, donem ("1. dönem", "2. dönem" ya da "Tüm yıl")
//   tur: "PDF" / "Word" / "ZIP"
//   ÜCRETSİZ evrak: dosya = "evraklar/ogretmen/9-sinif/yillik-plan.docx" gibi siteye yüklenen dosya ya da Google Drive linki
//   ÜCRETLİ paket:  fiyat = "149 TL", satinAl = Shopier/Gumroad linki (dosya boş kalır)
//   eklenme: "2027-01-15" (yeni eklenenler en üstte çıkar)
const OGRETMEN_EVRAKLAR = [
  // { sinif: 9, kategori: "yillik-plan", baslik: "9. Sınıf İngilizce Yıllık Plan", aciklama: "2026-2027, haftalık dağılım",
  //   donem: "Tüm yıl", tur: "Word", dosya: "evraklar/ogretmen/9-sinif/yillik-plan.docx", fiyat: "", satinAl: "", eklenme: "2027-01-15" },
];
/* ========================================================= */

(function () {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const root = document.body.dataset.root || "/";
  const say = n => OGRETMEN_EVRAKLAR.filter(e => e.sinif === n).length;
  const sayYazi = n => { const k = say(n); return k ? `${k} evrak` : "Hazırlanıyor"; };

  function evrakEl(e) {
    const ucretli = !!e.satinAl;
    const link = ucretli
      ? `<a class="btn btn-brass" href="${esc(e.satinAl)}" target="_blank" rel="noopener">Satın al</a>`
      : (e.dosya ? `<a class="btn btn-brass" href="${/^https?:/.test(e.dosya) ? esc(e.dosya) : root + esc(e.dosya)}" target="_blank" rel="noopener" download>İndir</a>`
                 : `<span class="btn btn-line" aria-disabled="true">Yakında</span>`);
    return `<div class="doc">
      <div class="info"><b>${esc(e.baslik)}<span class="tag ${ucretli ? "paid" : "free"}">${ucretli ? "Ücretli" : "Ücretsiz"}</span></b>
        <span>${esc(e.aciklama || "")}${e.donem ? " · " + esc(e.donem) : ""}${e.tur ? " · " + esc(e.tur) : ""}</span></div>
      ${ucretli && e.fiyat ? `<span class="price">${esc(e.fiyat)}</span>` : ""}${link}
    </div>`;
  }

  /* Ana sayfa ve genel öğretmen sayfası: sınıf kartları */
  document.querySelectorAll("[data-grades]").forEach(el => {
    el.innerHTML = OGRETMEN_SINIFLAR.map(n => `
      <a href="${root}ogretmen/${n}-sinif/">
        <span class="g">${n}</span>
        <span class="gl">${n}. sınıf İngilizce</span>
        <span class="gc">${sayYazi(n)}</span>
      </a>`).join("");
  });

  /* Sınıf sayfası */
  const sinif = +document.body.dataset.sinif;
  if (sinif) {
    const tabs = document.getElementById("tTabs");
    if (tabs) tabs.innerHTML = OGRETMEN_SINIFLAR.map(n =>
      `<a class="chip${n === sinif ? " on" : ""}" href="${root}ogretmen/${n}-sinif/"${n === sinif ? ' aria-current="page"' : ""}>${n}. sınıf</a>`).join("");
    const cats = document.getElementById("tCats");
    if (cats) cats.innerHTML = OGRETMEN_KATEGORILER.map(k => {
      const list = OGRETMEN_EVRAKLAR.filter(e => e.sinif === sinif && e.kategori === k.id)
        .sort((a, b) => String(b.eklenme || "").localeCompare(String(a.eklenme || "")));
      return `<section class="cat" id="${k.id}">
        <div><h2>${esc(k.ad)}</h2><p class="cd">${esc(k.aciklama)}</p></div>
        <div class="list">${list.length ? list.map(evrakEl).join("") : `<div class="pending">Bu bölüm hazırlanıyor. Yeni evraklar eklendikçe burada görünecek.</div>`}</div>
      </section>`;
    }).join("");
  }

  /* Genel sayfa: son eklenenler */
  const son = document.getElementById("tSon");
  if (son) {
    const list = OGRETMEN_EVRAKLAR.slice().sort((a, b) => String(b.eklenme || "").localeCompare(String(a.eklenme || ""))).slice(0, 6);
    son.innerHTML = list.length ? list.map(evrakEl).join("") : `<div class="pending">İlk evraklar hazırlanıyor.</div>`;
  }
})();
