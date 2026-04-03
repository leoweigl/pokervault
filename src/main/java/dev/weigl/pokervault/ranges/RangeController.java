package dev.weigl.pokervault.ranges;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/ranges")
public class RangeController {
    private final RangeRepository repository;

    public RangeController(RangeRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<Range> save(@RequestBody Range request){
        Optional<Range> existing = repository.findByPosition(request.getPosition());
        if(existing.isPresent()){
            Range r = existing.get();
            r.setRangeData(request.getRangeData());
            return ResponseEntity.ok(repository.save(r));
        }else{
            Range range = new Range(
                    request.getPosition(),
                    request.getRangeData()
            );
            return ResponseEntity.ok(repository.save(range));
        }
    }

    @GetMapping("/{position}")
    public ResponseEntity<String> getRangeData(@PathVariable String position){
        Optional<Range> existing = repository.findByPosition(position);
        if (existing.isPresent()){
            Range r = existing.get();
            return ResponseEntity.ok(r.getRangeData());
        }else{
            return ResponseEntity.notFound().build();
        }
    }
}
