// ==========================
// PAGE LOADED
// ==========================

console.log("Advanced Portfolio Loaded Successfully");

// ==========================
// THEME SWITCHER
// ==========================

const themeButton =
document.getElementById("themeButton");

themeButton.addEventListener(
"click",
toggleTheme
);

function toggleTheme(){

    document.body.classList.toggle(
    "dark-theme"
    );

    if(
    document.body.classList.contains(
    "dark-theme"
    )){

        localStorage.setItem(
        "theme",
        "dark"
        );

        themeButton.innerHTML =
        "☀️";

    }

    else{

        localStorage.setItem(
        "theme",
        "light"
        );

        themeButton.innerHTML =
        "🌙";

    }

}

// ==========================
// LOAD SAVED THEME
// ==========================

window.onload = function(){

    const savedTheme =
    localStorage.getItem(
    "theme"
    );

    if(savedTheme === "dark"){

        document.body.classList.add(
        "dark-theme"
        );

        themeButton.innerHTML =
        "☀️";

    }

};

// ==========================
// CONTACT FORM
// ==========================

const form =
document.getElementById(
"contactForm"
);

form.addEventListener(
"submit",
validateForm
);

// ==========================
// VALIDATE FORM
// ==========================

function validateForm(event){

    event.preventDefault();

    const name =
    document
    .getElementById(
    "name"
    )
    .value
    .trim();

    const email =
    document
    .getElementById(
    "email"
    )
    .value
    .trim();

    const message =
    document
    .getElementById(
    "message"
    )
    .value
    .trim();

    const error =
    document.getElementById(
    "errorMessage"
    );

    const success =
    document.getElementById(
    "successMessage"
    );

    error.textContent = "";
    success.textContent = "";

    if(name === ""){

        error.textContent =
        "Please enter your name.";

        return;

    }

    if(!email.includes("@")){

        error.textContent =
        "Please enter a valid email.";

        return;

    }

    if(message.length < 10){

        error.textContent =
        "Message must be at least 10 characters.";

        return;

    }

    success.textContent =
    "Message Sent Successfully!";

    form.reset();

}

// ==========================
// WELCOME MESSAGE
// ==========================

function welcomeMessage(){

    console.log(
    "Welcome to My Advanced Portfolio"
    );

}

welcomeMessage();

// ==========================
// SCROLL TO TOP
// ==========================

function scrollToTop(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

// ==========================
// BUTTON HOVER EFFECT
// ==========================

const buttons =
document.querySelectorAll(
"button"
);

buttons.forEach(

(button)=>{

button.addEventListener(

"mouseover",

function(){

button.style.opacity =
"0.9";

}

);

button.addEventListener(

"mouseout",

function(){

button.style.opacity =
"1";

}

);

}

);

// ==========================
// PROJECT CARD EFFECT
// ==========================

const cards =
document.querySelectorAll(
".project-card"
);

cards.forEach(

(card)=>{

card.addEventListener(

"click",

function(){

alert(
"Project Details Coming Soon!"
);

}

);

}

);

// ==========================
// REUSABLE FUNCTION
// ==========================

function showMessage(
element,
text
){

element.textContent =
text;

}

// ==========================
// DOM MANIPULATION EXAMPLE
// ==========================

const title =
document.querySelector(
".hero__title"
);

title.addEventListener(

"click",

function(){

title.innerHTML =
"Welcome To My Portfolio 🚀";

}

);