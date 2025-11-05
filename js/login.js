document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (typeof dataPengguna === "undefined") {
      alert("Data pengguna belum dimuat. Pastikan file data.js terhubung!");
      return;
    }

    const pengguna = dataPengguna.find(
      (user) => user.email === email && user.password === password
    );

    //simpan data pengguna di local storage
    if (pengguna) {
      alert(`Login berhasil! Selamat datang, ${pengguna.nama} (${pengguna.role})`);
        localStorage.setItem("penggunaLogin", JSON.stringify(pengguna));
      window.location.href = "dashboard.html";
    } else {
      alert("Email atau password salah!");
    }
  });
});
