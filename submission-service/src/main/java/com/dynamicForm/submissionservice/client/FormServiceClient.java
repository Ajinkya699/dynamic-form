package com.dynamicForm.submissionservice.client;

import com.dynamicForm.submissionservice.dto.response.FormDetailsResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class FormServiceClient {

    private final RestClient restClient;

    @Value("${services.form-service.url}")
    private String formServiceUrl;

    @Value("${services.form-service.endpoints.get-form}")
    private String getFormEndpoint;
    public FormServiceClient(RestClient.Builder builder) {
        this.restClient = builder.build();
    }
    public FormDetailsResponse getForm(Long formId, String token) {
        return restClient.get()
                .uri(formServiceUrl + getFormEndpoint ,formId)
                .header(HttpHeaders.AUTHORIZATION, token)
                .retrieve()
                .body(FormDetailsResponse.class);
    }

}