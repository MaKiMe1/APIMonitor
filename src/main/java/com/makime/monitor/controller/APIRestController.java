package com.makime.monitor.controller;

import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.entity.dto.APIEndpointRequest;
import com.makime.monitor.service.shared.APIEndpointService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class APIRestController {

    @Autowired
    private APIEndpointService apiEndpointService;

    @PostMapping("add")
    public ResponseEntity<String> addAPIEndpoint(@RequestBody APIEndpointRequest apiEndpointRequest) {
        apiEndpointService.createAPIEndpoint(apiEndpointRequest.getUri(), apiEndpointRequest.getInterval());
        return ResponseEntity.ok("API Endpoint Created");
    }

    @GetMapping("allendpoints")
    public ResponseEntity<List<APIEndpoint>> getAllAPIEndpoints() {
        return ResponseEntity.ok(apiEndpointService.getAllAPIEndpoints());
    }

    @GetMapping("endpoint/{id}")
    public ResponseEntity<APIEndpoint> getAPIEndpoint(@PathVariable int id) {
        var result = apiEndpointService.getAPIEndpoint(id);
        if (result != null) {
            return ResponseEntity.ok(result);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("monitor/start")
    public ResponseEntity<String> startMonitoring() {

        return ResponseEntity.ok("Monitoring started");
    }
}
