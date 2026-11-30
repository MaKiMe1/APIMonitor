package com.makime.monitor.websocket;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@AllArgsConstructor
@Getter
@Setter
public class EndpointMessage {

    private String uri;
    private int status;
    private long elapsedTime;
    private Instant timestamp;
}
