(() => {
  const botoesDeslogado = document.getElementById('botoesDeslogado');
  const botoesLogado = document.getElementById('botoesLogado');
  const linkPlanos = document.getElementById('linkPlanos');
  const botaoMenu = document.getElementById('botaoMenu');
  const menu = document.querySelector('.cabecalho .menu');
  const linksMenu = document.querySelectorAll('.cabecalho .linksMenu a');
  const botaoSair = document.getElementById('botaoSair');

  const estaLogado = Boolean(localStorage.getItem('usuarioLogado'));

  if (botoesDeslogado) botoesDeslogado.hidden = estaLogado;
  if (botoesLogado) botoesLogado.hidden = !estaLogado;
  if (linkPlanos) linkPlanos.hidden = !estaLogado;

  function fecharMenu() {
    if (!menu || !botaoMenu) return;
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
    botaoMenu.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }

  if (botaoMenu && menu) {
    botaoMenu.addEventListener('click', () => {
      menu.classList.toggle('aberto');
      const aberto = menu.classList.contains('aberto');
      botaoMenu.setAttribute('aria-expanded', aberto);
      botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
      botaoMenu.innerHTML = aberto
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
  }

  linksMenu.forEach((link) => link.addEventListener('click', fecharMenu));

  if (botaoSair) {
    botaoSair.addEventListener('click', () => {
      localStorage.removeItem('usuarioLogado');
      window.location.href = '../index.html';
    });
  }
})();
