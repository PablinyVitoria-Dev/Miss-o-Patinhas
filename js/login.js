
document.addEventListener("DOMContentLoaded", function () {

    const formLogin = document.getElementById("formLogin");

    formLogin.addEventListener("submit", function (event) {

        event.preventDefault();

        
        const email = document.getElementById("email").value.trim().toLowerCase();
        const senha = document.getElementById("senha").value;

  
        const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    
        const usuarioEncontrado = usuarios.find(usuario =>
            usuario.email === email && usuario.senha === senha
        );

       
        if (usuarioEncontrado) {

            alert("Login realizado com sucesso!");

         
            sessionStorage.setItem("usuarioLogado", email);

           
            window.location.href = "../index.html";

        } else {

            alert("E-mail ou senha incorretos!");

        }

    });

});
