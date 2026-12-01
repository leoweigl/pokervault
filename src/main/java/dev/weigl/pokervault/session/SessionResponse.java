package dev.weigl.pokervault.session;

import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class SessionResponse {
    private final Long id;
    private final LocalDateTime sessionDate;
    private final String gameType;
    private final double buyIn;
    private final double cashOut;
    private final double profit;
    private final SessionResult result;

    public SessionResponse(Session session){
        this.id = session.getId();
        this.sessionDate = session.getSessionDate();
        this.gameType = session.getGameType();
        this.buyIn = session.getBuyIn();
        this.cashOut = session.getCashOut();
        this.profit = session.getProfit();
        this.result = session.getResult();
    }
}
