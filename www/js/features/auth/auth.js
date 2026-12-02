// Fitur: masuk, daftar, keluar
let mode = "masuk",
  err = "";
function authHTML() {
  return (
    `<div class=auth-wrap><div class=auth><div class=auth-head><span class=brand>Risol Yummy</span><p class=mu>Risol buatan rumah. Pesan lewat HP, pantau lewat web.</p></div><div class=tabs><button data-a=tab data-m=masuk class="${mode === "masuk" ? "on" : ""}">Masuk</button><button data-a=tab data-m=daftar class="${mode === "daftar" ? "on" : ""}">Daftar</button></div>${err ? `<div class=err role=alert>${esc(err)}</div>` : ""}` +
    (mode === "masuk"
      ? `<form data-f=login><label>Username</label><input name=username required autocapitalize=none><label>Password</label><input type=password name=password required><button class=btn style="margin-top:16px">Masuk</button></form><div class=card style="margin-top:16px"><b>Admin awal</b><br><code>admin</code> / <code>admin123</code><br>Ganti password awal sebelum web digunakan secara publik.</div>`
      : `<form data-f=register><label>Nama lengkap</label><input name=name required><label>Nomor WhatsApp</label><input name=wa inputmode=tel required placeholder="08xxxxxxxxxx"><label>Username</label><input name=username required minlength=3 autocapitalize=none><label>Password</label><input type=password name=password required minlength=8><button class=btn style="margin-top:16px">Daftar sekarang</button></form>`) +
    `</div></div>`
  );
}
acts.tab = function (d) {
  mode = d.m;
  err = "";
  render();
};
acts.logout = async function () {
  await apiRequest("logout", {});
  await refreshData();
  view = "";
  mode = "masuk";
  location.hash = "";
  render();
};
forms.login = async function (f) {
  await apiRequest("login", {
    username: f.username.trim().toLowerCase(),
    password: f.password,
  });
  await refreshData();
  err = "";
  view = "";
  location.hash = "";
  render();
};
forms.register = async function (f) {
  await apiRequest("register", {
    username: f.username.trim().toLowerCase(),
    password: f.password,
    name: f.name.trim(),
    wa: f.wa.trim(),
  });
  await refreshData();
  err = "";
  view = "";
  location.hash = "";
  render();
};
