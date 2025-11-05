  const container = document.getElementById("bahanAjarContainer");
  const tambahBtn = document.getElementById("tambahBtn");

  // Fungsi render kartu bahan ajar
  function renderCards() {
    container.innerHTML = "";
    dataBahanAjar.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${item.cover || 'img/default.jpg'}" alt="${item.namaBarang}">
        <section>
          <h2>${item.namaBarang}</h2>
          <p><strong>Kode:</strong> ${item.kodeBarang}</p>
          <p><strong>Edisi:</strong> ${item.edisi}</p>
          <p><strong>Lokasi:</strong> ${item.kodeLokasi}</p>
          <p><strong>Stok:</strong> ${item.stok}</p>
          <div class="info">
            <div class="tag"><i class="fa-solid fa-book"></i> ${item.jenisBarang}</div>
            <button>Beli</button>
          </div>
        </section>
      `;
      container.appendChild(card);
    });
  }

  // Render awal
  renderCards();

// Efek klik tombol beli
container.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    e.target.textContent = e.target.textContent === "Beli" ? "Dibeli ✅" : "Beli";
    e.target.classList.toggle("following");
  }
});

// Efek khusus tombol tambah data
tambahBtn.addEventListener("click", (e) => {
  e.target.textContent = e.target.textContent === "Tambah Data" ? "Ditambahkan ✅" : "Tambah Data";
  e.target.classList.toggle("added");

  // Tambahkan logika tambah data di sini
  const kodeLokasi = document.getElementById("kodeLokasi").value;
  const kodeBarang = document.getElementById("kodeBarang").value;
  const namaBarang = document.getElementById("namaBarang").value;
  const jenisBarang = document.getElementById("jenisBarang").value;
  const edisi = document.getElementById("edisi").value;
  const stok = document.getElementById("stok").value;
  const cover = document.getElementById("cover").value;

  if (!kodeBarang || !namaBarang) {
    alert("Kode Barang dan Nama Barang wajib diisi!");

  // ⬇️ reset tampilan tombol ke awal
    e.target.textContent = "Tambah Data";
    e.target.classList.remove("added");
    return;

  }


  dataBahanAjar.push({
    kodeLokasi,
    kodeBarang,
    namaBarang,
    jenisBarang,
    edisi,
    stok,
    cover
  });

  renderCards();
});