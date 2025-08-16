let loginBtn = document.querySelector(".log-in");
let aboutUs = document.querySelector("#aboutus");
let contacts = document.querySelector("#contacts");
let explore = document.querySelector(".explore-btn");
let name = document.querySelector("#name");
let email = document.querySelector("#email");
let message = document.querySelector("#message");
let submitBtn = document.querySelector("#submit");

loginBtn.addEventListener("click", () => {
    window.open("login.html", "_self");
});

aboutUs.addEventListener("click", () => {
    window.open("aboutus.html", "_self");
});

contacts.addEventListener("click", () => {
    window.open("contacts.html", "_self");
});

explore.addEventListener("click", () => {
    window.open("explore.html", "_self");
});


