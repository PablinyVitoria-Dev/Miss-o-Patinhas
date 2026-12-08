
document.addEventListener("DOMContentLoaded", function () {

    const formCadastro = document.getElementById("formCadastro");

    formCadastro.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;

        if (senha !== confirmarSenha) {
            alert("As senhas não são iguais!");
            return;
        }

    
        if (senha.length < 6) {
            alert("A senha deve ter pelo menos 6 caracteres!");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

        const usuarioExiste = usuarios.some(usuario => usuario.email === email);

        if (usuarioExiste) {
            alert("Este e-mail já está cadastrado!");
            return;
        }

      
        const novoUsuario = {
            email: email,
            senha: senha
        };

        
        usuarios.push(novoUsuario);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Cadastro realizado com sucesso! Faça seu login.");

        window.location.href = "./login.html";

    });

});
