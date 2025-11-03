// -----FUNCTION-----

console.log("-----FUNCTION-----");

let namaDepan = "Budi";
let namaBelakang = "Santoso";

let namaLengkap = `${namaDepan} ${namaBelakang}`;


function fullName(namaDepan, namaBelakang){
    return `${namaDepan} ${namaBelakang}`;
}

console.log(fullName("Budi", "Santoso"));
console.log(fullName("Andi", "Budiarto"));
console.log(fullName("Ajiz", "Abdurrahman"));

// -----CHALANGE-----

// Function untuk membuat penjumlahan a+b
function penjumlahan(a, b){
    return a + b;
}

// Menghitung nilai segitiga 1/2 x panjang x tinggi

function luasSegitiga(panjang, tinggi, satuan = "cm"){
    return `${1/2 * panjang * tinggi}  ${satuan}`;
}

console.log("Penjumlahan", penjumlahan(100, 30));   
console.log("Luas Segitiga", luasSegitiga(200, 50, "inch"));
console.log("Luas Segitiga", luasSegitiga(90, 50));

// Format nomor handphone
// Contoh inputnya adalah "62 812 000", "62-813-111", "62815828282"
// Ekspektasinya, valuenya adalah nomor saja tanpa spasi, tanda baca.

function formatPhoneNumber(phoneNumber){
    return phoneNumber
    .replaceAll(" ", "") // Untuk menghapus spasi
    .replaceAll("_", "") // Untuk menghapus underscore
    .replaceAll(".", "") // Untuk menghapus titik
    ;
}

console.log("",formatPhoneNumber("62 812 000")); 
console.log("",formatPhoneNumber("62-812-000")); 
console.log("",formatPhoneNumber("62 812000"));
console.log("",formatPhoneNumber("62 812    000   ."));
// Output yang diinginkan adalah seperti ini 62812000


// -----TUGAS-----
// 1. Function: countWords
// Deskripsi: Buat function yang menerima string kalimat, lalu mengembalikan jumlah kata pada string tersebut.
// 2. formatNamaSantri
// Deskripsi: Buat function yang mengubah seluruh huruf dari input nama santri menjadi huruf kapital.
// console.log(formatNamaSantri("ammar zain")); // Output: "AMMAR ZAIN" 
// console.log(formatNamaSantri("fatimah")); // Output: "FATIMAH" 

function countWords(kalimat){
    return kalimat.length;
}
console.log("Tugas 1:",countWords("Saya belajar JavaScript"));

function formatNamaSantri(namaSantri){
    return namaSantri.toUpperCase();
}
console.log("Tugas 2:",formatNamaSantri("ammar zain")); // "AMMAR ZAIN"
console.log("Tugas 2:",formatNamaSantri("fatimah")); // "FATIMAH"



