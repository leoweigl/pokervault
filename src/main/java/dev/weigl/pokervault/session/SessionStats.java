package dev.weigl.pokervault.session;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SessionStats {
    private final int totalSessions;
    private final double totalProfit;
    private final double winRate;
}
