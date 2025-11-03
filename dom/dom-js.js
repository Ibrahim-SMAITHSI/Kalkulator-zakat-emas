const catatan = document.getElementsByClassName("Catatan");

console.log(catatan);

// looping

for (let urutan = 0; urutan < catatan.length;
    urutan++)  {
        catatan[urutan].style.color = "red";
        if (urutan === 0)  {
            catatan[urutan].textContent = "ini yang pertama"
        }
    }

    

