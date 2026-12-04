package com.makime.monitor.scheduler;

import com.makime.monitor.entity.APIEndpoint;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.ScheduledFuture;
import java.util.function.Consumer;

@Service
@Slf4j
public class ScheduledTasks {

    @Qualifier("taskScheduler")
    @Autowired
    private TaskScheduler taskScheduler;

    public void schedule(APIEndpoint apiEndpoint, Consumer<APIEndpoint> task) {
        cancel(apiEndpoint);
        ScheduledFuture<?> future = taskScheduler.scheduleAtFixedRate(
        () -> {
            task.accept(apiEndpoint);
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
