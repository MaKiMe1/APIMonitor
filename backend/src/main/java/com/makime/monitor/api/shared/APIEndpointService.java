package com.makime.monitor.api.shared;


import com.makime.monitor.entity.APIEndpoint;

import java.util.List;

public interface APIEndpointService {

    void sendRequest(APIEndpoint apiEndpoint);

    void createAPIEndpoint(String uri, int interval);

    void removeAPIEndpoint(int id);

    List<APIEndpoint> getAllAPIEndpoints();

    APIEndpoint getAPIEndpoint(int id);

    void updateAPIEndpoint(int id, String uri, int interval);
}
