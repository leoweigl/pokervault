package dev.weigl.pokervault.session;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class Session {

    @Id
    @GeneratedValue
    private Long id;

    private String gameType;
    private double buyIn;
    private double cashOut;
    private double profit;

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

    public double getBuyIn(){
        return buyIn;
    }

    public void setBuyIn(double buyIn){
        this.buyIn = buyIn;
        calculateProfit();
    }

    public double getCashOut(){
        return cashOut;
    }

    public void setCashOut(double cashOut){
        this.cashOut = cashOut;
        calculateProfit();
    }

    public void calculateProfit() {
        profit = this.cashOut - this.buyIn;
    }

    public boolean isWinningSession() {
        return profit > 0;
    }
}
