document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const emailInput = document.getElementById('email');
  const senhaInput = document.getElementById('senha');
  const btnLogin = document.querySelector('.login');

  // Defina aqui o e-mail e a senha que você quer usar para entrar
  const EMAIL_CORRETO = 'missao.patinhas@gmail.com';
  const SENHA_CORRETA = '123456';

  // 1. Botão de mostrar/ocultar senha
  const senhaWrapper = senhaInput.parentElement;
  const toggleSenhaBtn = document.createElement('i');
  toggleSenhaBtn.className = 'bx bx-show';
  toggleSenhaBtn.style.cursor = 'pointer';
  toggleSenhaBtn.setAttribute('aria-label', 'Mostrar senha');
  senhaWrapper.appendChild(toggleSenhaBtn);

  toggleSenhaBtn.addEventListener('click', () => {
    const isPassword = senhaInput.type === 'password';
    senhaInput.type = isPassword ? 'text' : 'password';
    toggleSenhaBtn.className = isPassword ? 'bx bx-hide' : 'bx bx-show';
  });

  // 2. Mensagem de feedback (erro ou sucesso)
  const feedbackEl = document.createElement('p');
  feedbackEl.setAttribute('role', 'alert');
  feedbackEl.style.fontSize = '0.875rem';
  feedbackEl.style.marginTop = '8px';
  feedbackEl.style.textAlign = 'center';
  feedbackEl.style.display = 'none';
  form.insertBefore(feedbackEl, btnLogin);

  function mostrarMensagem(texto, tipo = 'erro') {
    feedbackEl.textContent = texto;
    feedbackEl.style.color = tipo === 'erro' ? '#d93025' : '#188038';
    feedbackEl.style.display = 'block';
  }

  function limparMensagem() {
    feedbackEl.textContent = '';
    feedbackEl.style.display = 'none';
  }

  emailInput.addEventListener('input', limparMensagem);
  senhaInput.addEventListener('input', limparMensagem);

  // 3. Envio do formulário conferindo com os valores definidos acima
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    limparMensagem();

    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    if (email === EMAIL_CORRETO && senha === SENHA_CORRETA) {
      localStorage.setItem('usuarioLogado', JSON.stringify({ email }));
      mostrarMensagem('Login feito com sucesso! Redirecionando...', 'sucesso');

      setTimeout(() => {
        window.location.href = './inicio.html'; 
      }, 1000);
    } else {
      mostrarMensagem('E-mail ou senha incorretos.');
    }
  });
});
