package com.dynamicform.userservice.repository;

import com.dynamicform.userservice.entity.A0001;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface A0001Repository extends JpaRepository<A0001, Long> {

    Optional<A0001> findByEmail(String email);

    boolean existsByEmail(String email);
}