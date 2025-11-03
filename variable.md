# Variable dalam JS

## ATURAN PENULISAN VERIABLE

1. Hanya boleh berisi huruf dan angka
2. Tidak boleh menggunakan tanda baca kecuali _ (underscore) dan $ (dolar sign)
3. Case sensitif (peka dengan huruf besar dan kecil contoh A tidak sama dengan a)
4. Bisa dengan pola
   -camelCase
   -pascalCase
   -snake_case / SNAKE_CASE
5. Diawali dengan let/const/var + spasi + nama_veriable + tanda sama dengan + Value
   const nama ="Budi"

Contoh salah
x. andi&budi =
x. andi budi =

>= artinya dari

//STRING (menggabungkan variable string/number)

<!-- string biasanya diawali dgn tanda kutip (` `   " "  $) -->

let nama_depan= "Muhammad";
let nama_belakang= "Faqih";
let nama_lengkap= nama_depan + " " + nama_belakang  //cara pertama

console.log(nama_lengkap);

let nama_lengkap= `${nama_depan}  ${nama_belakang}` //cara kedua

console.log("Cara 2:", nama_lengkap)

\n : utk membuat baris baru
length : buat menghitung setiap karakter baik itu spasi atau jumlah atau teks
huruf mulai hitungan dari nol (0)

array = salah 1 objek
appenCild = menambahkan ke bwh

for (awal; syarat; perubahan) {
   // kode yang diulang
}
<!-- jdi let = 0; itu seperti kata diatas : "awal" dan begitulah seterusnya -->
for (let i = 0; i < 5; i++) {  
  console.log("Hello!");
}
<!-- contoh penjelasanya (FOR) -->
➡️ let i = 0 → nilai awal (mulai dari 0)
➡️ i < 5 → syarat (loop berhenti kalau i sudah ≥ 5)
➡️ i++ → tiap putaran, i bertambah 1

🔸 Kesimpulan singkat
Jenis Loop	    Kapan Digunakan	                                              Kelebihan
for	          butuh kontrol penuh (misal: lompat, berhenti di tengah)	       fleksibel
for...of	       hanya ingin ambil isi array	                                  ringkas & mudah dibaca
forEach()	    ingin gaya modern dan callback	                               praktis & sering dipakai di JS modern


// Buat hapus data ketika halaman web di refresh atau di muat ulang
window.addEventListener("beforeunload", function () {
    localStorage.removeItem("zakatHistory");
});

simpanHisory(zakat); 

 " + zakat.toLocaleString() + " gram (" +
        "Rp " + rupiah.toLocaleString() + ")";