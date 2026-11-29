const botoesDeslogado = document.getElementById('botoesDeslogado');
const botoesLogado = document.getElementById('botoesLogado');
const linkPlanos = document.getElementById('linkPlanos');

const usuarioLogado = localStorage.getItem('usuarioLogado');

if (usuarioLogado === 'true') {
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

  if (usuarioLogado !== 'true') {
    evento.preventDefault();
    popupLogin.hidden = false;
  }
}

const popupLogin = document.getElementById('popupLogin');

const fecharPopup = document.getElementById('fecharPopup');

fecharPopup.addEventListener('click', function () {
  popupLogin.hidden = true;
});
