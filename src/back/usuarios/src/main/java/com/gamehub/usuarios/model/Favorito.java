package com.gamehub.usuarios.model;

import jakarta.persistence.*;

@Entity
public class Favorito {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "FAVCODIGO")
    private Long id;

    @Column(name = "JOGO_ID_RAWG", nullable = false)
    private Integer jogoId;

    @Column(name = "USUCODIGO", nullable = false)
    private Long usuarioId;

    public Favorito() {}

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getJogoId() {
        return jogoId;
    }

    public void setJogoId(Integer jogoId) {
        this.jogoId = jogoId;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }
}
