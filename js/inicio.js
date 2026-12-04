const botoesDeslogado = document.getElementById('botoesDeslogado');
const botoesLogado = document.getElementById('botoesLogado');
const linkPlanos = document.getElementById('linkPlanos');
const popupLogin = document.getElementById('popupLogin');
const fecharPopup = document.getElementById('fecharPopup');
const botaoMenu = document.getElementById('botaoMenu');
const menu = document.querySelector('.menu');
const linksMenu = document.querySelectorAll('.linksMenu a');
const botaoSair = document.getElementById('botaoSair');

const usuarioLogado = localStorage.getItem('usuarioLogado');

if (botoesDeslogado && botoesLogado && linkPlanos) {
  if (usuarioLogado) {
    botoesDeslogado.hidden = true;
    botoesLogado.hidden = false;
    linkPlanos.hidden = false;
  } else {
    botoesDeslogado.hidden = false;
    botoesLogado.hidden = true;
    linkPlanos.hidden = true;
  }
}

function verificarLogin(evento) {
  const estaLogado = localStorage.getItem('usuarioLogado');

  if (!estaLogado && popupLogin) {
    evento.preventDefault();
    popupLogin.hidden = false;
  }
}

if (fecharPopup && popupLogin) {
  fecharPopup.addEventListener('click', function () {
    popupLogin.hidden = true;
  });
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', function () {
    menu.classList.toggle('aberto');

    const aberto = menu.classList.contains('aberto');

    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    botaoMenu.innerHTML = aberto
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });
}

linksMenu.forEach(function (link) {
  link.addEventListener('click', function () {
    if (menu && botaoMenu) {
      menu.classList.remove('aberto');
      botaoMenu.setAttribute('aria-expanded', 'false');
      botaoMenu.setAttribute('aria-label', 'Abrir menu');
      botaoMenu.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });
});

if (botaoSair) {
  botaoSair.addEventListener('click', function () {
    localStorage.removeItem('usuarioLogado');
    location.reload();
  });
}

console.log('botoesDeslogado:', botoesDeslogado);
console.log('botoesLogado:', botoesLogado);
console.log('linkPlanos:', linkPlanos);
console.log('usuarioLogado:', usuarioLogado);
