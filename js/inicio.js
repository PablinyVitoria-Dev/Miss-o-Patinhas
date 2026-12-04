const botoesDeslogado = document.getElementById('botoesDeslogado');
const botoesLogado = document.getElementById('botoesLogado');
const linkPlanos = document.getElementById('linkPlanos');

const usuarioLogado = localStorage.getItem('usuarioLogado');

if (usuarioLogado) {
  botoesDeslogado.hidden = true;
  botoesLogado.hidden = false;
  linkPlanos.hidden = false;
} else {
  botoesDeslogado.hidden = false;
  botoesLogado.hidden = true;
  linkPlanos.hidden = true;
}

function verificarLogin(evento) {
  const usuarioLogado = localStorage.getItem('usuarioLogado');

  if (!usuarioLogado) {
    evento.preventDefault();
    popupLogin.hidden = false;
  }
}

const popupLogin = document.getElementById('popupLogin');

const fecharPopup = document.getElementById('fecharPopup');

fecharPopup.addEventListener('click', function () {
  popupLogin.hidden = true;
});

const botaoMenu = document.getElementById('botaoMenu');
const menu = document.querySelector('.menu');

botaoMenu.addEventListener('click', function () {
  menu.classList.toggle('aberto');

  const aberto = menu.classList.contains('aberto');

  botaoMenu.setAttribute('aria-expanded', aberto);

  botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');

  botaoMenu.innerHTML = aberto
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

const linksMenu = document.querySelectorAll('.linksMenu a');

linksMenu.forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('aberto');

    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
    botaoMenu.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

console.log(botoesDeslogado);
console.log(botoesLogado);
console.log(linkPlanos);

console.log(localStorage.getItem('usuarioLogado'));

const botaoSair = document.getElementById('botaoSair');

botaoSair.addEventListener('click', function () {
  localStorage.removeItem('usuarioLogado');
  location.reload();
});
