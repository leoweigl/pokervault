package dev.weigl.pokervault;
import dev.weigl.pokervault.session.Session;

public class SessionStats {
    private int totalSessions;
    private double totalProfit;
    private double winRate;

    public void setTotalSessions(int totalSessions){
        this.totalSessions = totalSessions;
    }

    public void setTotalProfit(double totalProfit){
        this.totalProfit = totalProfit;
    }

    public void setWinRate(double winRate){
        this.winRate = winRate;
    }

    public int getTotalSessions(){
        return totalSessions;
    }

    public double getTotalProfit(){
        return totalProfit;
    }

    public double getWinRate(){
        return winRate;
    }

    public SessionStats(int totalSessions, double totalProfit, double winRate){
        this.totalSessions = totalSessions;
        this.totalProfit = totalProfit;
        this.winRate = winRate;
    }
}
