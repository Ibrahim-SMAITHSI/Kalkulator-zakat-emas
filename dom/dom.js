const tombol = document.getElementById("tombol-ubah");

console.log(tombol);    

tombol.addEventListener("click", function() {
    const judul = document.getElementById("judul");

    const judulLama = "Belajar Javascript";
    const judulBaru = "Judul telah diubah";
    
    if(judul.textContent === judulLama){
        judul.textContent = judulBaru;
        judul.style.color = "blue";
    }
    else{
        judul.textContent = judulLama;
        judul.style.color = "black";
    }
    

});

const tombolParagraph = document.getElementById("ubah-Paragraph");

console.log(tombolParagraph);

tombolParagraph.addEventListener("click", function() {

    const paragraph = document.getElementById("paragraph");

    const paragraphLama = "Materi belajar DOM (Document Object Model) HTML";
    const paragraphBaru = "Paragraph telah diubah";

    if(paragraph.textContent === paragraphLama){
        paragraph.textContent = paragraphBaru;
        paragraph.style.color = "red";
    }
    else{
        paragraph.textContent = paragraphLama;
        paragraph.style.color = "black";
    }
});
   
const listSantri = document.getElementById("daftar-santri");

const tombolTambah = document.getElementById("tambah-santri");
let urutan = 1;

tombolTambah.addEventListener("click", function() {
    const santriBaru = document.createElement("li");

    santriBaru.textContent = ` Santri No. ${urutan}`;
    santriBaru.style.color = "blue"

    listSantri.appendChild(santriBaru);

    urutan++;
});

// -----LOOPING-----

const catatan = document.getElementsByClassName("catatan");

console.log(catatan);
catatan[0].textContent = "Urutan ke satu"
catatan[1].textContent = "Urutan ke dua"
catatan[2].textContent = "Urutan ke tiga"

catatan[1].style.color = "red";

//masalahnya, gimana caranya agar semua yang memiliki className "catatan" menjadi text berwarna merah?
//dan seandainya yang memiliki class "catatan" ada 1000, kemudian tempatnya juga berbeda-beda?

//looping => konsep berputar dari mana sampai mana!

//looping
// for (inisiai; kondisi; iterasi){}
// inisiai => dari urutan ke brp?
// kondisi => keaadan kapan ia harus berputar
// irterasi => jumlah perulangan setiap

for (let urutan = 0; urutan < catatan.length; urutan +=2) {
    catatan[urutan].style.color = "red";
}
