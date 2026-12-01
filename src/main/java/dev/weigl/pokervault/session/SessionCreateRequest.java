package dev.weigl.pokervault.session;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class SessionCreateRequest {
    @NotNull
    private LocalDateTime sessionDate;
    @NotBlank
    private String gameType;
    @Positive
    private double buyIn;
    @PositiveOrZero
    private double cashOut;

    // custom setter: Lombok skips generating this one
    public void setGameType(String gameType){
        if (gameType == null || gameType.isBlank()){
            gameType = "UNKNOWN";
        }
        this.gameType = gameType;
    }
}
