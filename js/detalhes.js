const linkVoltar = document.querySelector('.voltar-mural');

if (linkVoltar && document.referrer) {
  const mural = new URL(linkVoltar.href);
  const paginaAnterior = new URL(document.referrer);

  if (
    paginaAnterior.origin === mural.origin &&
    paginaAnterior.pathname === mural.pathname
  ) {
    mural.search = paginaAnterior.search;
    linkVoltar.href = mural.href;
  }
}

const botoesLogado = document.getElementById('botoesLogado');
const botaoSair = document.getElementById('botaoSair');
const linkPlanos = document.getElementById('linkPlanos');

const estaLogado = Boolean(
  localStorage.getItem('usuarioLogado') ||
  localStorage.getItem('usuario') ||
  localStorage.getItem('token') ||
  sessionStorage.getItem('usuarioLogado'),
);

if (botoesLogado) {
  botoesLogado.hidden = !estaLogado;
}

if (linkPlanos) {
  linkPlanos.hidden = !estaLogado;
}

if (botaoSair) {
  botaoSair.addEventListener('click', () => {
    localStorage.removeItem('usuarioLogado');
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    sessionStorage.removeItem('usuarioLogado');
    window.location.href = '../index.html';
  });
}
