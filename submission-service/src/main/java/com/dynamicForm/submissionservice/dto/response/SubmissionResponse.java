package com.dynamicForm.submissionservice.dto.response;

import lombok.AllArgsConstructor;

import lombok.Getter;

import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class SubmissionResponse {

    private Long submissionId;

    private Long formId;

    private LocalDateTime submittedAt;

    private String message;

}
