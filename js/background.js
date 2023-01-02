const images = ["0.jpg","1.jpg","2.jpg"];

const chosenImage = images[Math.floor(Math.random() * images.length)];
const backgroundArea = document.querySelector(".bg");

const bgImage = document.createElement("img");
bgImage.src = `images/${chosenImage}`;
bgImage.classList.add('bg_img')
backgroundArea.appendChild(bgImage)
