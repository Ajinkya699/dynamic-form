package com.dynamicForm.submissionservice.controller;

import com.dynamicForm.submissionservice.dto.request.SubmissionRequest;
import com.dynamicForm.submissionservice.dto.response.SubmissionResponse;
import com.dynamicForm.submissionservice.service.S0001Service;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/submissions")
@RequiredArgsConstructor
public class S0001Controller {

    private final S0001Service submissionService;

    @PostMapping("/{formId}")
    public ResponseEntity<SubmissionResponse> submitForm(
            @PathVariable Long formId,
            @RequestBody SubmissionRequest request,
            Principal principal) {

        String submittedBy = principal != null
                ? principal.getName()
                : null;

        SubmissionResponse response = submissionService.submitForm(
                formId,
                request,
                submittedBy
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}