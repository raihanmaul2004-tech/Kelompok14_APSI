// Dipakai bersama: buat pesanan dan render kartu pesanan.
async function newOrder(o) {
  await apiRequest("order-create", {
    product_id: o.productId,
    quantity: o.qty,
    pickup_date: o.date,
    name: o.name,
    wa: o.wa,
  });
  await refreshData();
}
const dpb = (o) =>
  o.dpPaid
    ? `<span class="badge ok">DP lunas</span>`
    : `<span class="badge bd">Belum DP</span>`;
const prb = (o) =>
  `<span class="badge ${o.prod === "Siap" ? "ok" : o.prod === "Diproses" ? "wn" : ""}">${o.prod}</span>`;
function waLink(o) {
  return (
    "https://wa.me/" +
    db.wa +
    "?text=" +
    encodeURIComponent(
      `Halo Risol Yummy, saya ${o.name}. Pesanan #${o.id}: ${o.product} x ${o.qty}. Saya sudah transfer DP ${rp(o.dp)}.`,
    )
  );
}
function stepper(o) {
  const a = o.dpPaid,
    b = o.prod === "Diproses" || o.prod === "Siap",
    c = o.prod === "Siap";
  return `<div class=st><i class="${a ? "d" : ""}">Bayar DP</i><i class="${b ? "d" : ""}">Dimasak</i><i class="${c ? "d" : ""}">Siap diambil</i></div>`;
}
function ocard(o, adm) {
  return `<div class=card><div class=rowb><b>#${o.id} ${esc(o.name)}</b>${dpb(o)}</div><p class=mu>${esc(o.product)} × ${o.qty}<br>Ambil tanggal ${o.date}${adm ? `<br>WhatsApp ${esc(o.wa)}` : ""}<br>Total ${rp(o.total)}, DP ${rp(o.dp)}</p>${stepper(o)}${!o.dpPaid ? (adm ? `<button class="btn gd" data-a=dp data-id=${o.id}>Tandai DP lunas</button>` : `<a class="btn gd" target=_blank rel=noopener href="${waLink(o)}">Konfirmasi DP lewat WhatsApp</a>`) : ""}</div>`;
}
