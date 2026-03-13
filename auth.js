function register(){
let name = document.getElementById("name").value
let email = document.getElementById("email").value
let password = document.getElementById("password").value
let user = {name,email,password}
localStorage.setItem("user", JSON.stringify(user))
alert("Conta criada")
window.location = "index.html"
}

function login(){
let email = document.getElementById("email").value
let password = document.getElementById("password").value
let user = JSON.parse(localStorage.getItem("user"))
if(user && email === user.email && password === user.password){
window.location = "dashboard.html"
}else{
alert("Login inválido")
}
}

function logout(){
window.location = "index.html"
}