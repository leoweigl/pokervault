package dev.weigl.pokervault;

import dev.weigl.pokervault.session.Session;
import dev.weigl.pokervault.session.SessionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private final SessionRepository repository;

    public SessionController(SessionRepository repository){
        this.repository = repository;
    }

    @PostMapping
    public Session create(@RequestBody Session session){
        return repository.save(session);
    }

    @GetMapping
    public List<Session> all(){
        return repository.findAll();
    }
}
