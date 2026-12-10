package com.skillswap.api.api;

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
import com.skillswap.api.service.ContentService;
import com.skillswap.api.user.UserEntity;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ContentController {
    private final ContentService contentService;

    public ContentController(ContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping("/posts")
    public List<PostResponse> listPosts(@RequestParam(required = false) String channel) {
        return contentService.listPosts(channel);
    }

    @PostMapping("/posts")
    public PostResponse createPost(@Valid @RequestBody CreatePostRequest request,
                                   @AuthenticationPrincipal UserEntity user) {
        return contentService.createPost(request, user);
    }

    @PatchMapping("/posts/{id}")
    public PostResponse patchPost(@PathVariable UUID id, @Valid @RequestBody PatchPostRequest request,
                                  @AuthenticationPrincipal UserEntity user) {
        return contentService.patchPost(id, request, user);
    }

    @PostMapping("/posts/{id}/vote")
    public VoteResponse toggleVote(@PathVariable UUID id, @AuthenticationPrincipal UserEntity user) {
        return contentService.toggleVote(id, user);
    }

    @GetMapping("/issues")
    public List<IssueResponse> listIssues() {
        return contentService.listIssues();
    }

    @PostMapping("/issues")
    public IssueResponse createIssue(@Valid @RequestBody CreateIssueRequest request,
                                     @AuthenticationPrincipal UserEntity user) {
        return contentService.createIssue(request, user);
    }

    @PatchMapping("/issues/{id}")
    public IssueResponse patchIssue(@PathVariable UUID id, @Valid @RequestBody PatchIssueRequest request,
                                    @AuthenticationPrincipal UserEntity user) {
        return contentService.patchIssue(id, request, user);
    }

    @GetMapping("/problems")
    public List<ProblemResponse> listProblems() {
        return contentService.listProblems();
    }

    @PostMapping("/problems")
    public ProblemResponse createProblem(@Valid @RequestBody CreateProblemRequest request,
                                          @AuthenticationPrincipal UserEntity user) {
        return contentService.createProblem(request, user);
    }

    @PostMapping("/problems/{id}/accept")
    public ProblemResponse acceptProblem(@PathVariable UUID id, @AuthenticationPrincipal UserEntity user) {
        return contentService.acceptProblem(id, user);
    }

    @PatchMapping("/problems/{id}")
    public ProblemResponse patchProblem(@PathVariable UUID id, @Valid @RequestBody PatchProblemRequest request,
                                        @AuthenticationPrincipal UserEntity user) {
        return contentService.patchProblem(id, request, user);
    }
}
