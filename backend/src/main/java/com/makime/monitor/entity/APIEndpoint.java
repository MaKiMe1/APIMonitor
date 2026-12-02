package com.makime.monitor.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.concurrent.ScheduledFuture;

@Entity
@NoArgsConstructor
@Getter
public class APIEndpoint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String uri;

    private long interval;

    @Setter
    @Transient
    private ScheduledFuture<?> task;

    @Setter
    @OneToOne
    private HistoricResult lastResponse;

    public APIEndpoint(String uri, long interval) {
        this.uri = uri;
        this.interval = interval;
    }
}


