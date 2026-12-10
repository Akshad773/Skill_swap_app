package com.skillswap.api.domain;

import com.skillswap.api.user.UserEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "community_posts")
public class CommunityPost {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "author_id", nullable = false)
    private UserEntity author;

    @Column(nullable = false, length = 40)
    private String channel;

    @Column(nullable = false, length = 5000)
    private String content;

    @Column(nullable = false)
    private int upvotes;

    @Column(nullable = false)
    private int comments;

    @Column(nullable = false)
    private boolean pinned;

    @Column(nullable = false)
    private boolean trending;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected CommunityPost() {
    }

    public CommunityPost(UserEntity author, String channel, String content) {
        this.author = author;
        this.channel = channel;
        this.content = content;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }

    public UUID getId() { return id; }
    public UserEntity getAuthor() { return author; }
    public String getChannel() { return channel; }
    public String getContent() { return content; }
    public int getUpvotes() { return upvotes; }
    public int getComments() { return comments; }
    public boolean isPinned() { return pinned; }
    public boolean isTrending() { return trending; }
    public Instant getCreatedAt() { return createdAt; }

    public void update(String nextChannel, String nextContent) {
        if (nextChannel != null) channel = nextChannel;
        if (nextContent != null) content = nextContent;
    }

    public void addUpvote() { upvotes++; }
    public void removeUpvote() { upvotes = Math.max(0, upvotes - 1); }
}
