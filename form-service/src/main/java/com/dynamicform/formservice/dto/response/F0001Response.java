package com.dynamicform.formservice.dto.response;

import java.time.LocalDateTime;
import java.util.List;

public class F0001Response {




    private Long id;

    private String title;

    private String description;

    private boolean published;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    private List<F0001FieldResponse> fields;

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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public List<F0001FieldResponse> getFields() {
        return fields;
    }

    public void setFields(List<F0001FieldResponse> fields) {
        this.fields = fields;
    }
}
