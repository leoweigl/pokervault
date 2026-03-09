package dev.weigl.pokervault.session;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

import java.time.LocalDateTime;

public class SessionCreateRequest {
    @NotNull
    private LocalDateTime sessionDate;
    @NotBlank
    private String gameType;
    @Positive
    private double buyIn;
    @PositiveOrZero
    private double cashOut;

    public void setSessionDate(LocalDateTime sessionDate){ this.sessionDate = sessionDate; }

    public LocalDateTime getSessionDate() { return this.sessionDate; }

    public void setGameType(String gameType){
        if (gameType == null || gameType.isBlank()){
            gameType = "UNKNOWN";
        }
        this.gameType = gameType;
    }

    public String getGameType(){
        return gameType;
    }

    public void setBuyIn(double buyIn){
        this.buyIn = buyIn;
    }

    public double getBuyIn(){
        return buyIn;
    }

    public void setCashOut(double cashOut){
        this.cashOut = cashOut;
    }

    public double getCashOut(){
        return cashOut;
    }

    public SessionCreateRequest(LocalDateTime sessionDate, String gameType, double buyIn, double cashOut){
        setSessionDate(sessionDate);
        setGameType(gameType);
        setBuyIn(buyIn);
        setCashOut(cashOut);
    }

    public SessionCreateRequest(){
    }

}
