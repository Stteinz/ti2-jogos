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

    //Construtor padrão
    public Usuario() {}

    //Construtor
    public Usuario(Long id, String nome, String email, String senha, String foto){
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.foto = foto;
    }
    
    //Getters/Setters
    public String getNome() {
      return this.nome;
    }
    public void setNome(String value) {
      this.nome = value;
    }

    public String getEmail() {
      return this.email;
    }
    public void setEmail(String value) {
      this.email = value;
    }

    public Long getId() {
      return this.id;
    }
    public void setId(Long value) {
      this.id = value;
    }

    public String getSenha(){
      return this.senha;
    }
    public void setSenha(String value) {
      this.senha = value;
    }

}
