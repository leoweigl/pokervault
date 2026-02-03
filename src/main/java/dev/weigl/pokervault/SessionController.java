package dev.weigl.pokervault;

import dev.weigl.pokervault.session.Session;
import dev.weigl.pokervault.session.SessionCreateRequest;
import dev.weigl.pokervault.session.SessionRepository;
import jakarta.validation.Valid;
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
    public Session create(@RequestBody @Valid SessionCreateRequest request){
        Session session = new Session(
                request.getGameType(),
                request.getBuyIn(),
                request.getCashOut()
        );
        return repository.save(session);
    }

    @GetMapping
    public List<Session> all(){
        return repository.findAll();
    }

    @GetMapping("/stats")
    public SessionStats getStats(){
        List<Session> sessions = repository.findAll();

        int totalSessions = sessions.size();
        double totalProfit = 0;
        int winCount = 0;

        for(Session s : sessions){
            totalProfit += s.getProfit();
            if(s.isWinningSession()){
                winCount++;
            }
        }

        double winRate = totalSessions > 0 ? (double) winCount / totalSessions : 0;

        return new SessionStats(totalSessions, totalProfit, winRate);
    }
}
