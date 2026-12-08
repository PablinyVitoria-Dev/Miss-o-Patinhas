// SELECIONAR TODOS OS CAMPOS DE ENVIO DE FOTO
const camposFoto = document.querySelectorAll('.inputFoto');

// PERCORRER CADA CAMPO DE FOTO
camposFoto.forEach((campo) => {
  campo.addEventListener('change', function () {
    // VERIFICAR SE ALGUM ARQUIVO FOI SELECIONADO
    const arquivo = this.files[0];

    if (!arquivo) {
      return;
    }

    // IDENTIFICAR O CARTÃO CORRESPONDENTE
    const cartao = this.closest('.enviarFoto');

    // VERIFICAR O FORMATO DA IMAGEM
    if (!['image/jpeg', 'image/png'].includes(arquivo.type)) {
      alert('Selecione uma imagem JPG ou PNG.');
      this.value = '';
      return;
    }

    // VERIFICAR O TAMANHO DA IMAGEM (5 MB)
    if (arquivo.size > 5 * 1024 * 1024) {
      alert('A imagem deve ter no máximo 5 MB.');
      this.value = '';
      return;
    }

    // CRIAR A PRÉ-VISUALIZAÇÃO DA IMAGEM
    const imagem = document.createElement('img');

    imagem.src = URL.createObjectURL(arquivo);
    imagem.classList.add('previewFoto');

    // REMOVER O CONTEÚDO ANTERIOR DO CARTÃO
    cartao.querySelector('.iconeCamera').remove();
    cartao.querySelector('p').remove();
    cartao.querySelector('small').remove();

    // ADICIONAR A IMAGEM AO CARTÃO
    cartao.appendChild(imagem);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const navMenu = document.querySelector('header.header .menu');
  const botoesHeader = document.querySelector('header.header .botoesHeader');
  const estaLogado = localStorage.getItem('usuarioLogado');

  if (estaLogado) {
    if (navMenu && !document.getElementById('linkPlanos')) {
      const linkPlanos = document.createElement('a');
      linkPlanos.href = '../pages/planos.html';
      linkPlanos.id = 'linkPlanos';
      linkPlanos.textContent = 'Planos';
      navMenu.appendChild(linkPlanos);
    }

    if (botoesHeader) {
      botoesHeader.innerHTML = `
        <div class="perfilMenu">
          <button
            type="button"
            class="perfil"
            id="botaoPerfil"
            aria-label="Perfil"
          >
            <i class="fa-solid fa-user"></i>
          </button>
          <button type="button" id="botaoSair">Sair da conta</button>
        </div>
      `;

      const botaoSair = document.getElementById('botaoSair');
      if (botaoSair) {
        botaoSair.addEventListener('click', () => {
          localStorage.removeItem('usuarioLogado');
          window.location.href = '../index.html';
        });
      }
    }
  }
});
