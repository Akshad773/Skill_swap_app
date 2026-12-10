package com.skillswap.api.repository;

import com.skillswap.api.domain.CommunityVote;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityVoteRepository extends JpaRepository<CommunityVote, UUID> {
    Optional<CommunityVote> findByPost_IdAndUser_Id(UUID postId, UUID userId);
}
