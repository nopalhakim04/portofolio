let images = [];
let currentIndex = 0;

function openModal(project){

currentIndex = 0;

if(project === "laundry"){

setProject(
"Aplikasi Informasi Laundry",
"Aplikasi web berbasis PHP, HTML, dan MySQL untuk pengelolaan data dan informasi laundry.",
[
"images/laundry1.png",
"images/laundry2.png"
]
);

}

if(project === "jurusan"){

setProject(
"Aplikasi Rekomendasi Jurusan",
"Aplikasi desktop menggunakan Visual Studio 2022.",
[
"images/jurusan1.png"
]
);

}

if(project === "resep"){

setProject(
"Aplikasi Resep Masakan",
"Aplikasi mobile berbasis Flutter untuk menampilkan resep masakan.",
[
"images/resep1.png"
]
);

}

document.getElementById("projectModal").style.display = "flex";

showSlide();

}

function setProject(title,desc,imgs){

document.getElementById("modalTitle").innerText = title;

document.getElementById("modalDesc").innerText = desc;

images = imgs;

}

function showSlide(){

document.getElementById("sliderImage").src = images[currentIndex];

}

function nextSlide(){

currentIndex = (currentIndex + 1) % images.length;

showSlide();

}

function prevSlide(){

currentIndex = (currentIndex - 1 + images.length) % images.length;

showSlide();

}

function closeModal(){

document.getElementById("projectModal").style.display = "none";

}