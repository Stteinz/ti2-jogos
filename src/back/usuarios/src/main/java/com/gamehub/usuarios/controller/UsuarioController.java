package com.gamehub.usuarios.controller;

import com.gamehub.usuarios.model.Usuario;
import com.gamehub.usuarios.repository.UsuarioRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;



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

    //Deletar usuarios por ID
    //DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarUsuario(@PathVariable Long id){
        if(usuarioRepository.existsById(id)){
            usuarioRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else{
            return ResponseEntity.notFound().build();
        }
    }
    
    //Editar usuarios por ID
    //PUT
    @PutMapping("/{id}")
    public ResponseEntity<Usuario> putMethodName(@PathVariable Long id, @RequestBody Usuario usuario) {        
        return usuarioRepository.findById(id)
        .map(usuarioExistente -> {
            usuarioExistente.setNome(usuario.getNome());
            usuarioExistente.setEmail(usuario.getEmail());
            usuarioExistente.setSenha(usuario.getSenha());
            Usuario usuarioAtualizado = usuarioRepository.save(usuarioExistente);
            return ResponseEntity.ok(usuarioAtualizado);
        }) .orElse(ResponseEntity.notFound().build());

    }

}
