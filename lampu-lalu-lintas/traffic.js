//Pilih Elemen
const lampuMerah = document.getElementById("lampu-merah");
const lampuKuning = document.getElementById("lampu-kuning");
const lampuHijau = document.getElementById("lampu-hijau");
const tombolMulai = document.getElementById("mulai");
const tombolBerhenti = document.getElementById("berhenti");
const btnMerah = document.getElementById("btn-merah");
const btnKuning = document.getElementById("btn-kuning");
const btnHijau = document.getElementById("btn-hijau");
const textStatus = document.getElementById("status");

// ms = milisecond / s = second / mnt = menit / hour = jam
let intervalOtomatis;  // jarak waktu perpindahan lampu
let indexLampu = 0;
const urutan = ["merah", "kuning", "hijau"];

//Fungsi mode otomatis
function jalanOtoatis() {
    const warna = urutan[indexLampu]
    nyalakanLampu(warna);
    indexLampu++;
    if (indexLampu >= urutan.length) {
        indexLampu = 0;
    }
}

// Event tombol mulai
tombolMulai.addEventListener("click", function() {
    clearInterval(intervalOtomatis); // Bersihkan interval sebelumnya
    indexLampu = 0; // Mulai dari awal
    // Jalankan fungsi jalanOtoatis setiap 2 detik (2000 ms)
    jalanOtoatis(); // Panggil segera untuk menghindari delay awal

    // jalankan fungsi jalanOtomatis setiap 2 detik
    intervalOtomatis = setInterval(jalanOtoatis, 2000);
});

// Event tombol berhenti
tombolBerhenti.addEventListener("click", function() {
    matikanSemua();
    textStatus.textContent = "Status: Mati";
});

//Fungsi matikan semua lampu
function matikanSemua() {
    lampuMerah.classList.remove("nyala");
    lampuKuning.classList.remove("nyala");
    lampuHijau.classList.remove("nyala");
}

//Fungsi nyalakan lampu sesuai warna
function nyalakanLampu(warna) {
    matikanSemua();

    //Switch/pilih ketika (warna)....
    switch (warna) {
        //jika warna adalah merah
        case "merah":
        //Maka.... lakukan hal berikut ini
        lampuMerah.classList.add("nyala");
        textStatus.textContent = "Status Merah: BERHENTI";
        //Selesai
        break;

        case "kuning":
            lampuKuning.classList.add("nyala");
            textStatus.textContent = "Status Kuning: HATI-HATI";
            break;

        case "hijau":
            lampuHijau.classList.add("nyala");
            textStatus.textContent = "Status Hijau: JALAN";
            break;
    }
}

// Event tombol manual
btnMerah.addEventListener("click", function() {
    nyalakanLampu("merah");
});
btnKuning.addEventListener("click", function() {
    nyalakanLampu("kuning");
});
btnHijau.addEventListener("click", function() {
    nyalakanLampu("hijau");
});


