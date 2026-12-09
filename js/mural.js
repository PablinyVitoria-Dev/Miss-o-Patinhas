(() => {
  const POR_PAGINA = 8;
  const MENSAGENS = {
    publicado: ['Animal publicado no mural!', 'sucesso'],
    editado: ['Alterações salvas com sucesso!', 'sucesso'],
    apagado: ['Anúncio apagado.', 'sucesso'],
    'sem-permissao': ['Você só pode editar os anúncios que você publicou.', 'erro'],
  };

  const lista = document.getElementById('lista-animais');
  const paginacao = document.getElementById('paginacao');
  const resumo = document.getElementById('resumo-mural');
  const filtroRegiao = document.getElementById('filtro-regiao');
  const filtroSituacao = document.getElementById('filtro-situacao');
  const filtroEspecie = document.getElementById('filtro-especie');
  const filtroBusca = document.getElementById('filtro-busca');
  const botaoLimpar = document.getElementById('limpar-filtros');

  const parametros = new URLSearchParams(window.location.search);
  let paginaAtual = Math.max(1, Number(parametros.get('pagina')) || 1);
  let destaque = parametros.get('destaque');
  const aviso = parametros.get('aviso');


  function normalizarTexto(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();
  }

  function montarOpcoesRegiao() {
    const animais = Patinhas.listar();
    const estados = [...new Set(animais.map((a) => a.uf).filter(Boolean))].sort();
    const cidades = [
      ...new Map(
        animais
          .filter((a) => a.city && a.uf)
          .map((a) => [`${a.city}|${a.uf}`, `${a.city} - ${a.uf}`]),
      ),
    ].sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'));

    const valorAtual = filtroRegiao.value || parametros.get('regiao') || '';
    filtroRegiao.innerHTML = '<option value="">Todas as regiões</option>';

    if (estados.length) {
      const grupo = document.createElement('optgroup');
      grupo.label = 'Estados';
      estados.forEach((uf) =>
        grupo.appendChild(new Option(Patinhas.ESTADOS[uf] || uf, `uf:${uf}`)),
      );
      filtroRegiao.appendChild(grupo);
    }
    if (cidades.length) {
      const grupo = document.createElement('optgroup');
      grupo.label = 'Cidades';
      cidades.forEach(([valor, texto]) => grupo.appendChild(new Option(texto, `cidade:${valor}`)));
      filtroRegiao.appendChild(grupo);
    }

    filtroRegiao.value = valorAtual;
    if (filtroRegiao.value !== valorAtual) filtroRegiao.value = '';
  }

  function filtrosAtivos() {
    return Boolean(
      filtroRegiao.value || filtroSituacao.value || filtroEspecie.value || filtroBusca.value.trim(),
    );
  }

  function animaisFiltrados() {
    const busca = normalizarTexto(filtroBusca.value.trim());
    const [tipoRegiao, valorRegiao] = filtroRegiao.value.split(':');

    return Patinhas.listar().filter((animal) => {
      if (filtroSituacao.value && animal.status !== filtroSituacao.value) return false;
      if (filtroEspecie.value && animal.species !== filtroEspecie.value) return false;
      if (tipoRegiao === 'uf' && animal.uf !== valorRegiao) return false;
      if (tipoRegiao === 'cidade' && `${animal.city}|${animal.uf}` !== valorRegiao) return false;
      if (busca) {
        const texto = normalizarTexto(
          [
            animal.name,
            animal.neighborhood,
            animal.city,
            animal.uf,
            animal.street,
            animal.characteristics,
            animal.reference,
          ].join(' '),
        );
        if (!texto.includes(busca)) return false;
      }
      return true;
    });
  }

  function atualizarUrl() {
    const novos = new URLSearchParams();
    if (filtroRegiao.value) novos.set('regiao', filtroRegiao.value);
    if (filtroSituacao.value) novos.set('situacao', filtroSituacao.value);
    if (filtroEspecie.value) novos.set('especie', filtroEspecie.value);
    if (filtroBusca.value.trim()) novos.set('busca', filtroBusca.value.trim());
    if (paginaAtual > 1) novos.set('pagina', paginaAtual);
    const consulta = novos.toString();
    history.replaceState(null, '', `${window.location.pathname}${consulta ? `?${consulta}` : ''}`);
  }

  function localTexto(animal) {
    return [animal.neighborhood, animal.region].filter(Boolean).join(', ') || 'Local não informado';
  }

  function cartaoNovo() {
    return `
      <a class="enviarFoto cartaoNovo" href="./cadastro_animal.html">
        <i class="fa-solid fa-camera iconeNovo" aria-hidden="true"></i>
        <p>Cadastrar um<br />animal no mural</p>
        <small>Perdeu ou encontrou um bichinho?<br />Publique aqui</small>
      </a>`;
  }

  function cartaoAnimal(animal) {
    const id = encodeURIComponent(animal.id);
    const link = `./detalhes_animal.html?id=${id}`;
    const nome = Patinhas.escapar(animal.name);
    const encontrado = animal.status === 'Encontrado';
    const foto = animal.images[0]
      ? `<img src="${Patinhas.escapar(animal.images[0])}" alt="Foto de ${nome}" loading="lazy" />`
      : '<span class="semFoto"><i class="fa-solid fa-paw" aria-hidden="true"></i>Sem foto</span>';
    const qtdFotos =
      animal.images.length > 1
        ? `<span class="qtdFotos"><i class="fa-solid fa-images" aria-hidden="true"></i> ${animal.images.length}</span>`
        : '';
    const acoes = Patinhas.podeEditar(animal)
      ? `
        <a class="botaoIcone" href="./cadastro_animal.html?id=${id}" aria-label="Editar ${nome}" title="Editar">
          <i class="fa-solid fa-pen" aria-hidden="true"></i>
        </a>
        <button type="button" class="botaoIcone perigo" data-apagar="${Patinhas.escapar(animal.id)}" aria-label="Apagar ${nome}" title="Apagar">
          <i class="fa-solid fa-trash" aria-hidden="true"></i>
        </button>`
      : '';

    return `
      <article class="cartaoAnimal${animal.id === destaque ? ' destaque' : ''}" data-id="${Patinhas.escapar(animal.id)}">
        <a class="fotoCartao" href="${link}" tabindex="-1" aria-hidden="true">
          ${foto}
          <span class="seloSituacao ${encontrado ? 'encontrado' : 'perdido'}">${encontrado ? 'Encontrado' : 'Perdido'}</span>
          ${qtdFotos}
        </a>
        <div class="corpoCartao">
          <h3><a href="${link}">${nome}</a></h3>
          <p><i class="fa-solid fa-paw" aria-hidden="true"></i>${Patinhas.escapar(animal.species)}</p>
          <p><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${Patinhas.escapar(localTexto(animal))}</p>
          <p><i class="fa-solid fa-calendar" aria-hidden="true"></i>${Patinhas.escapar(Patinhas.formatarData(animal.date))}</p>
        </div>
        <div class="rodapeCartao">
          <a class="verDetalhes" href="${link}">Ver detalhes</a>
          ${acoes}
        </div>
      </article>`;
  }

  function renderizarPaginacao(totalPaginas) {
    if (totalPaginas <= 1) {
      paginacao.innerHTML = '';
      paginacao.hidden = true;
      return;
    }
    paginacao.hidden = false;
    let html = `<button type="button" class="btnPagina" data-pagina="${paginaAtual - 1}" aria-label="Página anterior" ${paginaAtual === 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-left"></i></button>`;
    for (let pagina = 1; pagina <= totalPaginas; pagina += 1) {
      html += `<button type="button" class="numeroPagina${pagina === paginaAtual ? ' atual' : ''}" data-pagina="${pagina}" ${pagina === paginaAtual ? 'aria-current="page"' : ''}>${pagina}</button>`;
    }
    html += `<button type="button" class="btnPagina" data-pagina="${paginaAtual + 1}" aria-label="Próxima página" ${paginaAtual === totalPaginas ? 'disabled' : ''}><i class="fa-solid fa-chevron-right"></i></button>`;
    paginacao.innerHTML = html;
  }

  function renderizar() {
    const animais = animaisFiltrados();
    const totalPaginas = Math.max(1, Math.ceil(animais.length / POR_PAGINA));

    if (destaque) {
      const posicao = animais.findIndex((a) => a.id === destaque);
      if (posicao >= 0) paginaAtual = Math.floor(posicao / POR_PAGINA) + 1;
    }
    paginaAtual = Math.min(paginaAtual, totalPaginas);

    const inicio = (paginaAtual - 1) * POR_PAGINA;
    const daPagina = animais.slice(inicio, inicio + POR_PAGINA);

    let html = paginaAtual === 1 ? cartaoNovo() : '';
    if (daPagina.length) {
      html += daPagina.map(cartaoAnimal).join('');
    } else {
      html += `
        <div class="muralVazio">
          <i class="fa-solid fa-paw" aria-hidden="true"></i>
          <p>${filtrosAtivos() ? 'Nenhum animal encontrado com esses filtros.' : 'Ainda não há animais no mural.'}</p>
          ${filtrosAtivos() ? '<button type="button" class="botaoLimpar" data-limpar>Limpar filtros</button>' : ''}
        </div>`;
    }
    lista.innerHTML = html;

    const total = animais.length;
    resumo.textContent = `${total} ${total === 1 ? 'animal encontrado' : 'animais encontrados'}`;
    botaoLimpar.hidden = !filtrosAtivos();

    renderizarPaginacao(totalPaginas);
    atualizarUrl();

    if (destaque) {
      const cartao = lista.querySelector('.cartaoAnimal.destaque');
      if (cartao) cartao.scrollIntoView({ behavior: 'smooth', block: 'center' });
      destaque = null;
    }
  }

  function limparFiltros() {
    filtroRegiao.value = '';
    filtroSituacao.value = '';
    filtroEspecie.value = '';
    filtroBusca.value = '';
    paginaAtual = 1;
    renderizar();
  }

  montarOpcoesRegiao();
  filtroSituacao.value = parametros.get('situacao') || '';
  filtroEspecie.value = parametros.get('especie') || '';
  filtroBusca.value = parametros.get('busca') || '';

  [filtroRegiao, filtroSituacao, filtroEspecie].forEach((filtro) =>
    filtro.addEventListener('change', () => {
      paginaAtual = 1;
      renderizar();
    }),
  );

  let esperaBusca;
  filtroBusca.addEventListener('input', () => {
    clearTimeout(esperaBusca);
    esperaBusca = setTimeout(() => {
      paginaAtual = 1;
      renderizar();
    }, 250);
  });

  botaoLimpar.addEventListener('click', limparFiltros);

  paginacao.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-pagina]');
    if (!botao || botao.disabled) return;
    paginaAtual = Number(botao.dataset.pagina);
    renderizar();
    document.getElementById('filtros').scrollIntoView({ behavior: 'smooth' });
  });

  lista.addEventListener('click', async (evento) => {
    if (evento.target.closest('[data-limpar]')) {
      limparFiltros();
      return;
    }
    const botao = evento.target.closest('[data-apagar]');
    if (!botao) return;
    const animal = Patinhas.buscar(botao.dataset.apagar);
    if (!animal || !Patinhas.podeEditar(animal)) return;

    const confirmado = await Patinhas.confirmar(
      `O anúncio de ${animal.name} será apagado do mural. Isso não pode ser desfeito.`,
    );
    if (!confirmado) return;

    try {
      Patinhas.remover(animal.id);
      montarOpcoesRegiao();
      renderizar();
      Patinhas.avisar(MENSAGENS.apagado[0]);
    } catch (erro) {
      Patinhas.avisar(erro.message, 'erro');
    }
  });

  renderizar();

  if (aviso && MENSAGENS[aviso]) Patinhas.avisar(...MENSAGENS[aviso]);
})();
