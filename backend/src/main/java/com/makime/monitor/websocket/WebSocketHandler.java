package com.makime.monitor.websocket;

import com.makime.monitor.websocket.message.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;

@Component
public class WebSocketHandler extends TextWebSocketHandler {

    private WebSocketSession webSocketSession;

    @Autowired
    private ObjectMapper objectMapper;

    public WebSocketHandler(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        this.webSocketSession = session;
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        if (this.webSocketSession == session) this.webSocketSession = null;
    }

    public synchronized void sendMessage(EndpointMessage message) throws IOException {
        if (this.webSocketSession != null && this.webSocketSession.isOpen()) {
            this.webSocketSession.sendMessage(new TextMessage(objectMapper.writeValueAsString(new WsMessage(message.type().getName(), message))));
        }
    }

    private record WsMessage(String type, EndpointMessage message) {}
}
