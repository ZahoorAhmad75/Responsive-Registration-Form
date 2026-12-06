const title = document.getElementById("title");
const nameField = document.getElementById("nameField");
const signinBtn = document.getElementById("signinBtn");
const signupBtn = document.getElementById("signupBtn");
const cPassword = document.getElementById("cPassword");
const toggleIcons = document.querySelectorAll("togglePassword");

signupBtn.onclick = function (){
    title.innerHTML = "Sign Up";
    nameField.style.display = "block";
    cPassword.style.display = "block";
    
}

signinBtn.onclick = function (){
    title.innerHTML = "Login";
    nameField.style.display = "none";
    cPassword.style.display = "none";

}

toggleIcons.forEach(function(icon){
    icon.addEventListener("click",function(){
        const input = icon.previousElementSibling;
        if(input.type === "password"){
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        }
        else{
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
});
