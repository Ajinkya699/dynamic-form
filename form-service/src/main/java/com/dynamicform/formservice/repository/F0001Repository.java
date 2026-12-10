package com.dynamicform.formservice.repository;

import com.dynamicform.formservice.entity.F0001;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface F0001Repository extends JpaRepository<F0001, Long> {

    List<F0001> findAllByOwnerEmail(String ownerEmail);

    Optional<F0001> findByIdAndOwnerEmail(Long id, String ownerEmail);
}