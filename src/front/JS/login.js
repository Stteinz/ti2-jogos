document.addEventListener('DOMContentLoaded', function () {
  const loginForm = document.querySelector('#FundoClaro');

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    // Validação básica
    if (!email || !senha) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    if (!validarEmail(email)) {
      alert('Por favor, insira um e-mail válido.');
      return;
    }

    // Requisição para verificar login
    fetch('http://localhost:8080/usuarios')
      .then(response => response.json())
      .then(usuarios => {
        const usuario = usuarios.find(u => u.email === email && u.senha === senha);

        if (usuario) {
          sessionStorage.setItem('usuarioLogado', JSON.stringify(usuario));
          alert('Login realizado com sucesso!');
          window.location.href = 'perfil.html';
        } else {
          alert('E-mail ou senha incorretos.');
        }
      })
      .catch(error => {
        console.error('Erro:', error);
        alert('Erro ao tentar fazer login. Tente novamente mais tarde.');
      });
  });

  function validarEmail(email) {
    const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return re.test(email);
  }

  const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
  if (usuarioLogado) {
    window.location.href = 'perfil.html';
  }
});
