package com.skillswap.api;

import static org.assertj.core.api.Assertions.assertThat;

import com.skillswap.api.api.ContentDtos.CreatePostRequest;
import com.skillswap.api.api.ContentDtos.PostResponse;
import com.skillswap.api.auth.AuthDtos.AuthResponse;
import com.skillswap.api.auth.AuthDtos.RegisterRequest;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ApiIntegrationTest {
    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void registrationTokenCanCreateAPost() {
        String email = "test-" + UUID.randomUUID() + "@example.test";
        ResponseEntity<AuthResponse> registration = restTemplate.postForEntity(
                "/api/auth/register",
                new RegisterRequest("Integration Tester", email, "test-password-123"),
                AuthResponse.class);

        assertThat(registration.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(registration.getBody()).isNotNull();
        assertThat(registration.getBody().token()).isNotBlank();

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(registration.getBody().token());
        headers.setContentType(MediaType.APPLICATION_JSON);
        ResponseEntity<PostResponse> created = restTemplate.exchange(
                "/api/posts",
                HttpMethod.POST,
                new HttpEntity<>(new CreatePostRequest("general", "Persistent API test post"), headers),
                PostResponse.class);

        assertThat(created.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(created.getBody()).isNotNull();
        assertThat(created.getBody().content()).isEqualTo("Persistent API test post");
        assertThat(created.getBody().author().name()).isEqualTo("Integration Tester");
    }

    @Test
    void anonymousUsersCannotCreatePosts() {
        ResponseEntity<String> response = restTemplate.postForEntity(
                "/api/posts",
                new CreatePostRequest("general", "Should be rejected"),
                String.class);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.UNAUTHORIZED);
    }
}
