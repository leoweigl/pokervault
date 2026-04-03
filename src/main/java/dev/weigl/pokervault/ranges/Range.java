package dev.weigl.pokervault.ranges;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class Range {
    @Id
    @GeneratedValue
    private Long id;

    private String position;

    @Column(columnDefinition = "Text")
    private String rangeData;

    public Long getId() {
        return id;
    }

    public String getPosition() {
        return position;
    }

    public String getRangeData() {
        return rangeData;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public void setRangeData(String rangeData) {
        this.rangeData = rangeData;
    }

    public Range(Long id, String position, String rangeData){
        this.id = id;
        this.position = position;
        this.rangeData = rangeData;
    }

    public Range(String position, String rangeData){
        this.position = position;
        this.rangeData = rangeData;
    }

    public Range(){

    }
}
