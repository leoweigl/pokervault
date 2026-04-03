package dev.weigl.pokervault.ranges;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RangeRepository extends JpaRepository<Range, Long> {
    Optional<Range> findByPosition(String position);
}
