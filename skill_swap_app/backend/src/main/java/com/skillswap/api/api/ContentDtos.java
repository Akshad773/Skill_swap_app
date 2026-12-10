package com.skillswap.api.api;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public final class ContentDtos {
    private ContentDtos() {
    }

    public record AuthorDto(
            String id,
            String name,
            String username,
            String avatar,
            String title,
            double rating,
            int sessions,
            List<String> skills,
            int xp,
            String badge) {
    }

    public record PostResponse(
            String id,
            AuthorDto author,
            String channel,
            String content,
            int upvotes,
            int comments,
            String time,
            boolean pinned,
            boolean trending) {
    }

    public record CreatePostRequest(
            @NotBlank(message = "Channel is required") @Size(max = 40, message = "Channel is too long") String channel,
            @NotBlank(message = "Post content is required") @Size(max = 5000, message = "Post is too long") String content) {
    }

    public record PatchPostRequest(
            @Size(max = 40, message = "Channel is too long") String channel,
            @Size(max = 5000, message = "Post is too long") String content) {
    }

    public record VoteResponse(boolean voted, int upvotes) {
    }

    public record IssueResponse(
            String id,
            String title,
            String desc,
            List<String> tags,
            String priority,
            String status,
            String time,
            AuthorDto author) {
    }

    public record CreateIssueRequest(
            @NotBlank(message = "Issue title is required") @Size(max = 180, message = "Title is too long") String title,
            @NotBlank(message = "Issue description is required") @Size(max = 5000, message = "Description is too long") String description,
            @Size(max = 5, message = "Choose no more than 5 tags") List<@Size(max = 50) String> tags,
            @NotBlank(message = "Priority is required") String priority) {
    }

    public record PatchIssueRequest(String status, String priority) {
    }

    public record ProblemResponse(
            String id,
            String title,
            String desc,
            String difficulty,
            int reward,
            String status,
            AuthorDto author,
            AuthorDto solver,
            List<String> tags,
            String time) {
    }

    public record CreateProblemRequest(
            @NotBlank(message = "Problem title is required") @Size(max = 180, message = "Title is too long") String title,
            @NotBlank(message = "Problem description is required") @Size(max = 5000, message = "Description is too long") String description,
            @NotBlank(message = "Difficulty is required") String difficulty,
            @Min(value = 1, message = "Reward must be at least 1") @Max(value = 100000, message = "Reward is too high") int reward,
            @Size(max = 5, message = "Choose no more than 5 tags") List<@Size(max = 50) String> tags) {
    }

    public record PatchProblemRequest(String status) {
    }
}
