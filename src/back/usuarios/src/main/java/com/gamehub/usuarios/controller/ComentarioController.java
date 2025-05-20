package com.gamehub.usuarios.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gamehub.usuarios.model.Comentario;
import com.gamehub.usuarios.repository.ComentarioRepository;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/comentarios")
public class ComentarioController {

    
    @Autowired
    private ComentarioRepository comentarioRepository;

    @GetMapping
    public List<Comentario> listarComentarios() {
        return comentarioRepository.findAll();
    }

    @PostMapping
    public Comentario criarComentario(@RequestBody Comentario comentario) {
        return comentarioRepository.save(comentario);
    }

    @GetMapping("/{id}")
    public Optional<Comentario> buscarComentario(@PathVariable Long id) {
        return comentarioRepository.findById(id);
    }

    @DeleteMapping("/{id}")
    public void deletarComentario(@PathVariable Long id) {
        comentarioRepository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Comentario atualizarComentario(@PathVariable Long id, @RequestBody Comentario comentarioAtualizado) {
        return comentarioRepository.findById(id).map(comentario -> {
            comentario.setConteudo(comentarioAtualizado.getConteudo());
            return comentarioRepository.save(comentario);
        }).orElseThrow(() -> new RuntimeException("Comentário não encontrado"));
    }

    @GetMapping("/jogo/{jogoIdRawg}")
    public List<Comentario> buscarComentariosPorJogo(@PathVariable Long jogoIdRawg) {
        return comentarioRepository.findByJogoIdRawg(jogoIdRawg);
    }
}

