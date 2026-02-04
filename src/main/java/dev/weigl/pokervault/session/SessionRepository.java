package dev.weigl.pokervault.session;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.NativeQuery;

import java.util.List;

public interface SessionRepository
        extends JpaRepository<Session, Long> {
    public List<Session> findByGameType(String gameType);
}
