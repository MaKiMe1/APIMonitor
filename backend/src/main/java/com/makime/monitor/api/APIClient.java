package com.makime.monitor.api;

import com.makime.monitor.entity.HistoricResult;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Slf4j
@Service
public class APIClient {

    private final RestClient restClient;

    public APIClient(RestClient.Builder restClientBuilder) {
        this.restClient = restClientBuilder
                .defaultStatusHandler(HttpStatusCode::isError, (request, response) -> {})
                .build();
    }

    public HistoricResult makeRequest(String uri) {
        long startTime = System.nanoTime();
        ResponseEntity<String> response = this.restClient
                .get()
                .uri(uri)
                .retrieve()
                .toEntity(String.class);
        long elapsedTime = (System.nanoTime() - startTime)/1_000_000;
        log.debug("Request to {} returned {} and took {} ms", uri, response.getStatusCode(), elapsedTime);
        return new HistoricResult(response.getStatusCode().value(), elapsedTime);
    }
}
