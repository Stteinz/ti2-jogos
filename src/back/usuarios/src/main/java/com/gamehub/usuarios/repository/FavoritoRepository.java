package com.gamehub.usuarios.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.gamehub.usuarios.model.Favorito;

public interface FavoritoRepository extends JpaRepository<Favorito, Long> {
    List<Favorito> findByUsuarioId(Long usuarioId);
    List<Favorito> findByJogoId(Integer jogoId);
}
