// Função para validar email
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Serviço de autenticação
const AuthService = {
    isLoggedIn: () => {
        return localStorage.getItem('usuarioLogado') !== null || sessionStorage.getItem('usuarioLogado') !== null;
    },
    getCurrentUser: () => {
        const user = localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado');
        return user ? JSON.parse(user) : null;
    },
    login: (userData, remember) => {
        if (remember) {
            localStorage.setItem('usuarioLogado', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('usuarioLogado', JSON.stringify(userData));
        }
    },
    logout: () => {
        localStorage.removeItem('usuarioLogado');
        sessionStorage.removeItem('usuarioLogado');
    }
};

// Verifica se já está logado
if (AuthService.isLoggedIn()) {
    window.location.href = 'pesquisar_jogo.html';
}

// Configura o formulário de login
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('#FundoClaro');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('exampleInputEmail1').value.trim();
        const senha = document.getElementById('exampleInputPassword1').value;
        const permanecerLogado = document.getElementById('exampleCheck1').checked;

        if (!email || !senha) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        if (!validarEmail(email)) {
            alert('Por favor, insira um e-mail válido.');
            return;
        }

        // Busca o usuário no backend
        fetch('http://localhost:8080/usuarios')
            .then(response => response.json())
            .then(usuarios => {
                const usuario = usuarios.find(u => u.email === email && u.senha === senha);

                if (usuario) {
                    AuthService.login(usuario, permanecerLogado);
                    alert('Login realizado com sucesso!');
                    window.location.href = 'pesquisar_jogo.html';
                } else {
                    alert('E-mail ou senha incorretos.');
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                alert('Erro ao tentar fazer login. Tente novamente mais tarde.');
            });
    });
});