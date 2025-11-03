// 1. Array kosong
let namaKosong = [];
console.log(namaKosong, typeof namaKosong);

let namaBuah = ["Apel", "Jeruk", "Mangga", "Pisang"];
console.log(namaBuah);

let nilai = [100, 89, 88, 1999, -1,0];
console.log(nilai);

let campuran = ["Budi", 100, null, 0, true, false, undefined];
console.log(campuran);

let matriks = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(matriks);

// Cara mengambil value pada array

let kataMutiara = "Tidur itu lebih baik daripada begadang";
console.log("Karakter ke 10:", kataMutiara[0]); //mengambil karakter pertama

console.log("Nama buah pertama:", namaBuah[0]); //mengambil karakter pertama

//Menghitung jumlah value dalam array
console.log("Jumlah:", namaBuah.length);

//value asignment di array
namaBuah[1] = "Buah naga"; //mengubah value array
console.log(namaBuah);

//menambah value array
let hari = ["Senin", "Selasa", "Rabu", "Kamis"];
console.log("Hari:", hari);
//Menambah hari index akhir
hari.push("Jumat", "Sabtu");
console.log(hari);
//Menambah hari index awal
hari.unshift("Ahad");
console.log(hari);
//Menghapus value dalam array

//Hapus dari index akhir
hari.pop();
console.log("Hapus dari index akhir", hari);

//Hapus dari index awal
hari.shift();
console.log("Hapus dari index awal", hari);

//Hapus dari tengah
hari.splice(2, 1); // mulai dari index ke-2 (Rabu), hapus 1 value (Rabu)
console.log("Splice", hari);

//Mengambil sebagian 
let hariBelajar = hari.slice(2, 4); // mulai dari index ke-1 sampai index ke-4 (tidak termasuk index ke-4)
console.log("Hari belajar:", hariBelajar);

// -----TUGAS-----

// 1. Daftar kegiatan harian (Array)
let kegiatan = ["Shalat shubuh", "Mengaji", "Sarapan", "Belajar", "Istirahat"];
// 2. Menambahkan kegiatan baru di akhir (malam hari) / shalat isya dan tidur
kegiatan.push("Shalat isya", "Tidur");
console.log(kegiatan);
// 3. Menambahkan kegiatan baru di awalc (sebelum shalat shubuh)
kegiatan.unshift("Tahaajud");
console.log(kegiatan);
// 4. Menghapus kegiatan terakhir (tidur)
kegiatan.pop();
console.log(kegiatan);
// 5. Karena kesiangan terlewat kegiatan sebelum shubuh (hapus)
kegiatan.shift();
console.log(kegiatan);
// 6. Mengganti kegiatan belajar menjadi olahraga
kegiatan[3] = "Olahraga";
console.log(kegiatan);
// 7. Menghapus 2 kegiatan di tengah (sarapan dan belajar / olahraga)
kegiatan.splice(2, 2);
console.log(kegiatan);
// 8. Total kegiatan
kegiatan.length;
console.log(kegiatan)

console.log("-----Array part 2!-----")

// Mengganti array menjadi string dengan join ()
const namabuah = "Apel, Mangga, Jeruk, Pisang";
const buahbuahan = namabuah.split (" , ");
console.log("Nama buah" ,namabuah);

console.log("Buah Array", buahbuahan);

let harii = [ "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu", "Ahad"];
console.log("Hari Array", harii);

let Harihari = harii.join(" , ");
console.log("Hari string", Harihari);

console.log("-----Menggabungkan 2 atau lebih array-----");

let angka = [1,2];
let angka2 = [24,54];
let angka3 = [100, 1000];
let gabungan = angka.concat(angka2, angka3);
console.log(gabungan);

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

