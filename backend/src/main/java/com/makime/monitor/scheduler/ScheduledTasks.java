package com.makime.monitor.scheduler;

import com.makime.monitor.entity.APIEndpoint;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.ScheduledFuture;
import java.util.function.Consumer;

@Service
public class ScheduledTasks {

    @Qualifier("taskScheduler")
    @Autowired
    private TaskScheduler taskScheduler;

    public ScheduledFuture<?> schedule(APIEndpoint apiEndpoint, Consumer<APIEndpoint> task) {
        return taskScheduler.scheduleAtFixedRate(
        () -> task.accept(apiEndpoint), Duration.ofSeconds(apiEndpoint.getInterval())
        );
    }

    public void cancel(ScheduledFuture<?> task) {
        if (task != null) {
            task.cancel(true);
        }
    }
}
