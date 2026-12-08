package com.makime.monitor.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@NoArgsConstructor
@Getter
@Setter
public class APIEndpoint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String uri;

    private int interval;

    @OneToOne
    private HistoricResult lastResponse;

    public APIEndpoint(String uri, int interval) {
        this.uri = uri;
        this.interval = interval;
    }
}


