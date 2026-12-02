package com.makime.monitor.api;

import com.makime.monitor.api.shared.APIEndpointService;
import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.entity.HistoricResult;
import com.makime.monitor.repository.APIEndpointRepository;
import com.makime.monitor.repository.HistoricResultRepository;
import com.makime.monitor.scheduler.ScheduledTasks;
import jakarta.annotation.PostConstruct;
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

    @Autowired
    private HistoricResultRepository historicResultRepository;

    @Autowired
    private ScheduledTasks scheduledTasks;

    @PostConstruct
    public void init() {
        apiEndpointRepository.findAll().forEach(apiEndpoint ->
            scheduledTasks.schedule(apiEndpoint, this::setLastResponse));
    }

    private void setLastResponse(APIEndpoint apiEndpoint, HistoricResult historicResult) {
        apiEndpoint.setLastResponse(historicResult);
        historicResultRepository.save(historicResult);
        apiEndpointRepository.save(apiEndpoint);
    }

    @Override
    public void createAPIEndpoint(String uri, int interval) {
        APIEndpoint apiEndpoint = new APIEndpoint(uri, interval);
        apiEndpointRepository.save(apiEndpoint);
        scheduledTasks.schedule(apiEndpoint, this::setLastResponse);
        log.info("new API Endpoint created for {}", uri);
    }

    @Override
    public void removeAPIEndpoint(int id) {
        APIEndpoint apiEndpoint = apiEndpointRepository.findById(id).get();
        scheduledTasks.cancel(apiEndpoint);
        apiEndpointRepository.delete(apiEndpoint);
        log.info("API Endpoint deleted for {}", apiEndpoint.getUri());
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

    @Override
    public void updateAPIEndpoint(int id, String uri, int interval) {

    }
}
