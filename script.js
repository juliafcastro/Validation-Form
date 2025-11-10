const form = document.getElementById('form')
const username = document.getElementById('username')
const email = document.getElementById('email')
const password = document.getElementById('password')
const passwordConfirmation = document.getElementById('password-confirmation')

form.addEventListener('submit', (e) => {
    e.preventDefault();

    checkForm();
})

email.addEventListener("blur", () => {
    checkInputEmail();
})
username.addEventListener("blur", () => {
    checkInputUsername();
})
password.addEventListener("blur", () => {
    checkInputPassword();
})
passwordConfirmation.addEventListener("blur", () => {
    checkInputConfirmation();
})




function checkInputUsername() {
    const usernameValue = username.value;

    if(usernameValue === ""){
        errorInput(username, "Usuário obrigatório!") 
    } else {
            const formItem = username.parentElement;
            formItem.className = "form-content"
        }
}

function checkInputEmail() {
    const emailValue = email.value;

    if(emailValue === ""){
        errorInput(email, "Email obrigatório!");
    }else {
        const formItem = email.parentElement;
            formItem.className = "form-content"
    }
    
}

function checkInputPassword(){
    const passwordValue = password.value;

    if(passwordValue === ""){
        errorInput(password, "Senha obrigatória!");
    }else if(passwordValue.length < 8){
        errorInput(password, "A senha deve possuir pelo menos 8 caracteres.")
    } else {
        const formItem = password-confirmation.parentElement;
            formItem.className = "form-content"
    }
}

function checkInputConfirmation() {
    const passwordValue = password.value;
    const confirmationValue = passwordConfirmation.value;

    if(confirmationValue === ""){
        errorInput(passwordConfirmation, "A confirmação de senha é obrigatória.")
    }
    else if(confirmationValue !== passwordValue){
        errorInput(passwordConfirmation, "As senhas devem ser iguais.")
    } else {
          const formItem = passwordConfirmation.parentElement;
            formItem.className = "form-content"
    }
}

function checkForm(){
    checkInputUsername()
    checkInputEmail();
    checkInputPassword();
    checkInputConfirmation();

    const formItems = form.querySelectorAll(".form-content")

    const isValid = [...formItems].every( (item) => {
        return item.className === "form-content"
    });

    if(isValid){
        alert("Cadastrado com sucesso!")
    }
}

function errorInput(input, message) {
    const formItem = input.parentElement;
    const textMessage = formItem.querySelector("a")

    textMessage.innerText = message;

    formItem.className = "form-content error"
}