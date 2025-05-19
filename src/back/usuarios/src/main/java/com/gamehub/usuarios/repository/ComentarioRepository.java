package com.gamehub.usuarios.repository;

import com.gamehub.usuarios.model.Comentario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComentarioRepository extends JpaRepository<Comentario, Long> {}
