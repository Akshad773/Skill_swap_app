package com.skillswap.api.repository;

import com.skillswap.api.domain.HelpIssue;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HelpIssueRepository extends JpaRepository<HelpIssue, UUID> {
}
