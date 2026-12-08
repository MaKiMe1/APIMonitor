package com.makime.monitor.websocket.message;

import com.makime.monitor.entity.APIEndpoint;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
public class EndpointCreatedMessage implements EndpointMessage {

    private int id;
    private int interval;
    private String uri;

    public EndpointCreatedMessage(APIEndpoint apiEndpoint) {
        this.id = apiEndpoint.getId();
        this.interval = apiEndpoint.getInterval();
        this.uri = apiEndpoint.getUri();
    }

    @Override
    public MessageType type() {
        return MessageType.CREATED;
    }
}
