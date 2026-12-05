const linkVoltar = document.querySelector('.voltar-mural');

if (linkVoltar && document.referrer) {
  const mural = new URL(linkVoltar.href, window.location.origin);
  const paginaAnterior = new URL(document.referrer);

  if (
    paginaAnterior.origin === mural.origin &&
    paginaAnterior.pathname === mural.pathname
  ) {
    mural.search = paginaAnterior.search;
    linkVoltar.href = mural.href;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const estaLogado = Boolean(
    localStorage.getItem('usuarioLogado') ||
    localStorage.getItem('usuario') ||
    localStorage.getItem('token') ||
    sessionStorage.getItem('usuarioLogado'),
  );
  const botoesCabecalho = document.querySelector(
    'header.cabecalho .botoes-cabecalho',
  );
  const linkPlanos = document.getElementById('linkPlanos');

  if (!estaLogado) {
    if (linkPlanos) {
      linkPlanos.style.display = 'none';
    }

    if (botoesCabecalho) {
      botoesCabecalho.innerHTML = `
        <a href="/pages/login.html" class="btn-cabecalho">Login</a>
        <a href="/pages/cadastro.html" class="btn-cabecalho">Cadastre-se</a>
      `;
    }
    return;
  }

  if (linkPlanos) {
    linkPlanos.style.display = '';
  }
});

document.addEventListener('click', (evento) => {
  const botaoSair = evento.target.closest('#botaoSair');
  if (!botaoSair) return;

  evento.preventDefault();
  localStorage.removeItem('usuarioLogado');
  localStorage.removeItem('usuario');
  localStorage.removeItem('token');
  sessionStorage.removeItem('usuarioLogado');
  window.location.href = '/pages/inicio.html';
});
