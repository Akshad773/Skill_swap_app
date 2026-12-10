package com.skillswap.api.service;

import com.skillswap.api.api.ContentDtos.AuthorDto;
import com.skillswap.api.api.ContentDtos.CreateIssueRequest;
import com.skillswap.api.api.ContentDtos.CreatePostRequest;
import com.skillswap.api.api.ContentDtos.CreateProblemRequest;
import com.skillswap.api.api.ContentDtos.IssueResponse;
import com.skillswap.api.api.ContentDtos.PatchIssueRequest;
import com.skillswap.api.api.ContentDtos.PatchPostRequest;
import com.skillswap.api.api.ContentDtos.PatchProblemRequest;
import com.skillswap.api.api.ContentDtos.PostResponse;
import com.skillswap.api.api.ContentDtos.ProblemResponse;
import com.skillswap.api.api.ContentDtos.VoteResponse;
import com.skillswap.api.common.ApiException;
import com.skillswap.api.domain.BountyProblem;
import com.skillswap.api.domain.CommunityPost;
import com.skillswap.api.domain.CommunityVote;
import com.skillswap.api.domain.HelpIssue;
import com.skillswap.api.repository.BountyProblemRepository;
import com.skillswap.api.repository.CommunityPostRepository;
import com.skillswap.api.repository.CommunityVoteRepository;
import com.skillswap.api.repository.HelpIssueRepository;
import com.skillswap.api.user.UserEntity;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContentService {
    private final CommunityPostRepository postRepository;
    private final CommunityVoteRepository voteRepository;
    private final HelpIssueRepository issueRepository;
    private final BountyProblemRepository problemRepository;

    public ContentService(
            CommunityPostRepository postRepository,
            CommunityVoteRepository voteRepository,
            HelpIssueRepository issueRepository,
            BountyProblemRepository problemRepository) {
        this.postRepository = postRepository;
        this.voteRepository = voteRepository;
        this.issueRepository = issueRepository;
        this.problemRepository = problemRepository;
    }

    @Transactional(readOnly = true)
    public List<PostResponse> listPosts(String channel) {
        return postRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream()
                .filter(post -> channel == null || channel.isBlank() || post.getChannel().equalsIgnoreCase(channel))
                .map(this::postResponse)
                .toList();
    }

    @Transactional
    public PostResponse createPost(CreatePostRequest request, UserEntity author) {
        String channel = request.channel().trim().toLowerCase(Locale.ROOT);
        CommunityPost post = postRepository.save(new CommunityPost(author, channel, request.content().trim()));
        return postResponse(post);
    }

    @Transactional
    public PostResponse patchPost(UUID id, PatchPostRequest request, UserEntity currentUser) {
        CommunityPost post = postRepository.findById(id)
                .orElseThrow(() -> notFound("Post not found"));
        requireOwner(post.getAuthor(), currentUser, "Only the post author can edit it");
        String channel = request.channel() == null ? null : request.channel().trim().toLowerCase(Locale.ROOT);
        String content = request.content() == null ? null : request.content().trim();
        post.update(channel, content);
        return postResponse(post);
    }

    @Transactional
    public VoteResponse toggleVote(UUID postId, UserEntity currentUser) {
        CommunityPost post = postRepository.findById(postId)
                .orElseThrow(() -> notFound("Post not found"));
        var existing = voteRepository.findByPost_IdAndUser_Id(postId, currentUser.getId());
        boolean voted;
        if (existing.isPresent()) {
            voteRepository.delete(existing.get());
            post.removeUpvote();
            voted = false;
        } else {
            voteRepository.save(new CommunityVote(currentUser, post));
            post.addUpvote();
            voted = true;
        }
        return new VoteResponse(voted, post.getUpvotes());
    }

    @Transactional(readOnly = true)
    public List<IssueResponse> listIssues() {
        return issueRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream()
                .map(this::issueResponse)
                .toList();
    }

    @Transactional
    public IssueResponse createIssue(CreateIssueRequest request, UserEntity author) {
        String priority = normalize(request.priority(), List.of("high", "medium", "low"), "Priority");
        HelpIssue issue = issueRepository.save(new HelpIssue(
                author,
                request.title().trim(),
                request.description().trim(),
                safeTags(request.tags()),
                capitalize(priority)));
        return issueResponse(issue);
    }

    @Transactional
    public IssueResponse patchIssue(UUID id, PatchIssueRequest request, UserEntity currentUser) {
        HelpIssue issue = issueRepository.findById(id)
                .orElseThrow(() -> notFound("Issue not found"));
        requireOwner(issue.getAuthor(), currentUser, "Only the issue author can edit it");
        String status = request.status() == null ? null
                : normalize(request.status(), List.of("open", "in-progress", "solved"), "Status");
        String priority = request.priority() == null ? null
                : capitalize(normalize(request.priority(), List.of("high", "medium", "low"), "Priority"));
        issue.update(status, priority);
        return issueResponse(issue);
    }

    @Transactional(readOnly = true)
    public List<ProblemResponse> listProblems() {
        return problemRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream()
                .map(this::problemResponse)
                .toList();
    }

    @Transactional
    public ProblemResponse createProblem(CreateProblemRequest request, UserEntity author) {
        String difficulty = capitalize(normalize(
                request.difficulty(), List.of("easy", "medium", "hard"), "Difficulty"));
        BountyProblem problem = problemRepository.save(new BountyProblem(
                author,
                request.title().trim(),
                request.description().trim(),
                difficulty,
                request.reward(),
                safeTags(request.tags())));
        return problemResponse(problem);
    }

    @Transactional
    public ProblemResponse acceptProblem(UUID id, UserEntity currentUser) {
        BountyProblem problem = problemRepository.findById(id)
                .orElseThrow(() -> notFound("Problem not found"));
        if (!"open".equals(problem.getStatus())) {
            throw new ApiException(HttpStatus.CONFLICT, "This problem is no longer open");
        }
        if (problem.getAuthor().getId().equals(currentUser.getId())) {
            problem.markSolved();
        } else {
            problem.accept(currentUser);
        }
        return problemResponse(problem);
    }

    @Transactional
    public ProblemResponse patchProblem(UUID id, PatchProblemRequest request, UserEntity currentUser) {
        BountyProblem problem = problemRepository.findById(id)
                .orElseThrow(() -> notFound("Problem not found"));
        requireOwner(problem.getAuthor(), currentUser, "Only the problem author can update its status");
        String status = normalize(request.status(), List.of("open", "in-progress", "solved"), "Status");
        if ("solved".equals(status) && !"solved".equals(problem.getStatus())) {
            problem.markSolved();
            if (problem.getSolver() != null) {
                problem.getSolver().addXp(problem.getReward());
            }
        } else if ("open".equals(status)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "A problem cannot be reopened through this endpoint");
        }
        return problemResponse(problem);
    }

    private PostResponse postResponse(CommunityPost post) {
        return new PostResponse(
                post.getId().toString(), authorResponse(post.getAuthor()), post.getChannel(), post.getContent(),
                post.getUpvotes(), post.getComments(), relativeTime(post.getCreatedAt()), post.isPinned(), post.isTrending());
    }

    private IssueResponse issueResponse(HelpIssue issue) {
        return new IssueResponse(
                issue.getId().toString(), issue.getTitle(), issue.getDescription(), issue.getTags(),
                issue.getPriority(), issue.getStatus(), relativeTime(issue.getCreatedAt()), authorResponse(issue.getAuthor()));
    }

    private ProblemResponse problemResponse(BountyProblem problem) {
        return new ProblemResponse(
                problem.getId().toString(), problem.getTitle(), problem.getDescription(), problem.getDifficulty(),
                problem.getReward(), problem.getStatus(), authorResponse(problem.getAuthor()),
                problem.getSolver() == null ? null : authorResponse(problem.getSolver()),
                problem.getTags(), relativeTime(problem.getCreatedAt()));
    }

    private AuthorDto authorResponse(UserEntity user) {
        String username = "@" + user.getEmail().substring(0, user.getEmail().indexOf('@'));
        return new AuthorDto(user.getId().toString(), user.getName(), username, null, "Member", 0, 0,
                List.of(), user.getXp(), "");
    }

    private String relativeTime(Instant createdAt) {
        long seconds = Math.max(0, Duration.between(createdAt, Instant.now()).getSeconds());
        if (seconds < 60) return "Just now";
        if (seconds < 3600) return (seconds / 60) + "m ago";
        if (seconds < 86400) return (seconds / 3600) + "h ago";
        return (seconds / 86400) + "d ago";
    }

    private List<String> safeTags(List<String> tags) {
        return tags == null ? List.of() : tags.stream().map(String::trim).filter(tag -> !tag.isEmpty()).distinct().toList();
    }

    private String normalize(String value, List<String> allowed, String label) {
        String normalized = value == null ? "" : value.trim().toLowerCase(Locale.ROOT);
        if (!allowed.contains(normalized)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid " + label.toLowerCase(Locale.ROOT));
        }
        return normalized;
    }

    private String capitalize(String value) {
        return value.substring(0, 1).toUpperCase(Locale.ROOT) + value.substring(1);
    }

    private void requireOwner(UserEntity owner, UserEntity currentUser, String message) {
        if (!owner.getId().equals(currentUser.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN, message);
        }
    }

    private ApiException notFound(String message) {
        return new ApiException(HttpStatus.NOT_FOUND, message);
    }
}
