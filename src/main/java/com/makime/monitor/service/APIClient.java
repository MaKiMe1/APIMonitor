package com.makime.monitor.service;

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
        this.restClient = restClientBuilder.build();
    }

    public ResponseResult makeRequest(String uri) {
        long startTime = System.nanoTime();
        ResponseEntity<String> response = this.restClient
                .get()
                .uri("https://dogapi.dog/api/v2/facts") //TODO: remove testing api
                .retrieve()
                .toEntity(String.class);
        long elapsedTime = (System.nanoTime() - startTime)/1_000_000;
        log.info("Request to {} returned {} and took {} s", uri, response.getStatusCode(), elapsedTime);
        return new ResponseResult(response.getStatusCode(), elapsedTime);
    }


    public record ResponseResult(HttpStatusCode status, long elapsedTime) {}
}
