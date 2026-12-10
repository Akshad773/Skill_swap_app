package com.skillswap.api.repository;

import com.skillswap.api.domain.CommunityPost;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityPostRepository extends JpaRepository<CommunityPost, UUID> {
}
