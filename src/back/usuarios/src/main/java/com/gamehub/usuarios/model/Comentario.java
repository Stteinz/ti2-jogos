package com.gamehub.usuarios.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Comentario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "COMCODIGO")
    private Long id;

    @Column(name = "COMCONTEUDO", nullable = false)
    private String conteudo;

    @Column(name = "COMDATA")
    private LocalDateTime dataCriacao = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "USUCODIGO")
    private Usuario usuario;

    @Column(name = "JOGO_ID_RAWG", nullable = false)
    private Integer jogoIdRawg;

    // Construtor padrão
    public Comentario() {}

    // Getters e setters
    public Long getId() {
        return id;
    }

    public String getConteudo() {
        return conteudo;
    }

    public void setConteudo(String conteudo) {
        this.conteudo = conteudo;
    }

    public LocalDateTime getDataCriacao() {
        return dataCriacao;
    }

    public void setDataCriacao(LocalDateTime dataCriacao) {
        this.dataCriacao = dataCriacao;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public Integer getJogoIdRawg() {
        return jogoIdRawg;
    }

    public void setJogoIdRawg(Integer jogoIdRawg) {
        this.jogoIdRawg = jogoIdRawg;
    }
}
