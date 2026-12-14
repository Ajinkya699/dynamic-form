package com.dynamicForm.submissionservice.client;

import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class FormServiceClient {

    private final RestClient restClient;
    public FormServiceClient(RestClient.Builder builder) {
        this.restClient = builder.build();
    }
    public String getForm(Long formId, String token) {
        return restClient.get()
                .uri("http://FORM-MANAGEMENT-SERVICE/api/forms/{formId}", formId)
                .header(HttpHeaders.AUTHORIZATION, token)
                .retrieve()
                .body(String.class);
    }

}