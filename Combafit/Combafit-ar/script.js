// Menu Toggle
function toggleMenu() {
  const overlay = document.getElementById("menuOverlay");
  const menu = document.getElementById("sideMenu");
  const isOpen = menu.classList.contains("open");

  if (isOpen) {
    overlay.classList.remove("open");
    menu.classList.remove("open");
  } else {
    overlay.classList.add("open");
    menu.classList.add("open");
  }
}

function closeMenu() {
  document.getElementById("menuOverlay").classList.remove("open");
  document.getElementById("sideMenu").classList.remove("open");
}

// Gallery Logic
const images = ["../assets/img1.jpg", "../assets/img2.jpg"];
let currentIndex = 0;
const galleryImage = document.getElementById("galleryImage");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

function updateImage(index) {
  galleryImage.style.opacity = 0;
  setTimeout(() => {
    galleryImage.src = images[index];
    galleryImage.style.opacity = 1;
  }, 500);
}

document.getElementById("learnMore").addEventListener("click", () => {
  const moreInfo = document.getElementById("moreInfo");
  moreInfo.classList.remove("hidden");
  moreInfo.scrollIntoView({ behavior: "smooth" });
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage(currentIndex);
}, 3000);

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage(currentIndex);
});

let touchStartX = 0;
let touchEndX = 0;

galleryImage.addEventListener("touchstart", (event) => {
  touchStartX = event.touches[0].clientX;
});

galleryImage.addEventListener("touchend", (event) => {
  touchEndX = event.changedTouches[0].clientX;
  handleSwipe();
});

function handleSwipe() {
  if (touchEndX < touchStartX) {
    currentIndex = (currentIndex + 1) % images.length;
  } else if (touchEndX > touchStartX) {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
  }
  updateImage(currentIndex);
}

function toggleMenu() {
  document.getElementById('mainNav').classList.toggle('open');
  document.getElementById('menuOverlay').classList.toggle('active');
}

function closeMenu() {
  document.getElementById('mainNav').classList.remove('open');
  document.getElementById('menuOverlay').classList.remove('active');
}
