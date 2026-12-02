package com.makime.monitor.entity.dto;

import lombok.Getter;

@Getter
public class APIEndpointRequest {

    private String uri;
    private int interval;
}
