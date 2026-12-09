const Patinhas = (() => {
  const CHAVE = 'patinhas:temp:cadastro-animal';
  const LIMITE_FOTOS = 4;
  const TAMANHO_MAXIMO = 5 * 1024 * 1024;

  const ESTADOS = {
    AC: 'Acre',
    AL: 'Alagoas',
    AP: 'Amapá',
    AM: 'Amazonas',
    BA: 'Bahia',
    CE: 'Ceará',
    DF: 'Distrito Federal',
    ES: 'Espírito Santo',
    GO: 'Goiás',
    MA: 'Maranhão',
    MT: 'Mato Grosso',
    MS: 'Mato Grosso do Sul',
    MG: 'Minas Gerais',
    PA: 'Pará',
    PB: 'Paraíba',
    PR: 'Paraná',
    PE: 'Pernambuco',
    PI: 'Piauí',
    RJ: 'Rio de Janeiro',
    RN: 'Rio Grande do Norte',
    RS: 'Rio Grande do Sul',
    RO: 'Rondônia',
    RR: 'Roraima',
    SC: 'Santa Catarina',
    SP: 'São Paulo',
    SE: 'Sergipe',
    TO: 'Tocantins',
  };

  const EXEMPLO = {
    id: 'exemplo-thor',
    name: 'Thor',
    status: 'Perdido',
    species: 'Cachorro',
    characteristics:
      'Vira-lata caramelo, muito dócil e brincalhão. Porte médio, pelagem caramelo com peito branco, usa coleira preta.',
    cep: '05433-000',
    street: 'Rua Fradique Coutinho',
    neighborhood: 'Vila Madalena',
    city: 'São Paulo',
    uf: 'SP',
    reference: 'Visto pela última vez no bairro Vila Madalena.',
    date: '2026-04-12',
    phone: '(11) 98765-4321',
    images: ['../assets/icons/image_thor.jpg'],
    owner: null,
    createdAt: '2026-04-12T12:00:00.000Z',
  };

  function gerarId() {
    if (window.crypto && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function montarRegiao(cidade, uf) {
    return [cidade, uf].filter(Boolean).join(' - ');
  }

  function normalizar(animal) {
    const fotos = Array.isArray(animal.images)
      ? animal.images.filter(Boolean)
      : animal.image
        ? [animal.image]
        : [];

    let cidade = animal.city || '';
    let uf = (animal.uf || '').toUpperCase();

    if (!cidade && animal.region) {
      const partes = String(animal.region).split('-');
      cidade = partes[0].trim();
      if (!uf && partes[1]) uf = partes[1].trim().toUpperCase();
    }

    return {
      id: animal.id || gerarId(),
      name: animal.name || 'Sem nome',
      status: animal.status === 'Encontrado' ? 'Encontrado' : 'Perdido',
      species: animal.species || 'Outro',
      characteristics: animal.characteristics || '',
      cep: animal.cep || '',
      street: animal.street || '',
      neighborhood: animal.neighborhood || '',
      city: cidade,
      uf,
      reference: animal.reference || '',
      region: montarRegiao(cidade, uf) || animal.region || '',
      date: animal.date || '',
      phone: animal.phone || '',
      images: fotos.slice(0, LIMITE_FOTOS),
      owner: animal.owner || null,
      createdAt: animal.createdAt || new Date().toISOString(),
      updatedAt: animal.updatedAt || animal.createdAt || '',
    };
  }

  function gravar(banco) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(banco));
    } catch (erro) {
      throw new Error(
        'Não há espaço suficiente no navegador. Tente usar menos fotos ou apagar anúncios antigos.',
      );
    }
  }

  function lerBanco() {
    try {
      const salvo = localStorage.getItem(CHAVE);
      if (salvo) {
        const banco = JSON.parse(salvo);
        return { animals: (banco.animals || []).map(normalizar) };
      }
    } catch (erro) {
      return { animals: [] };
    }

    const banco = { animals: [normalizar(EXEMPLO)] };
    try {
      gravar(banco);
    } catch (erro) {
      return banco;
    }
    return banco;
  }

  function listar() {
    return lerBanco().animals.sort((a, b) =>
      (b.createdAt || '').localeCompare(a.createdAt || ''),
    );
  }

  function buscar(id) {
    return lerBanco().animals.find((animal) => animal.id === id) || null;
  }

  function salvar(dados) {
    const banco = lerBanco();
    const agora = new Date().toISOString();
    const indice = dados.id
      ? banco.animals.findIndex((animal) => animal.id === dados.id)
      : -1;

    let animal;
    if (indice >= 0) {
      animal = normalizar({ ...banco.animals[indice], ...dados, updatedAt: agora });
      banco.animals[indice] = animal;
    } else {
      animal = normalizar({
        ...dados,
        id: gerarId(),
        owner: usuarioAtual(),
        createdAt: agora,
        updatedAt: agora,
      });
      banco.animals.push(animal);
    }

    gravar(banco);
    return animal;
  }

  function remover(id) {
    const banco = lerBanco();
    banco.animals = banco.animals.filter((animal) => animal.id !== id);
    gravar(banco);
  }

  function usuarioAtual() {
    return localStorage.getItem('usuarioLogado');
  }

  function estaLogado() {
    return Boolean(usuarioAtual());
  }

  function podeEditar(animal) {
    const usuario = usuarioAtual();
    return Boolean(usuario && animal && (!animal.owner || animal.owner === usuario));
  }

  function formatarData(data) {
    if (!data) return 'Não informada';
    const [ano, mes, dia] = data.split('-').map(Number);
    if (!ano || !mes || !dia) return data;
    return new Date(Date.UTC(ano, mes - 1, dia)).toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }

  function escapar(texto) {
    return String(texto ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function linkWhatsapp(telefone, nome) {
    let numero = String(telefone || '').replace(/\D/g, '');
    if (!numero) return '';
    if (numero.length <= 11) numero = `55${numero}`;
    const mensagem = encodeURIComponent(
      `Olá! Vi o anúncio ${nome ? `do(a) ${nome} ` : ''}no Missão Patinhas e gostaria de ajudar.`,
    );
    return `https://wa.me/${numero}?text=${mensagem}`;
  }

  function mascaraTelefone(valor) {
    const numero = valor.replace(/\D/g, '').slice(0, 11);
    if (numero.length <= 2) return numero ? `(${numero}` : '';
    if (numero.length <= 6) return `(${numero.slice(0, 2)}) ${numero.slice(2)}`;
    if (numero.length <= 10) {
      return `(${numero.slice(0, 2)}) ${numero.slice(2, 6)}-${numero.slice(6)}`;
    }
    return `(${numero.slice(0, 2)}) ${numero.slice(2, 7)}-${numero.slice(7)}`;
  }

  function mascaraCep(valor) {
    const numero = valor.replace(/\D/g, '').slice(0, 8);
    return numero.length > 5 ? `${numero.slice(0, 5)}-${numero.slice(5)}` : numero;
  }

  async function buscarJson(url) {
    const resposta = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
    return resposta.json();
  }

  async function consultarCep(cep) {
    const numero = cep.replace(/\D/g, '');
    if (numero.length !== 8) throw new Error('Digite um CEP com 8 números.');

    let dados = null;
    try {
      dados = await buscarJson(`https://viacep.com.br/ws/${numero}/json/`);
    } catch (erro) {
      dados = null;
    }

    if (dados && dados.erro) throw new Error('CEP não encontrado.');
    if (dados) {
      return {
        cep: mascaraCep(numero),
        street: dados.logradouro || '',
        neighborhood: dados.bairro || '',
        city: dados.localidade || '',
        uf: (dados.uf || '').toUpperCase(),
      };
    }

    const reserva = await buscarJson(`https://brasilapi.com.br/api/cep/v1/${numero}`);
    return {
      cep: mascaraCep(numero),
      street: reserva.street || '',
      neighborhood: reserva.neighborhood || '',
      city: reserva.city || '',
      uf: (reserva.state || '').toUpperCase(),
    };
  }

  function comprimirImagem(arquivo) {
    return new Promise((resolver, rejeitar) => {
      const leitor = new FileReader();
      leitor.onerror = () => rejeitar(new Error('Não foi possível ler a foto.'));
      leitor.onload = () => {
        const imagem = new Image();
        imagem.onerror = () => rejeitar(new Error('O arquivo não é uma imagem válida.'));
        imagem.onload = () => {
          const escala = Math.min(1, 1000 / Math.max(imagem.width, imagem.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(imagem.width * escala);
          canvas.height = Math.round(imagem.height * escala);
          canvas.getContext('2d').drawImage(imagem, 0, 0, canvas.width, canvas.height);
          resolver(canvas.toDataURL('image/jpeg', 0.72));
        };
        imagem.src = leitor.result;
      };
      leitor.readAsDataURL(arquivo);
    });
  }

  function avisar(mensagem, tipo = 'sucesso') {
    let aviso = document.querySelector('.aviso-patinhas');
    if (!aviso) {
      aviso = document.createElement('div');
      aviso.className = 'aviso-patinhas';
      aviso.setAttribute('role', 'status');
      aviso.setAttribute('aria-live', 'polite');
      document.body.appendChild(aviso);
    }
    aviso.textContent = mensagem;
    aviso.dataset.tipo = tipo;
    aviso.classList.add('visivel');
    clearTimeout(avisar.temporizador);
    avisar.temporizador = setTimeout(() => aviso.classList.remove('visivel'), 3500);
  }

  function confirmar(mensagem, textoBotao = 'Apagar') {
    return new Promise((resolver) => {
      const fundo = document.createElement('div');
      fundo.className = 'modal-patinhas';
      fundo.innerHTML = `
        <div class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
          <i class="fa-solid fa-triangle-exclamation modal-icone" aria-hidden="true"></i>
          <h2 id="modal-titulo">Tem certeza?</h2>
          <p>${escapar(mensagem)}</p>
          <div class="modal-botoes">
            <button type="button" class="botao-secundario" data-resposta="nao">Cancelar</button>
            <button type="button" class="botao-perigo" data-resposta="sim">${escapar(textoBotao)}</button>
          </div>
        </div>`;

      function fechar(resposta) {
        document.removeEventListener('keydown', teclado);
        fundo.remove();
        resolver(resposta);
      }

      function teclado(evento) {
        if (evento.key === 'Escape') fechar(false);
      }

      fundo.addEventListener('click', (evento) => {
        if (evento.target === fundo) fechar(false);
        const botao = evento.target.closest('[data-resposta]');
        if (botao) fechar(botao.dataset.resposta === 'sim');
      });
      document.addEventListener('keydown', teclado);
      document.body.appendChild(fundo);
      fundo.querySelector('[data-resposta="nao"]').focus();
    });
  }

  return {
    LIMITE_FOTOS,
    TAMANHO_MAXIMO,
    ESTADOS,
    listar,
    buscar,
    salvar,
    remover,
    usuarioAtual,
    estaLogado,
    podeEditar,
    formatarData,
    escapar,
    linkWhatsapp,
    mascaraTelefone,
    mascaraCep,
    consultarCep,
    comprimirImagem,
    avisar,
    confirmar,
  };
})();
