package com.dynamicForm.submissionservice.repository;

import com.dynamicForm.submissionservice.entity.S0001_Answer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface S0001AnswerRepository extends JpaRepository<S0001_Answer, Long> {

    List<S0001_Answer> findBySubmissionId(Long submissionId);

}
