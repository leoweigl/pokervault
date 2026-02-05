package dev.weigl.pokervault.session;

public class SessionResponse {
    private Long id;
    private String gameType;
    private double buyIn;
    private double cashOut;
    private double profit;
    private SessionResult result;

    public Long getId(){
        return this.id;
    }

    public void setId(Long id){
        this.id = id;
    }

    public String getGameType(){
        return this.gameType;
    }

    public void setGameType(String gameType){
        this.gameType = gameType;
    }

    public double getBuyIn(){
        return this.buyIn;
    }

    public void setBuyIn(double buyIn){
        this.buyIn = buyIn;
    }

    public double getCashOut(){
        return this.cashOut;
    }

    public void setCashOut(double cashOut){
        this.cashOut = cashOut;
    }

    public double getProfit(){
        return this.profit;
    }

    public void setProfit(double profit){
        this.profit = profit;
    }

    public SessionResult getResult(){
        return this.result;
    }

    public void setResult(SessionResult result){
        this.result = result;
    }

    public SessionResponse(Session session){
        this.id = session.getId();
        this.gameType = session.getGameType();
        this.buyIn = session.getBuyIn();
        this.cashOut = session.getCashOut();
        this.profit = session.getProfit();
        this.result = session.getResult();
    }
}
