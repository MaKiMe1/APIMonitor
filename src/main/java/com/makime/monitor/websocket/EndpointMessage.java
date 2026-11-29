package com.makime.monitor.websocket;

import lombok.AllArgsConstructor;

import java.time.Instant;

@AllArgsConstructor
public class EndpointMessage {

    private String uri;
    private int status;
    private long elapsedTime;
    private Instant timestamp;
}
