package com.dynamicform.formservice.dto.request;

import com.dynamicform.formservice.dto.request.F0001FieldRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.util.List;

@Data
public class F0001Request {

    @NotBlank
    private String title;

    private String description;

    @NotEmpty
    @Valid
    private List<F0001FieldRequest> fields;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<F0001FieldRequest> getFields() {
        return fields;
    }

    public void setFields(List<F0001FieldRequest> fields) {
        this.fields = fields;
    }
}