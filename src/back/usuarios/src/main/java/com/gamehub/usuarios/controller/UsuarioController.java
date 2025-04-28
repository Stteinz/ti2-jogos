package com.gamehub.usuarios.controller;

import com.gamehub.usuarios.model.Usuario;
import com.gamehub.usuarios.repository.UsuarioRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    //Listar usuarios
    //Get
    @GetMapping
    public List<Usuario> listaUsuarios(){
        return usuarioRepository.findAll();
    }

    //Criar usuarios
    //POST
    @PostMapping
    public Usuario criarUsuario(@RequestBody Usuario usuario){
        return usuarioRepository.save(usuario);
    }
    

}
