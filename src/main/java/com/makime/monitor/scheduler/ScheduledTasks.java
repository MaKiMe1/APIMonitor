package com.makime.monitor.scheduler;

import com.makime.monitor.entity.APIEndpoint;
import com.makime.monitor.service.APIClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.ScheduledFuture;

@Service
public class ScheduledTasks {

    @Qualifier("taskScheduler")
    @Autowired
    private TaskScheduler taskScheduler;

    @Autowired
    private APIClient apiClient;

    public void schedule(APIEndpoint apiEndpoint) {
        cancel(apiEndpoint);
        ScheduledFuture<?> future = taskScheduler.scheduleAtFixedRate(
        () -> apiClient.makeRequest(apiEndpoint.getUri()), Duration.ofSeconds(apiEndpoint.getInterval())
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
