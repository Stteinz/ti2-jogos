package com.gamehub.usuarios.repository;

import com.gamehub.usuarios.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    
    // Aqui você pode criar consultas personalizadas se quiser, mas por enquanto não precisa.
}