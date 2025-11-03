console.log("Kalkuator Mini")

let a = 15;
let b = 4;

let penjumlahan= a + b;
let pengurangan= a - b;
let perkalian= a * b;
let pembagian= a / b;
let sisaBagi= a % b;
let pangkat= a ** b;

console.log("a + b=", penjumlahan);
console.log("a - b=", pengurangan);
console.log("a * b=", perkalian);
console.log("a / b=", pembagian);
console.log("a % b=", sisaBagi);
console.log("a ** b=", pangkat);

console.log("Luas lingkaran")

let jariJari = 7;
let phi=  3.14159;

let π= jariJari ** 2;
let luas =phi * π;
console.log("Luas lingkaran:", luas)

console.log("Counter Game")

let score= 100;

score += 50;
score -= 25;
score *= 2;
score /= 4;
score %= 30;

console.log("Score akhir:", score)

console.log("Lift simulator")

let lantai = 5;

console.log("Lantai saat ini:", lantai)

++lantai;
lantai++;
--lantai;
--lantai;

console.log("Lantai akhir:", lantai)

console.log("Sistem penilaian sekolah")

let nilaiMatematika= 85;
let nilaiBahasaIndonesia= 78;
let nilaiIPA= 92;
let nilaiMinimal= 75;

let lulusMatematika = nilaiMatematika >= nilaiMinimal;
let lulusBahasaIndonesia = nilaiBahasaIndonesia >= nilaiMinimal;
let lulusIPA = nilaiIPA >= nilaiMinimal;

//Apakah lulus semua mapel?

let lulusSemuaMapel= nilaiMinimal && (nilaiMatematika >= nilaiMinimal) && (nilaiBahasaIndonesia >= nilaiMinimal) 
&& (nilaiIPA >= nilaiMinimal);

//Apakah ada yang lulus?

let adaYangLulus= lulusIPA || lulusMatematika || lulusBahasaIndonesia;

console.log("Lulus Matematika:", lulusMatematika);
console.log("Lulus Bahasa Indonesia:", lulusBahasaIndonesia);
console.log("Lulus Semua Mapel:", lulusSemuaMapel);
console.log("Lulus Ada Yang Lulus:", adaYangLulus);
console.log("Lulus IPA:", lulusIPA);

console.log("Password Validator")

let password= "JavaScript123";
let panjangPassword= password.length;

//kriteria password

let panjangCukup= 8;
let tidakTerlalu= 20;
let passwordValid = panjangPassword >= panjangCukup && panjangPassword <= tidakTerlalu;

console.log("Password valid:", passwordValid);

console.log("Game RPG sederhana")

//Data Karakter
let nama= "Warrior";
let level= 10;
let baseHP= 100;
let baseAttack= 25;
let baseDefense= 15;

//Status berdasarkan level
let totalHP= baseHP + (level * 10);
let totalAttack= baseAttack + (level * 3);
let totalDefense= baseDefense + (level * 2);

//Combat Power (CP)
let CombatPower= (totalHP + totalAttack + totalDefense) * level;

let rank= CombatPower >= 2000? "S" : CombatPower >= 1500? "A" : CombatPower >= 1000? "B" : "C";

console.log('=== $ {nama} level ${level} ===');
console.log("HP:", totalHP);
console.log("Attack:", totalAttack);
console.log("Defense:", totalDefense);
console.log("Combat Power:", CombatPower);
console.log("Rank:", rank);

console.log("Battle sistem")

//Player 1
let Player1HP= 120;
let Player1Attack= 30;
let Player1Nama= "Hero";

//Player 2
let Player2HP= 100;
let Player2Attack= 35;
let Player2Nama= "Monster";

console.log("===BATTLE START===")

//Turn 1: Player 1 menyerang Player 2
Player2HP -= Player1Attack;

console.log(`${Player1Nama} menyerang ${Player2Nama} sebesar ${Player1Attack} Damage!`);
console.log(`${Player2Nama} HP tersisa ${Player2HP}`);

// Turn 2: Player 2 menyerang Player 1
Player1HP -= Player2Attack;

console.log(`${Player2Nama} menyerang ${Player1Nama} sebesar ${Player2Attack} Damage!`);
console.log(`${Player1Nama} HP tersisa ${Player1HP}`);

//Pemenang
let pemenang=  Player1HP > Player2HP ? Player1Nama : Player2HP > Player1HP ? Player2Nama : "Draw"

console.log(`=== PEMENANG: ${pemenang} ===`);

//� Problem Solving

console.log("Kasus Ganjil-Genap & FizzBuzz Mini")
let angka = 15;

// Ganjil/Genap
let isiGenap= (15 % 2 === 0);
let statusGanjilGenap= isiGenap ? "Genap" : "Ganjil";     

//Cek Kondisi FizzBuzz
let isiKelipatanTiga= (15 % 3) ===0;
let isiKelipatanLima= (15 % 5) ===0;

let isKelipatanTigaDanLima = isiKelipatanTiga && isiKelipatanLima; 
let hasilFizzBuzz = isKelipatanTigaDanLima ? "FizzBuzz" : isKelipatanTiga ? "Fizz" : isKelipatanLima ? "Buzz" : angka;

console.log(`Angka: ${angka}`);
console.log(`Status: ${statusGanjilGenap}`);
console.log(`FizzBuzz: ${hasilFizzBuzz}`);

console.log("Sistem Diskon Bertingkat")

let hargaAsli = 250000;
let isMember = true;
let jumlahBeli = 3;

// Logika diskon:
// - Bukan member: tidak ada diskon
// - Member + beli 1 item: diskon 5%
// - Member + beli 2-3 item: diskon 10%
// - Member + beli >3 item: diskon:15%

let persenDiskon = !isMember ? 0 :
jumlahBeli === 1 ? 5 :
jumlahBeli >= 2 && jumlahBeli <= 3 ? 10 : 15;
let nominalDiskon= (hargaAsli * persenDiskon);
let hargaSetelahDiskon= hargaAsli - nominalDiskon;

console.log(`Harga Asli: Rp ${hargaAsli}`);
console.log(`Status Member: ${isMember ? "Ya" : "Tidak" }`);
console.log(`Jumlah Item: ${jumlahBeli}`);
console.log(`Diskon: ${persenDiskon}% (Rp ${nominalDiskon})`);
console.log(`Harga Final: Rp ${hargaSetelahDiskon}`);

//Debugging Challenge

console.log("Temukan & Perbaiki Error")

//Perbaiki Yang Salah

let umur= "20";
let batasUmur= 18;
let bisaBerkendara= (umur >= batasUmur);
let poin= 100;
poin == poin + 50;

let x=10;
let y = x++;
let z = ++x;

console.log("x:", x, "y:", y, "z:", z);

let hasil = (10 + 5) * 2; 

console.log("Hasil (10 + 5) * 2 =", hasil);



console.log("=====BUAT VERIABLE=====");

let kalimat= "SMA IT HSI, adalah rumahku";
console.log( kalimat.includes("Hsi"));
console.log(kalimat.includes("rumah"));
console.log(kalimat.indexOf("Hsi"));
console.log(kalimat.toUpperCase());
console.log(kalimat.toLowerCase());

