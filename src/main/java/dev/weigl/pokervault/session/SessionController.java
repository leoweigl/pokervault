package dev.weigl.pokervault.session;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private final SessionRepository repository;

    public SessionController(SessionRepository repository){
        this.repository = repository;
    }

    @PostMapping
    public SessionResponse create(@RequestBody @Valid SessionCreateRequest request){
        Session session = new Session(
                request.getSessionDate(),
                request.getGameType(),
                request.getBuyIn(),
                request.getCashOut()
        );
        return new SessionResponse(repository.save(session));
    }

    @GetMapping
    public List<SessionResponse> all(){
        List<Session> sessions = repository.findAll();
        List<SessionResponse> responses = new ArrayList<>();
        for (Session s : sessions){
            responses.add(new SessionResponse(s));
        }
        return responses;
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

    @GetMapping("/statistics")
    public List<ChartData> getStatistics(){
        List<Session> sessions = repository.findAll();

        sessions.sort(Comparator.comparing(Session::getSessionDate));

        List<ChartData> chartDataList = new ArrayList<>();
        double runningTotal = 0;

        for (Session s : sessions){
            LocalDate date = s.getSessionDate().toLocalDate();
            double profit = s.getProfit();
            runningTotal += profit;

            ChartData data = new ChartData(date, runningTotal, profit);
            chartDataList.add(data);
        }
        return chartDataList;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id){
        Optional<Session> session = repository.findById(id);
        if (session.isPresent()){
            repository.deleteById(id);
            return ResponseEntity.noContent().build();
        }else{
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<SessionResponse> update(@PathVariable Long id, @RequestBody @Valid SessionCreateRequest request){
        Optional<Session> session = repository.findById(id);

        if (session.isPresent()){
            Session s = session.get();
            s.setSessionDate(request.getSessionDate());
            s.setGameType(request.getGameType());
            s.setBuyIn(request.getBuyIn());
            s.setCashOut(request.getCashOut());
            repository.save(s);
            return ResponseEntity.ok(new SessionResponse(s));
        }else{
            return ResponseEntity.notFound().build();
        }
    }
}
