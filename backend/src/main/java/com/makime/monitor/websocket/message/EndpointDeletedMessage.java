package com.makime.monitor.websocket.message;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@Getter
@Setter
public class EndpointDeletedMessage implements EndpointMessage {

    @Override
    public MessageType type() {
        return MessageType.DELETED;
    }
}
