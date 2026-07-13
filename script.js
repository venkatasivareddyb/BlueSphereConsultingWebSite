const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const dropdown = document.querySelector(".dropdown");

dropdown.addEventListener("click", () => {

    if(window.innerWidth <= 768){

        dropdown.classList.toggle("active");

    }

});

// Contact Script
const form = document.getElementById("contact-form");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const countryCodeSelect = document.getElementById("country-code");
const countryCode = countryCodeSelect.value;
const submitBtn = document.getElementById("ctn-btn");
const closeBtn = document.getElementById("close-btn");
const successMessage = document.querySelector(".success-message");
const overlay = document.querySelector(".overlay");

fetch("countries.json")
.then(response => response.json())
.then(countries => {

    countries.sort((a, b) => a.name.localeCompare(b.name));

    countryCodeSelect.innerHTML = "";

    countries.forEach(country => {

        const option = document.createElement("option");

        option.value = country.dial_code;
        option.textContent = `${country.name} (${country.dial_code})`;

        if(country.code === "IN"){
            option.selected = true;
        }

        countryCodeSelect.appendChild(option);

    });

})
.catch(error => console.error(error));

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if(countryCode.value === "select country" || phoneInput.value.trim() === "" || emailInput.value.trim() === "" || messageInput.value.trim() === ""){
        alert("Please fill in all the required fields.");
        return;
    }
    successMessage.classList.add("show");
    overlay.classList.add("show");
    form.reset();
});

closeBtn.addEventListener("click", () => {
    successMessage.classList.remove("show");
    overlay.classList.remove("show");
});

// Testimonal script
const track = document.querySelector(".slider-track");
let cards = document.querySelectorAll(".cards");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let index = 1;
let cardWidth = 100;

// Clone first and last cards
const firstClone = cards[0].cloneNode(true);
const lastClone = cards[cards.length - 1].cloneNode(true);

track.appendChild(firstClone);
track.prepend(lastClone);

cards = document.querySelectorAll(".cards");


track.style.transform = `translateX(-${index * cardWidth}%)`;

function moveSlide() {

    track.style.transition = "transform 0.6s ease";

    track.style.transform = `translateX(-${index * cardWidth}%)`;

}

function nextSlide() {

    if (index >= cards.length - 1) return;

    index++;
    moveSlide();

}

function prevSlide() {

    if (index <= 0) return;

    index--;
    moveSlide();

}

track.addEventListener("transitionend", () => {

    if (cards[index] === firstClone) {

        track.style.transition = "none";

        index = 1;

        track.style.transform = `translateX(-${index * cardWidth}%)`;

    }

    if (cards[index] === lastClone) {

        track.style.transition = "none";

        index = allCards.length - 2;

        track.style.transform = `translateX(-${index * cardWidth}%)`;

    }

});

nextBtn.addEventListener("click", () => {

    nextSlide();

    restartAuto();

});

prevBtn.addEventListener("click", () => {

    prevSlide();

    restartAuto();

});

let autoSlide = setInterval(nextSlide, 5000);

function restartAuto() {

    clearInterval(autoSlide);

    autoSlide = setInterval(nextSlide, 5000);

}

//Scoial Connect Script
const subscribeform = document.getElementById("subscription-form");
const popup = document.querySelector(".subscribe-message");
const closesub = document.getElementById("close-sub");
subscribeform.addEventListener('submit',(event1)=>{
    event1.preventDefault();
    popup.style.display = "block";
    overlay.style.display = "block"
    subscribeform.reset();
});
closesub.addEventListener('click',()=>{
    popup.style.display = "none";
    overlay.style.display = "none"
});