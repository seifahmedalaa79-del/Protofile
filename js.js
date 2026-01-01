// ===============================
// TYPEWRITER EFFECT
// ===============================
const textElement = document.getElementById("typewriter");
const text = "I’m Saif Ahmed";
const isMobile = window.innerWidth <= 1350;

let index = 0;
let isDeleting = false;

function typeEffect() {
  let currentText = text.substring(0, index);
  textElement.textContent = currentText;

  if (!isDeleting) {
    index++;
    if (index === text.length) {
      setTimeout(() => (isDeleting = true), 1000);
    }
  } else {
    index--;
    if (index === 0) {
      isDeleting = false;
    }
  }

  const speed = isDeleting ? 60 : 100;
  setTimeout(typeEffect, speed);
}
typeEffect();

// ===============================
// SECTION SCROLL SYSTEM
// ===============================
let currentSection = 1;
let isScrolling = false;

const section2 = document.querySelector(".section2");
const section3 = document.querySelector(".section3");

function goToSection(num) {
  const sections = {
    1: document.getElementById("Home"),
    2: document.querySelector(".section2"),
    3: document.querySelector(".section3"),
    4: document.querySelector(".section4"),
  };

  // =====================
  // ACTIVATE ANIMATIONS
  // =====================
  if (num === 2) {
    section2.classList.add("active");
  } else {
    section2.classList.remove("active");
  }

  if (num === 3) {
    section3.classList.add("active");
  } else {
    section3.classList.remove("active");
  }

  // =====================
  // TRANSFORM SECTIONS
  // =====================
  if (num === 1) {
    sections[1].style.transform = "translateY(0)";
    sections[2].style.transform = "translateY(100vh)";
    sections[3].style.transform = "translateY(200vh)";
    sections[4].style.transform = "translateY(300vh)";
  }

  if (num === 2) {
    sections[1].style.transform = "translateY(-100vh)";
    sections[2].style.transform = "translateY(0)";
    sections[3].style.transform = "translateY(100vh)";
    sections[4].style.transform = "translateY(200vh)";
  }

  if (num === 3) {
    sections[1].style.transform = "translateY(-200vh)";
    sections[2].style.transform = "translateY(-100vh)";
    sections[3].style.transform = "translateY(-185vh)";
    sections[4].style.transform = "translateY(100vh)";
  }

  if (num === 4) {
    sections[1].style.transform = "translateY(-300vh)";
    sections[2].style.transform = "translateY(-200vh)";
    sections[3].style.transform = "translateY(-273vh)";
    sections[4].style.transform = "translateY(14vh)";
  }
}
if (!isMobile) {
  // DESKTOP ONLY
  window.addEventListener("wheel", (e) => {
    if (isScrolling) return;
    isScrolling = true;

    if (e.deltaY > 0 && currentSection < 4) currentSection++;
    if (e.deltaY < 0 && currentSection > 1) currentSection--;

    goToSection(currentSection);
    setTimeout(() => (isScrolling = false), 800);
  });

} else {
  // MOBILE + TABLET
  section2.classList.add("active");
  section3.classList.add("active");
}


// ===============================
// IMAGE VIEWER (CERTIFICATES)
// ===============================
const images = document.querySelectorAll(".track img");
const viewer = document.getElementById("imageViewer");
const viewerImg = document.getElementById("viewerImg");
const closeBtn = document.querySelector(".close");

images.forEach(img => {
  img.addEventListener("click", () => {
    viewerImg.src = img.src;
    viewer.style.display = "flex";
    viewerImg.style.transform = "scale(1)";
    scale = 1;
  });
});

closeBtn.addEventListener("click", () => {
  viewer.style.display = "none";
});

viewer.addEventListener("click", (e) => {
  if (e.target === viewer) {
    viewer.style.display = "none";
  }
});

// ===============================
// ZOOM + DRAG IMAGE
// ===============================
let scale = 1;
let isZoomed = false;
let isDragging = false;
let startX = 0;
let startY = 0;
let moveX = 0;
let moveY = 0;

viewerImg.addEventListener("click", () => {
  if (!isZoomed) {
    scale = 2;
    isZoomed = true;
    viewerImg.style.cursor = "zoom-out";
  } else {
    scale = 1;
    isZoomed = false;
    moveX = 0;
    moveY = 0;
    viewerImg.style.cursor = "zoom-in";
  }
  viewerImg.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale})`;
});

viewerImg.addEventListener("wheel", (e) => {
  e.preventDefault();
  scale += e.deltaY < 0 ? 0.1 : -0.1;
  scale = Math.min(Math.max(1, scale), 3);
  viewerImg.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale})`;
});

viewerImg.addEventListener("mousedown", (e) => {
  if (scale <= 1) return;
  isDragging = true;
  startX = e.clientX - moveX;
  startY = e.clientY - moveY;
  viewerImg.style.cursor = "grabbing";
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  moveX = e.clientX - startX;
  moveY = e.clientY - startY;
  viewerImg.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale})`;
});

window.addEventListener("mouseup", () => {
  isDragging = false;
  viewerImg.style.cursor = scale > 1 ? "grab" : "zoom-in";
});
