package com.makime.monitor.service.shared;


import com.makime.monitor.entity.APIEndpoint;

import java.util.List;

public interface APIEndpointService {
    void createAPIEndpoint(String body);

    List<APIEndpoint> getAllAPIEndpoints();

    APIEndpoint getAPIEndpoint(int id);
}
