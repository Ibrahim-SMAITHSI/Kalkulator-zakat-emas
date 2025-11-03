//STRING (menggabungkan variable string/number)

// string biasanya diawali dgn tanda kutip (` `   " "  $) 

let nama_depan= "Muhammad";
let nama_belakang= "Faqih";
let Ummmur= 20;
let nama_lengkap= nama_depan + " " + nama_belakang  //cara pertama

console.log("Cara 1:", nama_lengkap);

nama_lengkap= `${nama_depan}  ${nama_belakang}` //cara kedua

console.log("Cara 2:", nama_lengkap)

nama_lengkap = `${nama_depan} ${nama_belakang} Umur ${Ummmur}`
console.log("Cara 3:", nama_lengkap, typeof nama_lengkap);

console.log(Ummmur);

console.log("------Ternary------")

let usia= 11;

//cara penulisan logika ? "benar" : "salah";  //cara 1

let isBalita = usia <= 5 ? "Balita" : "Remaja"; // jdi usia balita dari 5 itu termasuk Balita atau remaja?
//  jawabanya= remaja, karena usia 5 itu balita sedangkan let usia= 11 jdi intinya 5 dari 11 itu termasuk ap, beda klo let usia= 5 maka nanti jadi Balita bkn remaja.

let isDewasa = usia >= 18 ? "Dewasa" : "Anak-anak";

console.log("isBalita: ", isBalita);
console.log("isDewasa: ", isDewasa);

let Kondisi = undefined; //undefined/null/0/false
let hasil = Kondisi && "Ada";

console.log(hasil)


let quote= `Dia berkata "Saya mau ke pasar". 'begitu'`;
quote= "Ok kalau 'begitu'"+ 'supaya' + 'bisa jadi';
console.log(quote);

let rego = 2000;
let diskone= 20/100;

console.log(`Anda mendapatkan diskon sebesar:, ${rego * diskone}`)
console.log(`Anda mendapatkan diskon sebesar:, ${rego >=3000 ? rego * diskone: 0}`);

let narasi= 'saya \n suka makan "Roti"';
console.log(narasi);
narasi = "Saya \n 'suka' makan roti";
console.log(narasi);
narasi = `Saya 'suka' makan "Roti"`;
console.log(narasi);

let tulisan= "Saya adalah santri \"HSI\"";
tulisan = "Saya \\adalah";

console.log(tulisan);

//menghitung jumlah karakter
tulisan= "Saya";
console.log("Jumlah karakter", tulisan.length);

//merubah huruf besar/kecil toUpperCase/toLowerCase

tulisan= "Budi";
console.log("upper case", tulisan.toUpperCase());
console.log("lower case", tulisan.toLowerCase());

//apakah A itu sama dengan a
//tidak bisa dibandingkan antara number dan 

let sekolah= "SMA IT HSI";

console.log("Startwith", sekolah.startsWith("SMA"));
console.log("Startwith", sekolah.startsWith("IT", 4));

let phoneNumber = "6282290011049"
phoneNumber = "628158228222"

console.log("Cek nomor", phoneNumber.startsWith("62"));
console.log("Kartu apa", phoneNumber.startsWith("822, 2") ? "Simpati" : "Gak tau");
console.log("Jumlah karakter", phoneNumber.length);

let nipHSI = "ARN182-10140";
console.log(`Siapa dia ${nipHSI}`, nipHSI.startsWith("ARN") ? "Ikhwan" : "Akhwat");

nipHSI = "ART221-10000";
console.log(`Siapa dia ${nipHSI}`, nipHSI.startsWith("ARN") ? "Ikhwan" : "Akhwat");

//endsWith
console.log("endsWith NIP", nipHSI.endsWith("0"));

console.log("Slice", nipHSI.slice(0,3));
//cek awalan nomor handphone 62822
let karakter_awal = phoneNumber.slice(0,);
console.log("Karakter", karakter_awal);
console.log("Cek nomor", karakter_awal === "62");

let awal_nip = nipHSI.slice(0,2);
console.log("Awal NIP", awal_nip);

let teksPanjang = "ini adalah contoh teks yang panjang";
console.log(teksPanjang.slice(0,10));
console.log(teksPanjang.slice(11));
console.log(teksPanjang.slice(-7));

//Split
let daftarBuah = "apel,jeruk,mangga,pisang";
let arrayBuah = daftarBuah.split(",");
console.log(
    daftarBuah,
    arrayBuah,
    daftarBuah.length,
    arrayBuah.length);
console.log("--------------------------------------");

let katadasar = "SEPATU";
console.log(katadasar.indexOf("A"));
console.log(katadasar[3]); //sama dengan charAt
// console.log(katadasar.charAt(3));
console.log("index daftarBuah", daftarBuah[3]);
console.log("index arrayBuah", arrayBuah[3]);


