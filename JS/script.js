// --- SAPAAN OTOMATIS DI HALAMAN HOME ---
window.addEventListener("DOMContentLoaded", function () {
  const userName = prompt("Masukkan nama Anda:");

  const welcomeText = document.getElementById("welcome-text");
  if (userName && userName.trim() !== "") {
    welcomeText.textContent = `Hi ${userName}, Welcome To Our Website!`;
  } else {
    welcomeText.textContent = `Hi, Welcome To Our Website!`;
  }
});

// --- VALIDASI DAN TAMPILAN DATA FORM "MESSAGE US" ---
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault(); 

  // Ambil nilai input
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("messageText").value.trim();

  // Validasi kolom wajib
  if (!name || !email || !phone || !message) {
    alert("Semua kolom harus diisi sebelum mengirim pesan!");
    return;
  }

  // Validasi email sederhana
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Format email tidak valid!");
    return;
  }

  // Validasi nomor telepon (hanya angka)
  if (isNaN(phone)) {
    alert("Nomor telepon hanya boleh berisi angka!");
    return;
  }

  // Tampilkan hasil input ke halaman
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = `
    <div class="mt-6 border-t pt-4">
      <h3 class="text-xl font-semibold mb-2">Data yang dikirim:</h3>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Nomor Telepon:</strong> ${phone}</p>
      <p><strong>Pesan:</strong> ${message}</p>
      <p class="text-sm text-gray-500 mt-2">
        Pesan dikirim pada: ${new Date().toLocaleString()}
      </p>
    </div>
  `;

  // Reset form
  document.getElementById("contactForm").reset();
});

// --- NAVBAR RESPONSIF UNTUK MOBILE ---
document.getElementById("menu-btn").addEventListener("click", function () {
  document.getElementById("nav-menu").classList.toggle("show");
});
