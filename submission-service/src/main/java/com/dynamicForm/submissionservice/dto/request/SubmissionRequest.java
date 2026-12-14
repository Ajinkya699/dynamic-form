package com.dynamicForm.submissionservice.dto.request;

import lombok.Getter;
import lombok.Setter;
import java.util.Map;

@Getter
@Setter
public class SubmissionRequest {

    private Map<String, Object> answers;

}
