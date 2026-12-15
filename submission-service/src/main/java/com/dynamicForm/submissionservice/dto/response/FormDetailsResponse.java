package com.dynamicForm.submissionservice.dto.response;

import java.util.List;

public class FormDetailsResponse {

    private Long id;
    private String title;
    private String description;
    private boolean published;
    private List<FormFieldResponse> fields;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

    public List<FormFieldResponse> getFields() {
        return fields;
    }

    public void setFields(List<FormFieldResponse> fields) {
        this.fields = fields;
    }
}