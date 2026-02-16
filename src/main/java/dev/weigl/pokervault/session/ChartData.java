package dev.weigl.pokervault.session;

import java.time.LocalDate;

public class ChartData {
    private LocalDate date;
    private double cumulativeProfit;
    private double sessionProfit;

    public LocalDate getDate(){
        return this.date;
    }

    public double getCumulativeProfit() {
        return cumulativeProfit;
    }

    public double getSessionProfit() {
        return sessionProfit;
    }

    public ChartData(LocalDate date, double cumulativeProfit, double sessionProfit){
        this.date = date;
        this.cumulativeProfit = cumulativeProfit;
        this.sessionProfit = sessionProfit;
    }
}
