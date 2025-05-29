package com.gamehub.usuarios.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.gamehub.usuarios.model.Favorito;
import com.gamehub.usuarios.repository.FavoritoRepository;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/favoritos")
public class FavoritoController {

    @Autowired
    private FavoritoRepository favoritoRepository;

    @GetMapping
    public List<Favorito> listarFavoritos() {
        return favoritoRepository.findAll();
    }

    @PostMapping
    public Favorito adicionarFavorito(@RequestBody Favorito favorito) {
        return favoritoRepository.save(favorito);
    }

    @GetMapping("/{id}")
    public Optional<Favorito> buscarPorId(@PathVariable Long id) {
        return favoritoRepository.findById(id);
    }

    @DeleteMapping("/{id}")
    public void deletarFavorito(@PathVariable Long id) {
        favoritoRepository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Favorito atualizarFavorito(@PathVariable Long id, @RequestBody Favorito favoritoAtualizado) {
        return favoritoRepository.findById(id).map(favorito -> {
            favorito.setJogoId(favoritoAtualizado.getJogoId());
            favorito.setUsuarioId(favoritoAtualizado.getUsuarioId());
            return favoritoRepository.save(favorito);
        }).orElseThrow(() -> new RuntimeException("Favorito não encontrado"));
    }

    @GetMapping("/usuario/{usuarioId}")
    public List<Favorito> buscarPorUsuario(@PathVariable Long usuarioId) {
        return favoritoRepository.findByUsuarioId(usuarioId);
    }

    @GetMapping("/jogo/{jogoId}")
    public List<Favorito> buscarPorJogo(@PathVariable Integer jogoId) {
        return favoritoRepository.findByJogoId(jogoId);
    }
}
