
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formPerfil');
  const nome = document.getElementById('inputNome');
  const email = document.getElementById('inputEmail');
  const btnExcluir = document.getElementById('btnExcluir');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!nome.value.trim() || !email.value.trim()) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    if (!validarEmail(email.value.trim())) {
      alert('E-mail inválido.');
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
});
