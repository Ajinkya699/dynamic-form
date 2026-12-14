package com.dynamicForm.submissionservice.entity;

import com.dynamicForm.submissionservice.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "S0001_ANSWER")
@Getter
@Setter
public class S0001_Answer extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "submission_id", nullable = false)
    private S0001 submission;

    @Column(name = "field_id", nullable = false)
    private Long fieldId;

    @Column(name = "field_key", nullable = false)
    private String fieldKey;

    @Column(name = "answer", columnDefinition = "TEXT")
    private String answer;
}