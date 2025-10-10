document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("equipment-slider");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const dotsContainer = document.getElementById("pagination-dots");

  if (!slider || !prevBtn || !nextBtn || !dotsContainer) return;

  let currentIndex = 0;
  let slidesToShow = getSlidesToShow();
  const totalSlides = slider.children.length;

  function getSlidesToShow() {
    if (window.innerWidth >= 1024) return 3; // desktop
    if (window.innerWidth >= 768) return 2;  // tablet
    return 1;                                // mobile
  }

  function buildDots() {
    dotsContainer.innerHTML = "";
    const totalDots = Math.ceil(totalSlides / slidesToShow);
    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "w-3 h-3 rounded-full";
      if (i === currentIndex) dot.classList.add("bg-accent");
      else dot.classList.add("bg-gray-600");
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goToSlide(index) {
    const totalDots = Math.ceil(totalSlides / slidesToShow);
    currentIndex = Math.max(0, Math.min(index, totalDots - 1));

    // This is the fix: shift by (index * 100)%
    // not scaled by slidesToShow — since min-w-* handles sizing
    const offset = -currentIndex * 100;
    slider.style.transform = `translateX(${offset}%)`;

    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.classList.toggle("bg-accent", i === currentIndex);
      dot.classList.toggle("bg-gray-600", i !== currentIndex);
    });
  }

  function nextSlide() {
    const totalDots = Math.ceil(totalSlides / slidesToShow);
    if (currentIndex < totalDots - 1) goToSlide(currentIndex + 1);
    else goToSlide(0);
  }

  function prevSlide() {
    const totalDots = Math.ceil(totalSlides / slidesToShow);
    if (currentIndex > 0) goToSlide(currentIndex - 1);
    else goToSlide(totalDots - 1);
  }

  function refreshOnResize() {
    const old = slidesToShow;
    slidesToShow = getSlidesToShow();
    if (old !== slidesToShow) {
      const totalDots = Math.ceil(totalSlides / slidesToShow);
      if (currentIndex >= totalDots) currentIndex = totalDots - 1;
      buildDots();
      goToSlide(currentIndex);
    }
  }

  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);
  window.addEventListener("resize", refreshOnResize);

  buildDots();
  goToSlide(0);
});


//Hero image responsive code

let hero_img = document.getElementById('hero_section_img');

// Define the two image paths
let desktopImg = "assets/img/edited_hero.jpg";
let mobileImg = "assets/img/hero_mobile.jpg";
console.log("working");
// Function to update image based on screen width
function updateHeroImage() {
  if (window.innerWidth <= 500) {
    console.log("working");
    hero_img.src = mobileImg;
  } else {
    console.log("working");
    hero_img.src = desktopImg;
  }
}

// Run once on page load
updateHeroImage();

// Run again if window is resized
window.addEventListener('resize', updateHeroImage);