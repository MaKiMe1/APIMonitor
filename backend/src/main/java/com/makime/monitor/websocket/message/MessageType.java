package com.makime.monitor.websocket.message;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public enum MessageType {
    CREATED("created"),
    UPDATED("updated"),
    DELETED("deleted");

    private final String name;
}
