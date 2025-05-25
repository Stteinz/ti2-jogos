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

import com.gamehub.usuarios.model.Avaliacao;
import com.gamehub.usuarios.repository.AvaliacaoRepository;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/avaliacoes")
public class AvaliacaoController {

    
    @Autowired
    private AvaliacaoRepository avaliacaoRepository;

    @GetMapping
    public List<Avaliacao> listarComentarios() {
        return avaliacaoRepository.findAll();
    }

    @PostMapping
    public Avaliacao criarComentario(@RequestBody Avaliacao avaliacao) {
        return avaliacaoRepository.save(avaliacao);
    }

    @GetMapping("/{id}")
    public Optional<Avaliacao> buscarAvaliacao(@PathVariable Long id) {
        return avaliacaoRepository.findById(id);
    }

    @DeleteMapping("/{id}")
    public void deletarAvaliacao(@PathVariable Long id) {
        avaliacaoRepository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Avaliacao atualizarAvaliacao(@PathVariable Long id, @RequestBody Avaliacao avaliacaoAtualizado) {
        return avaliacaoRepository.findById(id).map(avaliacao -> {
            avaliacao.setConteudo(avaliacaoAtualizado.getConteudo());
            return avaliacaoRepository.save(avaliacao);
        }).orElseThrow(() -> new RuntimeException("Avaliação não encontrado"));
    }

    @GetMapping("/jogo/{jogoIdRawg}")
    public List<Avaliacao> buscarAvaliacaosPorJogo(@PathVariable Long jogoIdRawg) {
        return avaliacaoRepository.findByJogoIdRawg(jogoIdRawg);
    }
}

