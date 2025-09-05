const header = document.querySelector("header");
const menu = document.querySelector('#menu-icon'); 
const navbar = document.querySelector('.navbar');   


window.addEventListener("scroll", function () {
    header.classList.toggle("sticky", window.scrollY > 60);
});


menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('open');
};

const btns = document.querySelectorAll(".nav-btn");
const slides = document.querySelectorAll(".video-slide");
const contents = document.querySelectorAll(".home-content");
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentSlide = 0;
let slideTimer;


function sliderNav(manual) {
    
    btns.forEach((btn) => btn.classList.remove("active"));
    slides.forEach((slide) => slide.classList.remove("active"));
    contents.forEach((content) => content.classList.remove("active"));
    

    btns[manual].classList.add("active");
    slides[manual].classList.add("active");
    contents[manual].classList.add("active");
    
    currentSlide = manual;
    
    resetAutoSlide();
}

function resetAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(nextSlide, 9999);
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    sliderNav(currentSlide);
}

function goToPrevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    sliderNav(currentSlide);
}

function goToNextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    sliderNav(currentSlide);
}

// Dot navigation
btns.forEach((btn, i) => {
    btn.addEventListener("click", () => sliderNav(i));
});

// Arrow button navigation
prevBtn.addEventListener('click', goToPrevSlide);
nextBtn.addEventListener('click', goToNextSlide);

// Initialize
sliderNav(0);
resetAutoSlide();
function handleSubmit(event) {
  event.preventDefault(); // Prevent form from actually submitting
  alert("Your subscription has been successful! Please check your email box.");
  
  // Optional: Reset the form after submission
  event.target.reset();
}