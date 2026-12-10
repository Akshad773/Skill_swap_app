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
@Table(name = "bounty_problems")
public class BountyProblem {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "author_id", nullable = false)
    private UserEntity author;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "solver_id")
    private UserEntity solver;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, length = 5000)
    private String description;

    @Column(nullable = false, length = 20)
    private String difficulty;

    @Column(nullable = false)
    private int reward;

    @Column(nullable = false, length = 20)
    private String status = "open";

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "bounty_problem_tags", joinColumns = @JoinColumn(name = "problem_id"))
    @Column(name = "tag", nullable = false, length = 50)
    private List<String> tags = new ArrayList<>();

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected BountyProblem() {
    }

    public BountyProblem(UserEntity author, String title, String description, String difficulty, int reward, List<String> tags) {
        this.author = author;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.reward = reward;
        this.tags = new ArrayList<>(tags);
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }

    public UUID getId() { return id; }
    public UserEntity getAuthor() { return author; }
    public UserEntity getSolver() { return solver; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getDifficulty() { return difficulty; }
    public int getReward() { return reward; }
    public String getStatus() { return status; }
    public List<String> getTags() { return List.copyOf(tags); }
    public Instant getCreatedAt() { return createdAt; }

    public void accept(UserEntity user) {
        solver = user;
        status = "in-progress";
    }

    public void markSolved() {
        status = "solved";
    }
}
