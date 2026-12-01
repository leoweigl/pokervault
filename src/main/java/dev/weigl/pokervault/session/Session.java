package dev.weigl.pokervault.session;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED) // for JPA
public class Session {

    @Id
    @GeneratedValue
    private Long id;

    @Setter
    private LocalDateTime sessionDate;

    @Setter
    private String gameType;

    @Setter
    private double buyIn;

    @Setter
    private double cashOut;

    public Session(LocalDateTime sessionDate, String gameType, double buyIn, double cashOut) {
        if(buyIn < 0){
            throw new IllegalArgumentException("BuyIn must be >= 0");
        }
        if(cashOut < 0){
            throw new IllegalArgumentException("CashOut must be >= 0");
        }

        if (gameType == null || gameType.isBlank()){
            gameType = "UNKNOWN";
        }

        this.sessionDate = sessionDate;
        this.gameType = gameType;
        this.buyIn = buyIn;
        this.cashOut = cashOut;
    }

    public double getProfit(){
        return this.cashOut - this.buyIn;
    }

    public boolean isWinningSession() {
        return getProfit() > 0;
    }

    public SessionResult getResult(){
        double profit = getProfit();

        if (profit > 0) return SessionResult.WIN;
        if (profit < 0) return SessionResult.LOSS;
        return SessionResult.BREAKEVEN;
    }
}
