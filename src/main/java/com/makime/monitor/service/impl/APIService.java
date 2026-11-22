package com.makime.monitor.service.impl;

import org.springframework.web.reactive.function.client.WebClient;

public class APIService {

    public APIService(WebClient.Builder webClientBuilder) {
        WebClient webClient = webClientBuilder.baseUrl("https://example.org").build();
    }

}
