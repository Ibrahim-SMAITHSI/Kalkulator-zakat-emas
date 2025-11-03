//apa yang akan dibandingkan/hitung

let hargaBuku = 50000;
let jumlahBeli = 3;
let ongkir = 10000;

let hasiltotalBelanja = (hargaBuku * jumlahBeli) + ongkir;

console.log("Hasil Total Belanja", hasiltotalBelanja);

let angka = 10;
angka++;
console.log("Angka setelah increment",angka);

let sisa_kue = 7 % 3;
console.log("Sisa kue", sisa_kue);

//operator asignmen

let x = 10;
let y = 30;

//x = y : nilainya x sama dgn nilainya y
x = y;
//x += y : x = x + y, 10 = 10 + 30, jawabanya 40(X)
x += y;
//x = x - y, 10 = 10 - 30, jawabanya -20(X)
x -= y;

console.log("Nilai X: ",x,"Nilai Y: ",y);

//operator perbandingan => true/false

// == ===

let umur_budi = 20;
let umur_andi = 21;

console.log("Apakah umur budi sama dengan 20", umur_budi ===20);
console.log("Apakah Budi lebih tua dari Andi?", umur_budi > umur_andi);
console.log("Apakah Andi lebih tua dari Budi?", umur_andi > umur_budi);
console.log("Apakah Andi lebih muda dari Budi?", umur_andi < umur_budi);
console.log("Apakah umur Andi tidak sama dengan umur Budi?", umur_andi !== umur_budi);
console.log("Apakah umur Andi, lebih besar atau sama dengan 20", umur_andi >= 20);

let punya_sim = true;
let umur_cukup = 17;

let boleh_menyetir = punya_sim &&
(umur_andi >= umur_cukup);

console.log("Boleh nyetir?", boleh_menyetir);

//surat tilang diberikan kpd Andi ktk tdk boleh menyetir
let surat_tilang = !boleh_menyetir; // ! artinya true dan jika dihapus maka jawabannya akan false
// - * + = -, - * - = +
console.log("Surat tilang", surat_tilang);