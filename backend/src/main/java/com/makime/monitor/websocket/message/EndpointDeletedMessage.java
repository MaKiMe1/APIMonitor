package com.makime.monitor.websocket.message;

import com.makime.monitor.entity.APIEndpoint;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
public class EndpointDeletedMessage implements EndpointMessage {

    private int id;

    public EndpointDeletedMessage(APIEndpoint apiEndpoint) {
        this.id = apiEndpoint.getId();
    }

    @Override
    public MessageType type() {
        return MessageType.DELETED;
    }
}
