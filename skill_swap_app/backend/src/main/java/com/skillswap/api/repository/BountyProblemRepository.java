package com.skillswap.api.repository;

import com.skillswap.api.domain.BountyProblem;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BountyProblemRepository extends JpaRepository<BountyProblem, UUID> {
}
