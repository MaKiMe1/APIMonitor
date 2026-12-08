package com.makime.monitor.entity.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.validator.constraints.URL;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class APIEndpointRequest {

    @URL(message = "Must be a valid URL starting with http")
    @Pattern(regexp = "^https?://\\S+$", message = "Must be a valid URL starting with http")
    private String uri;
    @Min(value = 1, message = "Must be a positive Integer")
    private int interval;
}
