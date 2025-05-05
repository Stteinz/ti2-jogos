document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formCadastro');
  
    form.addEventListener('submit', function(e) {
        e.preventDefault();
  
        const nome = document.getElementById('inputNome').value.trim();
        const email = document.getElementById('inputEmail').value.trim();
        const senha = document.getElementById('inputSenha').value;
        const confirmarSenha = document.getElementById('inputConfirmarSenha').value;
  
        // Validações
        if (!nome || !email || !senha || !confirmarSenha) {
            alert('Preencha todos os campos.');
            return;
        }
  
        if (!validarEmail(email)) {
            alert('Por favor, insira um email válido.');
            return;
        }
  
        if (senha.length < 6) {
            alert('A senha deve ter pelo menos 6 caracteres.');
            return;
        }
  
        if (senha !== confirmarSenha) {
            alert('As senhas não coincidem.');
            return;
        }
  
        // Enviar para o backend
        fetch('http://localhost:8080/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                senha: senha,
                foto: "" // Campo foto é obrigatório na entidade, mas pode ser vazio
            })
        })
        .then(response => {
            if (!response.ok) {
                // Tenta extrair a mensagem de erro do JSON da resposta
                return response.json().then(err => { 
                    throw new Error(err.message || 'Erro desconhecido no servidor');
                }).catch(() => {
                    throw new Error(`Erro HTTP: ${response.status}`);
                });
            }
            return response.json();
        })
        .then(data => {
            alert('Cadastro realizado com sucesso!');
            window.location.href = 'login.html';
        })
        .catch(error => {
            console.error('Erro:', error);
            
            // Mensagens mais amigáveis para erros comuns
            if (error.message.includes("email")) {
                alert('Este e-mail já está cadastrado.');
            } else if (error.message.includes("400")) {
                alert('Dados inválidos enviados ao servidor.');
            } else {
                alert('Erro ao cadastrar usuário: ' + error.message);
            }
        });
    });
  
    function validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
  });