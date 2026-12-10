package com.skillswap.api.config;

import com.skillswap.api.domain.BountyProblem;
import com.skillswap.api.domain.CommunityPost;
import com.skillswap.api.domain.HelpIssue;
import com.skillswap.api.repository.BountyProblemRepository;
import com.skillswap.api.repository.CommunityPostRepository;
import com.skillswap.api.repository.HelpIssueRepository;
import com.skillswap.api.user.UserEntity;
import com.skillswap.api.user.UserRepository;
import java.util.List;
import java.util.UUID;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DemoDataInitializer {
    @Bean
    CommandLineRunner seedDemoContent(
            UserRepository userRepository,
            CommunityPostRepository postRepository,
            HelpIssueRepository issueRepository,
            BountyProblemRepository problemRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            if (postRepository.count() > 0 || issueRepository.count() > 0 || problemRepository.count() > 0) {
                return;
            }

            UserEntity community = userRepository.save(new UserEntity(
                    "SkillSwap Community",
                    "community@skillswap.local",
                    passwordEncoder.encode(UUID.randomUUID().toString())));

            postRepository.saveAll(List.of(
                    new CommunityPost(community, "general", "Welcome to SkillSwap. Share a skill you are learning or teaching."),
                    new CommunityPost(community, "python", "Python learners: what project are you building this week?"),
                    new CommunityPost(community, "design", "Share a recent design challenge and get feedback from the community.")));

            issueRepository.saveAll(List.of(
                    new HelpIssue(community, "Looking for a React mentor", "I would like guidance with React hooks and state management.", List.of("React.js", "Hooks"), "Medium"),
                    new HelpIssue(community, "Need help with SQL performance", "I am trying to understand how to optimize a slow query.", List.of("SQL", "Database"), "High")));

            problemRepository.saveAll(List.of(
                    new BountyProblem(community, "Make a responsive card layout", "Create a card grid that adapts cleanly to mobile screens.", "Easy", 30, List.of("CSS", "Responsive")),
                    new BountyProblem(community, "Explain a React effect loop", "Help identify why an effect runs repeatedly and suggest a fix.", "Medium", 50, List.of("React.js", "Hooks"))));
        };
    }
}
