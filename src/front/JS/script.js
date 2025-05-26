document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formPerfil');
  const nome = document.getElementById('inputNome');
  const email = document.getElementById('inputEmail');
  const btnExcluir = document.getElementById('btnExcluir');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!nome.value.trim() || !email.value.trim()) {
      mostrarErro('Por favor, preencha todos os campos.', !nome.value.trim() ? nome : email);
      return;
    }

    if (!validarEmail(email.value.trim())) {
      mostrarErro('E-mail inválido.', email);
      return;
    }

    alert('Alterações salvas com sucesso!');
  });

  btnExcluir.addEventListener('click', () => {
    if (confirm('Tem certeza que deseja excluir sua conta? Essa ação é irreversível.')) {
      alert('Conta excluída!');
    }
  });

  function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function mostrarErro(mensagem, campo) {
    alert(mensagem);
    campo?.focus();
  }
});
