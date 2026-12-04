package com.makime.monitor.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.concurrent.ScheduledFuture;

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

    @Transient
    private ScheduledFuture<?> task;

    @OneToOne
    private HistoricResult lastResponse;

    public APIEndpoint(String uri, int interval) {
        this.uri = uri;
        this.interval = interval;
    }
}


