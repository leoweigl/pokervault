package dev.weigl.pokervault.session;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@AllArgsConstructor
public class ChartData {
    private final LocalDate date;
    private final double cumulativeProfit;
    private final double sessionProfit;
}
