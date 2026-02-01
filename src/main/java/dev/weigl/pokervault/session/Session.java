package dev.weigl.pokervault.session;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Transient;

@Entity
public class Session {

    @Id
    @GeneratedValue
    private Long id;
    private String gameType;
    private double buyIn;
    private double cashOut;
    @Transient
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

    private void calculateProfit() {
        this.profit = this.cashOut - this.buyIn;
    }

    public double getProfit(){
        return profit;
    }

    public boolean isWinningSession() {
        return profit > 0;
    }

    public String getResultLabel() {
        if (profit > 0){
            return "WIN";
        }else if(profit < 0){
            return "LOSS";
        }else{
            return "BREAKEVEN";
        }
    }

    public Session(String gameType, double buyIn, double cashOut) {
        if(buyIn < 0){
            throw new IllegalArgumentException("BuyIn must be >= 0");
        }
        if(cashOut < 0){
            throw new IllegalArgumentException("CashOut must be >= 0");
        }

        if (gameType == null || gameType.isBlank()){
            gameType = "UNKNOWN";
        }

        setGameType(gameType);
        setBuyIn(buyIn);
        setCashOut(cashOut);
    }

    protected Session(){
        // for JPA
    }


}
