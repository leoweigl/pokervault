package dev.weigl.pokervault.session;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Transient;
import org.springframework.cglib.core.Local;

import java.time.LocalDateTime;

@Entity
public class Session {

    @Id
    @GeneratedValue
    private Long id;

    private LocalDateTime sessionDate;
    private String gameType;
    private double buyIn;
    private double cashOut;

    // Getter & Setter
    public Long getId(){
        return id;
    }

    public String getGameType(){
        return gameType;
    }

    public void setGameType(String gameType){
        this.gameType = gameType;
    }

    public LocalDateTime getSessionDate(){ return this.sessionDate; }

    public void setSessionDate(LocalDateTime sessionDate){ this.sessionDate = sessionDate; }

    public double getBuyIn(){
        return buyIn;
    }

    public void setBuyIn(double buyIn){
        this.buyIn = buyIn;
    }

    public double getCashOut(){
        return cashOut;
    }

    public void setCashOut(double cashOut){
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

        setSessionDate(sessionDate);
        setGameType(gameType);
        setBuyIn(buyIn);
        setCashOut(cashOut);
    }

    protected Session(){
        // for JPA
    }
}
