package com.makime.monitor.rest;

import com.makime.monitor.api.APIClient;
import com.makime.monitor.api.shared.APIEndpointService;
import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.entity.HistoricResult;
import com.makime.monitor.repository.APIEndpointRepository;
import com.makime.monitor.repository.HistoricResultRepository;
import com.makime.monitor.scheduler.ScheduledTasks;
import com.makime.monitor.websocket.WebSocketHandler;
import com.makime.monitor.websocket.message.EndpointCreatedMessage;
import com.makime.monitor.websocket.message.EndpointDeletedMessage;
import com.makime.monitor.websocket.message.EndpointUpdateMessage;
import jakarta.annotation.PostConstruct;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ScheduledFuture;

@Slf4j
@Service
public class APIEndpointServiceImpl implements APIEndpointService {

    @Autowired
    private APIEndpointRepository apiEndpointRepository;

    @Autowired
    private HistoricResultRepository historicResultRepository;

    @Autowired
    private APIClient apiClient;

    @Autowired
    private WebSocketHandler webSocketService;

    @Autowired
    private ScheduledTasks scheduledTasks;

    private final Map<Integer, ScheduledFuture<?>> activeTasks = new HashMap<>();

    @PostConstruct
    public void init() {
        apiEndpointRepository.findAll().forEach(apiEndpoint ->
                    activeTasks.put(apiEndpoint.getId(), scheduledTasks.schedule(apiEndpoint, this::sendRequest))
            );
    }

    @Override
    public void sendRequest(APIEndpoint apiEndpoint) {
        HistoricResult oldResult = apiEndpoint.getLastResponse();
        HistoricResult historicResult = apiClient.makeRequest(apiEndpoint.getUri());
        apiEndpoint.setLastResponse(historicResult);
        historicResultRepository.save(historicResult);
        apiEndpointRepository.save(apiEndpoint);
        if (oldResult != null) historicResultRepository.delete(oldResult);
        log.debug(historicResult.toString());
        try {
            webSocketService.sendMessage(new EndpointUpdateMessage(apiEndpoint, historicResult));
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    @Transactional
    public void createAPIEndpoint(String uri, int interval) {
        APIEndpoint apiEndpoint = new APIEndpoint(uri, interval);
        apiEndpointRepository.save(apiEndpoint);
        sendRequest(apiEndpoint);
        activeTasks.put(apiEndpoint.getId(), scheduledTasks.schedule(apiEndpoint, this::sendRequest));
        log.info("new API Endpoint created for {}", uri);
        try {
            webSocketService.sendMessage(new EndpointCreatedMessage(apiEndpoint));
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    @Transactional
    public void removeAPIEndpoint(int id) {
        APIEndpoint apiEndpoint = getAPIEndpoint(id);
        scheduledTasks.cancel(activeTasks.get(apiEndpoint.getId()));
        apiEndpointRepository.delete(apiEndpoint);
        log.info("API Endpoint deleted for {}", apiEndpoint.getUri());
        try {
            webSocketService.sendMessage(new EndpointDeletedMessage(apiEndpoint.getId()));
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<APIEndpoint> getAllAPIEndpoints() {
        return apiEndpointRepository.findAll();
    }

    @Override
    public APIEndpoint getAPIEndpoint(int id) {
        return apiEndpointRepository.findById(id).orElseThrow();
    }

    @Override
    @Transactional
    public void updateAPIEndpoint(int id, String uri, int interval) {
        APIEndpoint apiEndpoint = getAPIEndpoint(id);
        if (apiEndpoint == null) return;
        apiEndpoint.setUri(uri);
        apiEndpoint.setInterval(interval);
        apiEndpoint = apiEndpointRepository.save(apiEndpoint);
        scheduledTasks.cancel(activeTasks.get(apiEndpoint.getId()));
        sendRequest(apiEndpoint);
        activeTasks.put(apiEndpoint.getId(), scheduledTasks.schedule(apiEndpoint, this::sendRequest));
    }
}
