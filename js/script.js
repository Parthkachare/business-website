document
.getElementById("contactForm")
.addEventListener("submit", validateForm);

function validateForm(event){

event.preventDefault();

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email").value.trim();

const message =
document.getElementById("message").value.trim();

const error =
document.getElementById("error");

const success =
document.getElementById("success");

error.textContent="";
success.textContent="";

if(name===""){
error.textContent="Please enter your name";
return;
}

if(!email.includes("@")){
error.textContent="Please enter valid email";
return;
}

if(message.length<10){
error.textContent="Message must be at least 10 characters";
return;
}

success.textContent="Message Sent Successfully!";
document.getElementById("contactForm").reset();

}