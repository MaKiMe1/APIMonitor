package com.makime.monitor.websocket.message;

import com.makime.monitor.entity.APIEndpoint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

public interface EndpointMessage {

    MessageType type();

}
