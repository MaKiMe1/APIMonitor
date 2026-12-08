package com.makime.monitor.websocket.message;

import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.entity.HistoricResult;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@NoArgsConstructor
@Getter
@Setter
public class EndpointUpdateMessage implements EndpointMessage {

    private int id;
    private String uri;
    private int status;
    private long elapsedTime;
    private Instant timestamp;
    private int interval;

    public EndpointUpdateMessage(APIEndpoint apiEndpoint, HistoricResult historicResult) {
        this.id = apiEndpoint.getId();
        this.uri = apiEndpoint.getUri();
        this.status = historicResult.getStatus();
        this.elapsedTime = historicResult.getElapsedTime();
        this.timestamp = historicResult.getCreatedAt();
        this.interval = apiEndpoint.getInterval();
    }

    @Override
    public MessageType type() {
        return MessageType.UPDATED;
    }
}
