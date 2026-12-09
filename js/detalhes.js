(() => {
  const linkVoltar = document.querySelector('.voltar-mural');

  if (linkVoltar && document.referrer) {
    try {
      const mural = new URL(linkVoltar.href);
      const paginaAnterior = new URL(document.referrer);
      if (
        paginaAnterior.origin === mural.origin &&
        paginaAnterior.pathname === mural.pathname
      ) {
        mural.search = paginaAnterior.search;
        linkVoltar.href = mural.href;
      }
    } catch (erro) {
      linkVoltar.href = './mural.html';
    }
  }

  const ficha = document.getElementById('ficha-animal');
  const vazio = document.getElementById('detalhe-vazio');
  const fotoPrincipal = document.getElementById('foto-principal');
  const miniaturas = document.getElementById('miniaturas');
  const setaAnterior = document.getElementById('foto-anterior');
  const setaProxima = document.getElementById('foto-proxima');
  const contadorGaleria = document.getElementById('contador-galeria');
  const acoesDono = document.getElementById('acoes-dono');
  const botaoSituacao = document.getElementById('botao-situacao');
  const botaoApagar = document.getElementById('botao-apagar');

  const id = new URLSearchParams(window.location.search).get('id');
  let animal = id ? Patinhas.buscar(id) : Patinhas.listar()[0] || null;
  let fotoAtual = 0;

  function mostrarFoto(indice) {
    const fotos = animal.images;
    if (!fotos.length) return;
    fotoAtual = (indice + fotos.length) % fotos.length;
    fotoPrincipal.src = fotos[fotoAtual];
    fotoPrincipal.alt = `Foto ${fotoAtual + 1} de ${animal.name}`;
    contadorGaleria.textContent = `${fotoAtual + 1} / ${fotos.length}`;
    miniaturas.querySelectorAll('button').forEach((botao, posicao) => {
      botao.classList.toggle('ativa', posicao === fotoAtual);
      botao.setAttribute('aria-current', posicao === fotoAtual ? 'true' : 'false');
    });
  }

  function renderizarGaleria() {
    const fotos = animal.images;
    const variasFotos = fotos.length > 1;
    setaAnterior.hidden = !variasFotos;
    setaProxima.hidden = !variasFotos;
    contadorGaleria.hidden = !variasFotos;

    if (!fotos.length) {
      fotoPrincipal.removeAttribute('src');
      fotoPrincipal.alt = '';
      fotoPrincipal.closest('.foto-principal').classList.add('sem-foto');
      miniaturas.innerHTML = '';
      return;
    }

    fotoPrincipal.closest('.foto-principal').classList.remove('sem-foto');
    miniaturas.innerHTML = variasFotos
      ? fotos
          .map(
            (foto, indice) => `
            <li>
              <button type="button" data-foto="${indice}" aria-label="Ver foto ${indice + 1}">
                <img src="${Patinhas.escapar(foto)}" alt="" />
              </button>
            </li>`,
          )
          .join('')
      : '';
    mostrarFoto(Math.min(fotoAtual, fotos.length - 1));
  }

  function renderizar() {
    const encontrado = animal.status === 'Encontrado';
    document.title = `${animal.name} | Missão Patinhas`;

    const situacao = document.getElementById('situacao-animal');
    situacao.textContent = encontrado ? 'ENCONTRADO' : 'PERDIDO';
    situacao.classList.toggle('encontrado', encontrado);

    document.getElementById('nome-animal').textContent = animal.name;
    const descricao = document.getElementById('descricao-animal');
    descricao.textContent = animal.characteristics || 'Sem características informadas.';

    document.getElementById('especie-animal').textContent = animal.species;
    document.getElementById('regiao-animal').textContent =
      animal.region || 'Não informada';
    document.getElementById('local-animal').textContent = [
      [animal.street, animal.neighborhood].filter(Boolean).join(', '),
      animal.cep ? `CEP ${animal.cep}` : '',
      animal.reference,
    ]
      .filter(Boolean)
      .join(' · ');
    document.getElementById('data-animal').textContent = Patinhas.formatarData(animal.date);
    document.getElementById('telefone-animal').textContent =
      animal.phone || 'Não informado';

    const contato = document.getElementById('botao-contato');
    const whatsapp = Patinhas.linkWhatsapp(animal.phone, animal.name);
    contato.hidden = !whatsapp;
    if (whatsapp) contato.href = whatsapp;

    const dono = Patinhas.podeEditar(animal);
    acoesDono.hidden = !dono;
    if (dono) {
      document.getElementById('botao-editar').href =
        `./cadastro_animal.html?id=${encodeURIComponent(animal.id)}`;
      botaoSituacao.querySelector('span').textContent = encontrado
        ? 'Marcar como perdido'
        : 'Marcar como encontrado';
      botaoSituacao.querySelector('i').className = encontrado
        ? 'fa-solid fa-magnifying-glass'
        : 'fa-solid fa-circle-check';
    }

    renderizarGaleria();
  }

  if (!animal) {
    ficha.hidden = true;
    vazio.hidden = false;
    return;
  }

  ficha.hidden = false;
  renderizar();

  setaAnterior.addEventListener('click', () => mostrarFoto(fotoAtual - 1));
  setaProxima.addEventListener('click', () => mostrarFoto(fotoAtual + 1));
  miniaturas.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-foto]');
    if (botao) mostrarFoto(Number(botao.dataset.foto));
  });

  document.addEventListener('keydown', (evento) => {
    if (document.querySelector('.modal-patinhas') || animal.images.length < 2) return;
    if (evento.target.closest('input, textarea, select')) return;
    if (evento.key === 'ArrowLeft') mostrarFoto(fotoAtual - 1);
    if (evento.key === 'ArrowRight') mostrarFoto(fotoAtual + 1);
  });

  botaoSituacao.addEventListener('click', () => {
    if (!Patinhas.podeEditar(animal)) return;
    try {
      animal = Patinhas.salvar({
        ...animal,
        status: animal.status === 'Encontrado' ? 'Perdido' : 'Encontrado',
      });
      renderizar();
      Patinhas.avisar(
        animal.status === 'Encontrado'
          ? 'Que notícia boa! Anúncio marcado como encontrado.'
          : 'Anúncio marcado como perdido.',
      );
    } catch (erro) {
      Patinhas.avisar(erro.message, 'erro');
    }
  });

  botaoApagar.addEventListener('click', async () => {
    if (!Patinhas.podeEditar(animal)) return;
    const confirmado = await Patinhas.confirmar(
      `O anúncio de ${animal.name} será apagado do mural. Isso não pode ser desfeito.`,
    );
    if (!confirmado) return;
    try {
      Patinhas.remover(animal.id);
      window.location.href = './mural.html?aviso=apagado';
    } catch (erro) {
      Patinhas.avisar(erro.message, 'erro');
    }
  });
})();
