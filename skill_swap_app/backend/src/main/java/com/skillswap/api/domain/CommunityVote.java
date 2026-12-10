package com.skillswap.api.domain;

import com.skillswap.api.user.UserEntity;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.util.UUID;

@Entity
@Table(name = "community_votes", uniqueConstraints = {
        @UniqueConstraint(name = "uk_vote_user_post", columnNames = {"user_id", "post_id"})
})
public class CommunityVote {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "post_id", nullable = false)
    private CommunityPost post;

    protected CommunityVote() {
    }

    public CommunityVote(UserEntity user, CommunityPost post) {
        this.user = user;
        this.post = post;
    }
}
