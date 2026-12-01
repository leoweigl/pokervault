package dev.weigl.pokervault.ranges;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Range {
    @Id
    @GeneratedValue
    private Long id;

    private String position;

    @Column(columnDefinition = "Text")
    private String rangeData;

    public Range(String position, String rangeData){
        this.position = position;
        this.rangeData = rangeData;
    }
}
