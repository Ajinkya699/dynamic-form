package com.dynamicForm.submissionservice.controller;

import com.dynamicForm.submissionservice.dto.request.SubmissionRequest;
import com.dynamicForm.submissionservice.dto.response.SubmissionResponse;
import com.dynamicForm.submissionservice.service.S0001Service;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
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
            Authentication authentication,
            HttpServletRequest httpRequest) {

        String submittedBy = authentication.getName();

        String token = httpRequest.getHeader("Authorization");

        return ResponseEntity.ok(
                submissionService.submitForm(formId, request, submittedBy, token)
        );
    }
}