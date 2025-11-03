// TODO : isi variabel di bawah dengan fungsi getElementById sesuai id 
var inputGram = document.getElementById("emas-gram");
var tombol = document.getElementById("hitung");
var hasil = document.getElementById("hasil");
var historyList = document.getElementById("history");

// TODO : Isi dengan nilai harga emas/gram rumahan (misal: 1100000)
var hargaEmasRupiah = 1000000;

// Fungsi menampilkan history dari localStorage
function muatHistory() {
    // TODO : Ambil data dari localStorage key 'zakatHistory'
    var data = localStorage.getItem("zakatHistory");
    // Cek apakah ada data yang disimpan
    if (data !== null) // Jika ada data
    {
        var history = JSON.parse(data); // Ubah string data jadi array
        historyList.innerHTML = ""; // Kosongkan dulu elemen list sebelum menambahkan item baru

        // Loop untuk setiap item di history
        for (var i = 0; i < history.length; i++) {
            var li = document.createElement("li"); // Buat elemen li krn elemen historyList adalah <ul> 
            li.textContent = history[i]; // isi teks berupa (string) ke li
            historyList.appendChild(li); // Tambah li ke historyList
        }
    }
}

// TODO : Ambil daftar lama dari localStorage,
    // Tambah item baru, batasi max 10 data terakhir,
    // Simpan ulang , lalu tampilkan ulang riwayat!

// Fungsi menyimpan history ke localStorage
function simpanHistory(jumlahZakat) {
    // TODO : Ambil daftar lama dari localStorage,
    // Tambah item baru, batasi max 10 data terakhir,
    // Simpan ulang , lalu tampilkan ulang riwayat!

    // Ambil data dari localStorage
    var data = localStorage.getItem("zakatHistory");
    // Buat variabel history sebagai array
    var history;
    if (data) {
        history = JSON.parse(data); // jika ada data, parsing ke array
    } else {
        history = []; // jika tidak ada, buat array kosong
    }

    var entry;
    // Membuat string yang akan disimpan di history
    if (jumlahZakat === 0) {
        entry = "Belum wajib zakat"; // Jika jumlahZakat 0, maka entrynya (string) "Belum wajib zakat"
    } else {
        entry = // Entry berupa (string) hasil perhitungan zakat
        // Jika ada zakat, buat string hasil perhitungan
        "Zakat emas: " + // teks awal
        // Tambahkan jumlahZakat dengan format lokal
        jumlahZakat.toLocaleString() + // toLocalString agar angka jadi rapi kayak misalnya komanya dimana, titiknya dimana dll
        // Tambahkan teks " gram, Rp " dan hasil kali jumlahZakat dengan hargaEmasRupiah dengan format lokal
        " gram, Rp " +
        (jumlahZakat * hargaEmasRupiah).toLocaleString(); 
    }

    history.unshift(entry); // Unshift untuk menambah entry baru di awal array
    // Jika panjang history lebih dari 10, hapus item terakhir
    if (history.length > 10) {
        history.pop(); // Pop untuk menghapus item terakhir
    }
    localStorage.setItem("zakatHistory", JSON.stringify(history)); // Simpan ulang ke localStorage dalam bentuk string
    muatHistory(); // Untuk menampilkan ulang history
}

// Event logic tombol hitung
tombol.addEventListener("click", function () {
    // TODO : Ambil nilai input emas, parsing ke number, nisab = 85
    var input = inputGram.value.trim()
    var emas = parseFloat(input); // Parsing input ke number
    console.log("input gram", emas);

    var nisab = 85; // Batas minimal nisab
    console.log("Nisab", nisab);
    
    // TODO : Jika input tidak valid, tampilkan pesan eror dan return
    if (isNaN(emas) || emas < 0) // isNaN untuk cek apakah emas bukan angka seperti namanya : Is Not a Number
    // dan mksd dr emas < 0 : utk cek apakah nilai emas kurang dari 0 dan krn  emas itu gaboleh negatif maka eror
         {
        hasil.textContent = "Input tidak valid!";
        console.log("ERROR : Input tidak valid")
        return;
    }

    // TODO : jika emas < nisab, tampilkan "Belum wajib zakat" dan simpan ke riwayat
    if (emas < nisab) {
        hasil.textContent = "Belum wajib zakat";
        console.log("Status : Belum wajib Zakat!")
        simpanHistory(0);
    } else {
        // TODO : Hitung zakat = emas * 0.025, rupiah = zakat * hargaEmasRupiah
        var zakat = emas * 0.025;
        var rupiah = zakat * hargaEmasRupiah;
        console.log("Zakat gram", zakat);
        console.log("Zakat Rp", rupiah);

        // TODO : Tampilkan hasil perhitungan
        hasil.textContent =
        "Zakat yang harus dibayar: " + zakat.toLocaleString() + "gram (" + "Rp" + rupiah.toLocaleString() + ")";
        simpanHistory(zakat);
    }

    // TODO : Kosongkan inputGram setelah proses
    inputGram.value = "";
});

// Panggil fungsi menampilkan riwayat saat halaman dibuka
muatHistory();