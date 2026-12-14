package com.dynamicForm.submissionservice.service;
import com.dynamicForm.submissionservice.dto.request.SubmissionRequest;
import com.dynamicForm.submissionservice.dto.response.SubmissionResponse;
import com.dynamicForm.submissionservice.entity.S0001;
import com.dynamicForm.submissionservice.entity.S0001_Answer;
import com.dynamicForm.submissionservice.repository.S0001Repository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class S0001Service {

    private final S0001Repository submissionRepository;

    @Transactional
    public SubmissionResponse submitForm(
            Long formId,
            SubmissionRequest request,
            String submittedBy) {

        if (request.getAnswers() == null || request.getAnswers().isEmpty()) {
            throw new IllegalArgumentException("Submission answers cannot be empty");
        }

        // Create submission record
        S0001 submission = new S0001();

        submission.setFormId(formId);
        submission.setSubmittedBy(submittedBy);
        submission.setSubmittedAt(LocalDateTime.now());

        // Create answer records
        for (Map.Entry<String, Object> entry : request.getAnswers().entrySet()) {

            S0001_Answer answer = new S0001_Answer();
            answer.setSubmission(submission);
            answer.setFieldKey(entry.getKey());
            answer.setAnswer(String.valueOf(entry.getValue()));

            // Add answer to parent submission
            submission.getAnswers().add(answer);
        }

        // Save parent and child records together
        S0001 savedSubmission = submissionRepository.save(submission);

        return new SubmissionResponse(
                savedSubmission.getId(),
                savedSubmission.getFormId(),
                savedSubmission.getSubmittedAt(),
                "Form submitted successfully"
        );
    }
}
