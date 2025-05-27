// função validar email
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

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

// Redirecionar se já estiver logado
if (AuthService.isLoggedIn()) {
    window.location.href = 'home.html';
}

document.addEventListener('DOMContentLoaded', function() {
    // Configurar partículas
    setupParticles();

    // Manipular formulário de login
    const loginForm = document.getElementById('FundoClaro');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Obter elementos diretamente
            const emailEl = document.getElementById('login-email');
            const passwordEl = document.getElementById('login-password');
            const rememberEl = document.getElementById('remember-me');
            
            // Valores dos campos
            const email = emailEl.value.trim();
            const senha = passwordEl.value;
            const permanecerLogado = rememberEl.checked;

            // Elementos de erro
            const emailError = document.getElementById('login-email-error');
            const passwordError = document.getElementById('login-password-error');

            // Resetar erros
            emailError.textContent = '';
            passwordError.textContent = '';

            // Validação básica
            let valid = true;

            if (!email) {
                emailError.textContent = 'Por favor, preencha o e-mail.';
                valid = false;
            } else if (!validarEmail(email)) {
                emailError.textContent = 'Por favor, insira um e-mail válido.';
                valid = false;
            }

            if (!senha) {
                passwordError.textContent = 'Por favor, preencha a senha.';
                valid = false;
            }

            if (!valid) return;

            try {
                const response = await fetch('http://localhost:8080/usuarios');
                if (!response.ok) throw new Error('Erro na rede');
                
                const usuarios = await response.json();
                const usuario = usuarios.find(u => u.email === email && u.senha === senha);

                if (usuario) {
                    AuthService.login(usuario, permanecerLogado);
                    window.location.href = 'home.html';
                } else {
                    passwordError.textContent = 'Credenciais inválidas. Tente novamente.';
                }
            } catch (error) {
                console.error('Erro:', error);
                passwordError.textContent = 'Erro ao conectar ao servidor. Tente novamente mais tarde.';
            }
        });
    }

    // Toggle de senha
    document.querySelectorAll('.toggle-password').forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.closest('.input-container').querySelector('input');
            input.type = input.type === 'password' ? 'text' : 'password';
            this.classList.toggle('visible');
        });
    });
});

/**
 * Sistema de partículas
 */
export function setupParticles() {
  const particlesContainer = document.getElementById('particles');
  const particles = [];
  const particleCount = 50;
  
  // Classe da particula
  class Particle {
    constructor() {
      this.element = document.createElement('div');
      this.size = Math.random() * 3 + 1; // Tamanho entre 1px and 4px
      this.color = getRandomColor();
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * window.innerHeight;
      this.speedX = Math.random() * 0.5 - 0.25; // Velocidade entre -0.25 and 0.25
      this.speedY = Math.random() * 0.5 - 0.25;
      this.opacity = Math.random() * 0.5 + 0.3; // Opacidade entre 0.3 and 0.8
      
      // Set de styles
      this.element.style.position = 'absolute';
      this.element.style.width = `${this.size}px`;
      this.element.style.height = `${this.size}px`;
      this.element.style.backgroundColor = this.color;
      this.element.style.borderRadius = '50%';
      this.element.style.opacity = this.opacity;
      this.element.style.left = `${this.x}px`;
      this.element.style.top = `${this.y}px`;
      this.element.style.boxShadow = `0 0 ${this.size * 2}px ${this.color}`;
      
      particlesContainer.appendChild(this.element);
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if (this.x < 0 || this.x > window.innerWidth) {
        this.speedX = -this.speedX;
      }
      
      if (this.y < 0 || this.y > window.innerHeight) {
        this.speedY = -this.speedY;
      }
      
      // Atualizar posição
      this.element.style.left = `${this.x}px`;
      this.element.style.top = `${this.y}px`;
    }
  }
  
  // Gerar cores aletórias
  function getRandomColor() {
    const colors = [
      '#7C3AED', // primaria
      '#10B981', // secundaria
      '#F43F5E', // accent
      '#6D28D9', // primaria escura
      '#059669'  // secundaria escura
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  
  // Cria partículas
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  // Loop de animações
  function animate() {
    particles.forEach(particle => particle.update());
    requestAnimationFrame(animate);
  }
  
  // Começa a animação
  animate();
  
  window.addEventListener('resize', () => {
    particles.forEach(particle => {
      if (particle.x > window.innerWidth) {
        particle.x = window.innerWidth - 10;
      }
      if (particle.y > window.innerHeight) {
        particle.y = window.innerHeight - 10;
      }
    });
  });
}