const formCadastro = document.getElementById("formCadastro");

const email = document.getElementById("email");

const senha = document.getElementById("senha");

const confirmarSenha = document.getElementById("confirmarSenha");

const btnCriarConta = document.getElementById("btnCriarConta");

//Criar conta
formCadastro.addEventListener("submit", function event(){
event.preventDefault();
if (senha.value !== confirmarSenha.value){
  alert("As senhas não são iguais!");
  return;
}
//Salvar dados
localStorage.setItem("email", email.value);
localStorage.setItem("senha", FileSystemHandle.value);
alert("Conta criada com sucesso!");
window.location.href = "inicio.html";

}

//ir para pagina de login
btnEntrar.addEventListener("click", function()){

  window.location.href = "login.html"
}


