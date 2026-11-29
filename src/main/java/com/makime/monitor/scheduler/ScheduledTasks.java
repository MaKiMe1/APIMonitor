package com.makime.monitor.scheduler;

import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.entity.HistoricResult;
import com.makime.monitor.service.APIClient;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.stereotype.Service;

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

    public void schedule(APIEndpoint apiEndpoint, BiConsumer<APIEndpoint, HistoricResult> afterExecution) {
        cancel(apiEndpoint);
        ScheduledFuture<?> future = taskScheduler.scheduleAtFixedRate(
        () -> {
            HistoricResult historicResult = apiClient.makeRequest(apiEndpoint.getUri());
            log.debug(historicResult.toString());
            afterExecution.accept(apiEndpoint, historicResult);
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
