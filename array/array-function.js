let angkaAsli = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

console.log("Array asli", angkaAsli);

// Melakukan perkalian 2 pada setiap elemen array / anonymous, inline function
let kaliDua = angkaAsli.map(function(angka) {
    return angka * 2;
});

console.log("Array setelah di kali 2", kaliDua);

//named function
function perkalianDua(number){
    return number * 2;
}
function perkalianTiga(number){
    return number * 3;
}

kaliDua = angkaAsli.map(perkalianDua);

console.log("Array setelah di kali 2", kaliDua);
console.log(angkaAsli.map(perkalianTiga));

// Find and Filter

function cariGanjil(angka){
    return angka % 2 === 1;
}
console.log("Angka ganjil", angkaAsli.filter(cariGanjil));

let angkaGenap = angkaAsli.filter(function(angka){
    return angka % 2 === 0;
});
console.log("Angka genap", angkaGenap);

console.log(
    angkaAsli.find(function(angka){
        return angka === 11
    }
))
