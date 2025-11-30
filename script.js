// 1. Animasi Mengetik (Typing Animation) pada Isi Pesan
// Definisi isi pesan yang panjang dengan baris baru (\n)
const fullMessage = 
    "Hai Putri,\n\n" +
    "Aku enggak mau basa-basi. Aku kangen banget! Dan aku ada urgent business di Cirebon yang harus kita selesaikan berdua: 'Operasi Keliling CRB Sampai Kenyang!'\n\n" +
    "Aku sudah tandai tempat-tempat yang harus kita kunjungi: mulai dari tempat BL yang sering aku mainin bersama teman-teman, sampai ngopi ala skena di cafe pinggir jalan dekat hero lama sambil gosip. Pokoknya, begitu kamu sampai, aku akan ajak kamu jalan!\n\n" +
    "Kabari kapan pastinya. Aku tunggu kabar baik darimu, dan cepat pulang ya. Miss you a lot!\n\n" +
    "— Esaa Tampan";

let i = 0;
const speed = 30; // Kecepatan mengetik (30ms per karakter)

function typeWriter() {
    const targetElement = document.getElementById("teks-pesan-ketik");
    const cursor = document.querySelector(".cursor-pesan");
    
    if (i < fullMessage.length) {
        // Tampilkan karakter berikutnya
        targetElement.textContent += fullMessage.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    } else {
        // Sembunyikan cursor setelah selesai mengetik
        cursor.style.display = 'none'; 
    }
}

// 2. Hitungan Mundur (Countdown) & Tahun Otomatis
function initCountdownAndFooter() {
    // Atur tanggal pertemuan berikutnya (Ganti dengan tanggal yang diinginkan!)
    const tanggalBertemu = new Date("December 25, 2025 00:00:00").getTime();

    const x = setInterval(function() {
        const sekarang = new Date().getTime();
        const jarak = tanggalBertemu - sekarang;
        
        // Perhitungan waktu
        const hari = Math.floor(jarak / (1000 * 60 * 60 * 24));
        const jam = Math.floor((jarak % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const menit = Math.floor((jarak % (1000 * 60 * 60)) / (1000 * 60));
        const detik = Math.floor((jarak % (1000 * 60)) / 1000);
        
        // Tampilkan hasilnya
        document.getElementById("countdown-text").innerHTML = 
            hari + " Hari " + jam + " Jam " + menit + " Menit " + detik + " Detik Lagi!";
        
        // Jika hitungan mundur selesai
        if (jarak < 0) {
            clearInterval(x);
            document.getElementById("countdown-text").innerHTML = "🎉 SAATNYA BERTEMU! 🎉";
        }
    }, 1000);

    // 3. Tahun Otomatis di Footer
    document.getElementById("tahun-saat-ini").innerHTML = new Date().getFullYear();
}


// Panggil semua fungsi saat halaman dimuat
window.onload = function() {
    typeWriter(); // Mulai mengetik pesan
    initCountdownAndFooter(); // Mulai countdown dan tahun otomatis
};

// --- FUNGSI KHUSUS UNTUK HALAMAN LOGIN (login.html) ---
function loginCheck() {
    // Fungsi ini dijalankan saat tombol di login.html diklik
    const inputName = document.getElementById("usernameInput").value.trim();
    const errorElement = document.getElementById("errorMessage");    
    // UBAH KONDISI: Periksa apakah inputName TIDAK KOSONG.
    if (inputName !== "") {
        // Jika input tidak kosong, alihkan ke halaman pesan utama
        errorElement.style.display = 'none'; // Sembunyikan pesan error jika sebelumnya muncul
        window.location.href = "index.html"; 
    } else {
        // Jika input kosong, tampilkan pesan error
        errorElement.textContent = 'Harap masukkan nama Anda untuk masuk.'; // Ubah pesan error
        errorElement.style.display = 'block';
        document.getElementById("usernameInput").value = ''; // Kosongkan input
    }
}

// Catatan: Fungsi loginCheck() harus tersedia secara global 
// agar tombol di login.html bisa memanggilnya.