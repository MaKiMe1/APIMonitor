package com.makime.monitor.scheduler;

import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.entity.HistoricResult;
import com.makime.monitor.service.APIClient;
import com.makime.monitor.websocket.EndpointMessage;
import com.makime.monitor.websocket.WebSocketHandler;
import com.makime.monitor.websocket.WebSocketService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.time.Duration;
import java.util.concurrent.ScheduledFuture;
import java.util.function.BiConsumer;

@Service
@Slf4j
public class ScheduledTasks {

    @Qualifier("taskScheduler")
    @Autowired
    private TaskScheduler taskScheduler;

    @Autowired
    private APIClient apiClient;

    @Autowired
    private WebSocketHandler webSocketService;

    public void schedule(APIEndpoint apiEndpoint, BiConsumer<APIEndpoint, HistoricResult> afterExecution) {
        cancel(apiEndpoint);
        ScheduledFuture<?> future = taskScheduler.scheduleAtFixedRate(
        () -> {
            HistoricResult historicResult = apiClient.makeRequest(apiEndpoint.getUri());
            log.debug(historicResult.toString());
            afterExecution.accept(apiEndpoint, historicResult);
            try {
                webSocketService.sendMessage(new EndpointMessage(apiEndpoint.getUri(), historicResult.getStatus(), historicResult.getElapsedTime(), historicResult.getCreatedAt()));
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        }, Duration.ofSeconds(apiEndpoint.getInterval())
        );
        apiEndpoint.setTask(future);
    }

    public void cancel(APIEndpoint apiEndpoint) {
        if (apiEndpoint.getTask() != null) {
            apiEndpoint.getTask().cancel(false);
        }
        apiEndpoint.setTask(null);
    }
}
