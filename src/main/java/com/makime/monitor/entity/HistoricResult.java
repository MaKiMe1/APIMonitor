package com.makime.monitor.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class HistoricResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private int status;

    private long elapsedTime;

    @CreationTimestamp
    private Instant createdAt;

    public HistoricResult(int statusCode, long elapsedTime) {
        this.status = statusCode;
        this.elapsedTime = elapsedTime;
    }
}
