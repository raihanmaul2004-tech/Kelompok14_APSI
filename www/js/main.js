// Titik mulai (dimuat paling akhir)
refreshData()
  .then(render)
  .catch((error) => {
    $("#app").innerHTML =
      `<main><div class=card role=alert><b>Database tidak dapat diakses.</b><p>${esc(error.message)}</p><p>Pastikan aplikasi dijalankan pada hosting yang mendukung PHP dan terhubung ke database MySQL.</p></div></main>`;
  });
