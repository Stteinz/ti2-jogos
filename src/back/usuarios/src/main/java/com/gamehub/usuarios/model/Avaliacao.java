package com.gamehub.usuarios.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Avaliacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "AVACODIGO")
    private Long id;

    @Column(name = "AVANOTA", nullable = false)
    private Integer nota;

    @Column(name = "AVACONTEUDO")
    private String conteudo;

    @Column(name = "AVADATA")
    private LocalDateTime dataCriacao = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "USUCODIGO")
    private Usuario usuario;

    @Column(name = "JOGO_ID_RAWG", nullable = false)
    private Integer jogoIdRawg;

    // Construtor padrão
    public Avaliacao() {}

    // Getters e setters
    public Long getId() {
        return id;
    }

    public int getNota(){
        return nota;
    }

    public void setNota(int nota){
        this.nota = nota;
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
