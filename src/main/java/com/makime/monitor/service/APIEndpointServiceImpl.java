package com.makime.monitor.service;

import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.repository.APIEndpointRepository;
import com.makime.monitor.service.shared.APIEndpointService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
public class APIEndpointServiceImpl implements APIEndpointService {

    @Autowired
    private APIEndpointRepository apiEndpointRepository;

    @Override
    public void createAPIEndpoint(String body) {
        apiEndpointRepository.save(new APIEndpoint(body));
        log.info("new API Endpoint created for {}", body);
    }

    @Override
    public List<APIEndpoint> getAllAPIEndpoints() {
        return apiEndpointRepository.findAll();
    }

    @Override
    public APIEndpoint getAPIEndpoint(int id) {
        Optional<APIEndpoint> endpointOptional = apiEndpointRepository.findById(id);
        return endpointOptional.orElse(null);
    }
}
