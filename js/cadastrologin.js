const formCadastro = document.getElementById("formCadastro");

const email = document.getElementById("email");

const senha = document.getElementById("senha");

const confirmarSenha = document.getElementById("confirmarSenha");

// Evento que acontece quando a pessoa tenta criar a conta
formCadastro.addEventListener("submit", function (event) {
  event.preventDefault(); // Impede a página de recarregar sozinha

  // 1. Verifica se as senhas são iguais
  if (senha.value !== confirmarSenha.value) {
    alert("As senhas não são iguais!");
    return;
  }

  // 2. Salva os dados no navegador (localStorage)
  localStorage.setItem("email", email.value);
  localStorage.setItem("senha", senha.value);

  // 3. Avisa que deu certo e manda para a página inicial ou de login
  alert("Conta criada com sucesso!");
  window.location.href = "inicio.html"; // ou "login.html"
});