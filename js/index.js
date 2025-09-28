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

/* Gallery section coding here */

let cricket_btn = document.querySelector('.cricket_btn');
let football_btn = document.querySelector('.football_btn');
let volleyball_btn = document.querySelector('.volleyball_btn');
let group_btn = document.querySelector('.group_btn');

let cricket_images = document.querySelector('.cricket_images');
let football_images = document.querySelector('.football_images');
let volleyball_images = document.querySelector('.volleyball_images');
let group_images = document.querySelector('.group_images');

// Hide all galleries
function hideAllGalleries() {
    cricket_images.classList.add("d-none");
    football_images.classList.add("d-none");
    volleyball_images.classList.add("d-none");
    group_images.classList.add("d-none");
}

// Event Listeners
football_btn.addEventListener('click', () => {
    document.querySelectorAll('.active_btn').forEach(el => el.classList.remove("active_btn"));
    football_btn.classList.add("active_btn");

    hideAllGalleries();
    football_images.classList.remove("d-none");
});

cricket_btn.addEventListener('click', () => {
    document.querySelectorAll('.active_btn').forEach(el => el.classList.remove("active_btn"));
    cricket_btn.classList.add("active_btn");

    hideAllGalleries();
    cricket_images.classList.remove("d-none");
});

volleyball_btn.addEventListener('click', () => {
    document.querySelectorAll('.active_btn').forEach(el => el.classList.remove("active_btn"));
    volleyball_btn.classList.add("active_btn");

    hideAllGalleries();
    volleyball_images.classList.remove("d-none");
});

group_btn.addEventListener('click', () => {
    document.querySelectorAll('.active_btn').forEach(el => el.classList.remove("active_btn"));
    group_btn.classList.add("active_btn");

    hideAllGalleries();
    group_images.classList.remove("d-none");
});

console.log("chal rhi hai");
