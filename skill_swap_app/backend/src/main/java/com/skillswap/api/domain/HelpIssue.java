package com.skillswap.api.domain;

import com.skillswap.api.user.UserEntity;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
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
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "help_issues")
public class HelpIssue {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "author_id", nullable = false)
    private UserEntity author;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, length = 5000)
    private String description;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "help_issue_tags", joinColumns = @JoinColumn(name = "issue_id"))
    @Column(name = "tag", nullable = false, length = 50)
    private List<String> tags = new ArrayList<>();

    @Column(nullable = false, length = 20)
    private String priority;

    @Column(nullable = false, length = 20)
    private String status = "open";

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected HelpIssue() {
    }

    public HelpIssue(UserEntity author, String title, String description, List<String> tags, String priority) {
        this.author = author;
        this.title = title;
        this.description = description;
        this.tags = new ArrayList<>(tags);
        this.priority = priority;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }

    public UUID getId() { return id; }
    public UserEntity getAuthor() { return author; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public List<String> getTags() { return List.copyOf(tags); }
    public String getPriority() { return priority; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }

    public void update(String nextStatus, String nextPriority) {
        if (nextStatus != null) status = nextStatus;
        if (nextPriority != null) priority = nextPriority;
    }
}
