// GetElementById
// GetElementByClass
// GetElementByClassName
// GetElementByTagName
// querySelector

// // GetElementByClass = menghasilkan array

let nilai = document.getElementsByTagName("span");

let nilaiSelector = document.querySelector("span");

console.log("GetElementByTagName:", nilai);
console.log("QuerySelector 1:", nilaiSelector);

let title = document.querySelector("h2.info");
let nama = document.querySelector("div.info");
let alamat = document.querySelector("p span.info");

console.log("querySelector 2: title", title);
console.log("querySelector 3: nama", nama);
console.log("querySelector 4: alamat", alamat);

title.textContent = "Judul baru";
nama.textContent = "Nama baru";
alamat.textContent = "Alamat baru"; 

for (let index = 0; index < nilai.length; index ++) {
    // nilai[index].textContent = "ini index ke${index}";
    nilai[index].innerHTML = `<strong><i> Ini index ke ${index} </i></strong>`;
}



// nilai[index].addEventListener("click", function(event) {
//     console.log(event)
// });