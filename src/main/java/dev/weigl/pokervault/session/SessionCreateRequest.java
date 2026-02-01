package dev.weigl.pokervault.session;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

public class SessionCreateRequest {
    @NotBlank
    private String gameType;
    @Positive
    private double buyIn;
    @Positive
    private double cashOut;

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

    public SessionCreateRequest(String gameType, double buyIn, double cashOut){
        setGameType(gameType);
        setBuyIn(buyIn);
        setCashOut(cashOut);
    }

    public SessionCreateRequest(){
    }

}
