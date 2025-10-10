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

//turf hero section responsive code

let hero_img = document.getElementById('turf_hero_section_img');

let desktop_hero_img_path = 'assets/img/turf_hero_img.png';
let mobile_hero_img_path = 'assets/img/mobile_turf_img.jpg';

function updateheroimg(){
    if(window.innerWidth <= 500){
        hero_img.src = mobile_hero_img_path;
    }else{
        hero_img.src = desktop_hero_img_path;
    }
}

updateheroimg();
window.addEventListener('resize' , updateheroimg());

