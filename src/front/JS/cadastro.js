// função validar email
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Sistema de partículas
 */
function setupParticles() {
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

document.addEventListener('DOMContentLoaded', function() {
    // Configurar partículas
    setupParticles();

    const form = document.getElementById('formCadastro');
  
    form.addEventListener('submit', function(e) {
        e.preventDefault();
  
        const nome = document.getElementById('inputNome').value.trim();
        const email = document.getElementById('inputEmail').value.trim();
        const senha = document.getElementById('inputSenha').value;
        const confirmarSenha = document.getElementById('inputConfirmarSenha').value;
        
        // Elementos de erro
        const nomeError = document.getElementById('nome-error');
        const emailError = document.getElementById('email-error');
        const senhaError = document.getElementById('senha-error');
        const confirmarSenhaError = document.getElementById('confirmar-senha-error');
        
        // Resetar erros
        nomeError.textContent = '';
        emailError.textContent = '';
        senhaError.textContent = '';
        confirmarSenhaError.textContent = '';
        
        // Validação
        let valid = true;
        
        if (!nome) {
            nomeError.textContent = 'Por favor, preencha o nickname.';
            valid = false;
        }
        
        if (!email) {
            emailError.textContent = 'Por favor, preencha o e-mail.';
            valid = false;
        } else if (!validarEmail(email)) {
            emailError.textContent = 'Por favor, insira um e-mail válido.';
            valid = false;
        }
        
        if (!senha) {
            senhaError.textContent = 'Por favor, preencha a senha.';
            valid = false;
        } else if (senha.length < 6) {
            senhaError.textContent = 'A senha deve ter pelo menos 6 caracteres.';
            valid = false;
        }
        
        if (!confirmarSenha) {
            confirmarSenhaError.textContent = 'Por favor, confirme sua senha.';
            valid = false;
        } else if (senha !== confirmarSenha) {
            confirmarSenhaError.textContent = 'As senhas não coincidem.';
            valid = false;
        }
        
        if (!valid) return;
  
        fetch('http://localhost:8080/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                senha: senha,
                foto: ""
            })
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { 
                    throw new Error(err.message || 'Erro desconhecido no servidor');
                }).catch(() => {
                    throw new Error(`Erro HTTP: ${response.status}`);
                });
            }
            return response.json();
        })
        .then(data => {
            // Mostrar notificação de sucesso
            showNotification('success', 'Cadastro realizado com sucesso!');
            
            // Redirecionar após 2 segundos
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        })
        .catch(error => {
            console.error('Erro:', error);
            if (error.message.includes("email")) {
                emailError.textContent = 'Este e-mail já está cadastrado.';
            } else if (error.message.includes("400")) {
                showNotification('error', 'Dados inválidos enviados ao servidor.');
            } else {
                showNotification('error', 'Erro ao cadastrar usuário: ' + error.message);
            }
        });
    });
    
    // Toggle de senha
    document.querySelectorAll('.toggle-password').forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.closest('.input-container').querySelector('input');
            input.type = input.type === 'password' ? 'text' : 'password';
            this.classList.toggle('visible');
        });
    });
    
    // Função para mostrar notificação
    function showNotification(type, message) {
        const notification = document.getElementById('notification');
        const notificationIcon = notification.querySelector('.notification-icon');
        const notificationMessage = notification.querySelector('.notification-message');
        
        notification.className = 'notification show ' + type;
        notificationMessage.textContent = message;
        
        // Ícone baseado no tipo
        let iconSvg = '';
        if (type === 'success') {
            iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
        } else {
            iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
        }
        
        notificationIcon.innerHTML = iconSvg;
        
        // Fechar automaticamente após 5 segundos
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
        
        // Fechar ao clicar no botão
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});