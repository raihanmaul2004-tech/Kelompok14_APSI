// Fitur pelanggan: lihat menu dan pesan
let ordering = null;
function productImage(p) {
  const label = `${p.name} ${p.cat}`.toLowerCase();
  if (label.includes("ragout")) return "img/risol-ragout.svg";
  if (label.includes("sayur")) return "img/risol-sayur.svg";
  if (label.includes("frozen")) return "img/risol-frozen.svg";
  return "img/risol-mayo.svg";
}
VIEWS.katalog = function () {
  return (
    `<section class=catalog-hero><span class=eyebrow>Risol Yummy · fresh every day</span><h2>Risol hangat, dibuat dengan bahan pilihan.</h2><p class=mu>Pilih rasa favoritmu, tentukan jadwal ambil, lalu kami siapkan pesananmu.</p></section><section class=order-guide aria-label="Panduan pemesanan"><h3>Cara pesan, gampang kok</h3><div class=guide-steps><div class=guide-step><span class=guide-number>01</span><div><b>Pilih menu</b><p>Pilih risol dan jumlah yang kamu mau.</p></div></div><div class=guide-step><span class=guide-number>02</span><div><b>Tentukan tanggal ambil</b><p>Pilih tanggal yang tersedia di formulir pesanan.</p></div></div><div class=guide-step><span class=guide-number>03</span><div><b>Bayar DP 20%</b><p>Konfirmasi lewat WhatsApp, lalu pantau status pesanan di sini.</p></div></div></div></section><section aria-labelledby=catalog-title><div class=rowb><div><span class=eyebrow>Pilihan hari ini</span><h2 id=catalog-title>Pilih menu favoritmu</h2></div></div><div class=product-grid>` +
    (db.products
      .map(
        (p) =>
          `<article class="card product-card"><div class=product-photo><img src="${productImage(p)}" alt="Gambar ${esc(p.name)}" loading=lazy><span class=badge>${esc(p.cat)}</span></div><div class=product-info><h3>${esc(p.name)}</h3><p class=mu>${esc(p.desc)}</p><div class=product-buy><b class=price>${rp(p.price)}</b><button class=btn data-a=order data-id=${p.id}>Pesan</button></div></div></article>`,
      )
      .join("") || empty("Menu belum tersedia.")) +
    `</div></section>` +
    modal()
  );
};
function modal() {
  const p = ordering && db.products.find((p) => p.id === ordering);
  if (!p) return "";
  return `<div class=ov><form class=md data-f=placeOrder><h3>${esc(p.name)}</h3><p class=mu>${rp(p.price)} per buah</p><label>Jumlah</label><input type=number name=qty min=1 value=10 required><label>Tanggal ambil</label><input type=date name=date min=${today()} required><p>Total <b id=tot>${rp(p.price * 10)}</b>, DP 20% dibayar setelah pesan.</p><div class=g2><button type=button class="btn sec" data-a=close>Batal</button><button class=btn>Kirim pesanan</button></div></form></div>`;
}
acts.order = function (d) {
  ordering = +d.id;
  render();
};
acts.close = function () {
  ordering = null;
  render();
};
forms.placeOrder = async function (f) {
  const p = db.products.find((p) => p.id === ordering),
    q = Math.max(1, +f.qty);
  await newOrder({
    productId: p.id,
    qty: q,
    date: f.date,
  });
  ordering = null;
  view = "status";
  location.hash = "#status";
  render();
  toast("Pesanan terkirim. Bayar DP agar masuk dapur.");
};
document.addEventListener("input", (e) => {
  if (e.target.name === "qty" && $("#tot")) {
    const p = db.products.find((p) => p.id === ordering);
    $("#tot").textContent = rp(p.price * Math.max(1, +e.target.value || 1));
  }
});
