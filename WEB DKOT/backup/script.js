// script.js - interaksi sederhana
document.addEventListener('DOMContentLoaded', function() {
  // tampilkan tahun berjalan di footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // tombol pesan
  const orderBtn = document.getElementById('orderBtn');
  orderBtn && orderBtn.addEventListener('click', function() {
    // contoh interaksi ringan: buka jendela pesan (bisa diubah sesuai integrasi order)
    const phone = prompt('Masukkan nomor WhatsApp Anda (contoh: 62812xxxx):');
    if (!phone) {
      alert('Pesanan dibatalkan. Kalau mau coba lagi, klik Pesan Sekarang 😊');
      return;
    }
    const message = encodeURIComponent('Halo DKOT Coffee, saya ingin memesan. Nama: \nAlamat: \nPesanan: ');
    const waUrl = `https://wa.me/${phone}?text=${message}`;
    // buka WhatsApp di tab baru
    window.open(waUrl, '_blank');
  });
});
