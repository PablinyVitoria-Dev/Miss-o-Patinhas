(() => {
  const parametros = new URLSearchParams(window.location.search);
  const idEdicao = parametros.get('id');

  if (!Patinhas.estaLogado()) {
    const voltar = `cadastro_animal.html${idEdicao ? `?id=${idEdicao}` : ''}`;
    window.location.replace(`./login.html?voltar=${encodeURIComponent(voltar)}`);
    return;
  }

  const form = document.getElementById('animal-form');
  const campoFoto = document.getElementById('photo');
  const cartaoFoto = document.getElementById('upload-card');
  const previa = document.getElementById('photo-preview');
  const textoFoto = cartaoFoto.querySelector('.upload-copy');
  const dicaFoto = cartaoFoto.querySelector('.upload-hint');
  const listaFotos = document.getElementById('lista-fotos');
  const contadorFotos = document.getElementById('contador-fotos');
  const erroFoto = document.getElementById('photo-error');
  const erroFormulario = document.getElementById('erro-formulario');
  const campoCep = document.getElementById('cep');
  const botaoCep = document.getElementById('buscar-cep');
  const statusCep = document.getElementById('status-cep');
  const campoUf = document.getElementById('uf');
  const campoCidade = document.getElementById('city');
  const campoData = document.getElementById('date');
  const campoTelefone = document.getElementById('phone');
  const botaoPublicar = document.getElementById('botao-publicar');

  let fotos = [];
  let ultimoCepBuscado = '';
  let animalEditado = null;

  Object.entries(Patinhas.ESTADOS).forEach(([sigla, nome]) => {
    campoUf.add(new Option(`${sigla} - ${nome}`, sigla));
  });

  const hoje = new Date();
  const hojeIso = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  campoData.max = hojeIso;


  function mostrarStatus(mensagem, tipo = '') {
    statusCep.textContent = mensagem;
    statusCep.dataset.tipo = tipo;
  }

  function preencherEndereco(endereco, sobrescrever = true) {
    const campos = ['cep', 'street', 'neighborhood', 'city', 'uf'];
    campos.forEach((nome) => {
      const valor = endereco[nome];
      if (!valor) return;
      const campo = form.elements[nome];
      if (sobrescrever || !campo.value) campo.value = valor;
    });
    ultimoCepBuscado = campoCep.value.replace(/\D/g, '');
  }

  async function buscarCep() {
    const numero = campoCep.value.replace(/\D/g, '');
    if (numero.length !== 8) {
      mostrarStatus('Digite um CEP com 8 números.', 'erro');
      return;
    }
    ultimoCepBuscado = numero;
    botaoCep.disabled = true;
    mostrarStatus('Buscando CEP...', 'carregando');

    try {
      const endereco = await Patinhas.consultarCep(numero);
      preencherEndereco(endereco);
      mostrarStatus('Endereço encontrado! Confira os campos abaixo.', 'sucesso');
    } catch (erro) {
      mostrarStatus(
        erro.message === 'CEP não encontrado.' || erro.message.startsWith('Digite')
          ? erro.message
          : 'Não foi possível buscar o CEP agora. Preencha o endereço manualmente.',
        'erro',
      );
    } finally {
      botaoCep.disabled = false;
    }
  }

  function renderizarFotos() {
    listaFotos.innerHTML = fotos
      .map(
        (foto, indice) => `
        <li class="item-foto${indice === 0 ? ' capa' : ''}">
          <img src="${Patinhas.escapar(foto)}" alt="Foto ${indice + 1} do animal" />
          ${indice === 0 ? '<span class="selo-capa">Capa</span>' : ''}
          <div class="acoes-foto">
            ${
              indice === 0
                ? ''
                : `<button type="button" data-acao="capa" data-indice="${indice}" aria-label="Usar foto ${indice + 1} como capa" title="Usar como capa"><i class="fa-solid fa-star"></i></button>`
            }
            <button type="button" data-acao="remover" data-indice="${indice}" aria-label="Remover foto ${indice + 1}" title="Remover foto"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </li>`,
      )
      .join('');

    contadorFotos.textContent = `${fotos.length} de ${Patinhas.LIMITE_FOTOS} fotos`;
    const cheio = fotos.length >= Patinhas.LIMITE_FOTOS;
    campoFoto.disabled = cheio;
    cartaoFoto.classList.toggle('cheio', cheio);

    if (fotos.length) {
      previa.src = fotos[0];
      previa.hidden = false;
      cartaoFoto.classList.add('has-photo');
      textoFoto.textContent = cheio ? 'Limite de 4 fotos atingido' : 'Adicionar mais fotos';
      dicaFoto.innerHTML = `${fotos.length} de ${Patinhas.LIMITE_FOTOS} fotos`;
    } else {
      previa.removeAttribute('src');
      previa.hidden = true;
      cartaoFoto.classList.remove('has-photo');
      textoFoto.textContent = 'Clique para adicionar fotos do animal';
      dicaFoto.innerHTML = 'JPG ou PNG · até 4 fotos<br />Máx. 5 MB cada';
    }
  }

  async function adicionarFotos() {
    erroFoto.textContent = '';
    const arquivos = Array.from(campoFoto.files || []);
    campoFoto.value = '';
    if (!arquivos.length) return;

    const erros = [];
    const vagas = Patinhas.LIMITE_FOTOS - fotos.length;
    if (arquivos.length > vagas) {
      erros.push(`Você pode adicionar no máximo ${Patinhas.LIMITE_FOTOS} fotos.`);
    }

    textoFoto.textContent = 'Preparando fotos...';
    for (const arquivo of arquivos.slice(0, Math.max(vagas, 0))) {
      if (!['image/jpeg', 'image/png'].includes(arquivo.type)) {
        erros.push(`${arquivo.name}: escolha uma imagem JPG ou PNG.`);
        continue;
      }
      if (arquivo.size > Patinhas.TAMANHO_MAXIMO) {
        erros.push(`${arquivo.name}: a foto deve ter no máximo 5 MB.`);
        continue;
      }
      try {
        fotos.push(await Patinhas.comprimirImagem(arquivo));
      } catch (erro) {
        erros.push(`${arquivo.name}: ${erro.message}`);
      }
    }

    erroFoto.textContent = erros.join(' ');
    renderizarFotos();
  }

  function carregarAnimal(animal) {
    animalEditado = animal;
    document.title = `Editar ${animal.name} · Missão Patinhas`;
    document.getElementById('titulo-cadastro').textContent = 'Editar animal';
    document.getElementById('subtitulo-cadastro').textContent =
      'Atualize as informações, troque as fotos ou ajuste o endereço.';
    document.getElementById('texto-publicar').textContent = 'Salvar alterações';
    document.getElementById('cancelar').href = `./detalhes_animal.html?id=${encodeURIComponent(animal.id)}`;

    [
      'name',
      'status',
      'species',
      'characteristics',
      'cep',
      'street',
      'neighborhood',
      'city',
      'uf',
      'reference',
      'date',
      'phone',
    ].forEach((nome) => {
      if (form.elements[nome]) form.elements[nome].value = animal[nome] || '';
    });
    ultimoCepBuscado = (animal.cep || '').replace(/\D/g, '');

    fotos = [...animal.images];
    renderizarFotos();

  }

  function validar() {
    erroFormulario.textContent = '';
    form.querySelectorAll('.invalido').forEach((campo) => campo.classList.remove('invalido'));

    const problemas = [];
    const marcarInvalido = (campo, mensagem) => {
      campo.classList.add('invalido');
      problemas.push({ campo, mensagem });
    };

    if (!form.elements.name.value.trim()) marcarInvalido(form.elements.name, 'Informe o nome do animal.');
    if (!campoCidade.value.trim()) marcarInvalido(campoCidade, 'Informe a cidade.');
    if (!campoUf.value) marcarInvalido(campoUf, 'Escolha o estado.');
    if (!campoData.value) marcarInvalido(campoData, 'Informe a data.');
    else if (campoData.value > hojeIso) marcarInvalido(campoData, 'A data não pode estar no futuro.');
    if (campoTelefone.value.replace(/\D/g, '').length < 10) {
      marcarInvalido(campoTelefone, 'Informe um telefone com DDD.');
    }

    if (problemas.length) {
      erroFormulario.textContent = problemas.map((p) => p.mensagem).join(' ');
      problemas[0].campo.focus();
      return false;
    }
    return true;
  }

  function enviar(evento) {
    evento.preventDefault();
    if (!validar()) return;

    const dados = {
      name: form.elements.name.value.trim(),
      status: form.elements.status.value,
      species: form.elements.species.value,
      characteristics: form.elements.characteristics.value.trim(),
      cep: campoCep.value.trim(),
      street: form.elements.street.value.trim(),
      neighborhood: form.elements.neighborhood.value.trim(),
      city: campoCidade.value.trim(),
      uf: campoUf.value,
      reference: form.elements.reference.value.trim(),
      date: campoData.value,
      phone: campoTelefone.value.trim(),
      images: fotos,
    };
    if (animalEditado) dados.id = animalEditado.id;

    botaoPublicar.disabled = true;
    try {
      const animal = Patinhas.salvar(dados);
      const aviso = animalEditado ? 'editado' : 'publicado';
      window.location.href = `./mural.html?aviso=${aviso}&destaque=${encodeURIComponent(animal.id)}`;
    } catch (erro) {
      erroFormulario.textContent = erro.message;
      botaoPublicar.disabled = false;
    }
  }

  campoCep.addEventListener('input', () => {
    campoCep.value = Patinhas.mascaraCep(campoCep.value);
    const numero = campoCep.value.replace(/\D/g, '');
    if (numero.length === 8 && numero !== ultimoCepBuscado) buscarCep();
  });
  campoCep.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
      evento.preventDefault();
      buscarCep();
    }
  });
  botaoCep.addEventListener('click', buscarCep);

  campoTelefone.addEventListener('input', () => {
    campoTelefone.value = Patinhas.mascaraTelefone(campoTelefone.value);
  });

  listaFotos.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-acao]');
    if (!botao) return;
    const indice = Number(botao.dataset.indice);
    if (botao.dataset.acao === 'remover') {
      fotos.splice(indice, 1);
    } else if (botao.dataset.acao === 'capa') {
      const [foto] = fotos.splice(indice, 1);
      fotos.unshift(foto);
    }
    erroFoto.textContent = '';
    renderizarFotos();
  });

  campoFoto.addEventListener('change', adicionarFotos);
  form.addEventListener('submit', enviar);

  if (idEdicao) {
    const animal = Patinhas.buscar(idEdicao);
    if (!animal || !Patinhas.podeEditar(animal)) {
      window.location.replace('./mural.html?aviso=sem-permissao');
      return;
    }
    carregarAnimal(animal);
  } else {
    campoData.value = hojeIso;
    renderizarFotos();
  }
})();
