package com.gamehub.usuarios.model;

import jakarta.persistence.*;

@Entity
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "USUCODIGO")
    private Long id;

    @Column(name = "USUNOME")
    private String nome;

    @Column(name = "USUEMAIL")
    private String email;

    @Column(name = "USUSENHA")
    private String senha;

    @Column(name = "USUFOTO")
    private String foto;

    // Construtor padrão (obrigatório para JPA)
    public Usuario() {}

    // Construtor com campos
    public Usuario(String nome, String email, String senha, String foto) {
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.foto = foto;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }

    public String getFoto() { return foto; }
    public void setFoto(String foto) { this.foto = foto; }
}