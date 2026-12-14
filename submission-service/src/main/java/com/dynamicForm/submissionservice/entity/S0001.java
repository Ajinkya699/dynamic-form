package com.dynamicForm.submissionservice.entity;

import com.dynamicForm.submissionservice.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "S0001")
@Getter
@Setter
public class S0001 extends BaseEntity {

    @Column(name = "form_id", nullable = false)
    private Long formId;

    @Column(name = "submitted_by")
    private String submittedBy;

    @Column(name = "submitted_at", nullable = false)
    private LocalDateTime submittedAt;

    @OneToMany(mappedBy = "submission", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<S0001_Answer> answers = new ArrayList<>();

    @PrePersist
    protected void onSubmit() {
        submittedAt = LocalDateTime.now();
    }
}