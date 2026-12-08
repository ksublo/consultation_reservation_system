package consultation_reservation_backend;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import consultation_reservation_backend.api.NotificationController;
import consultation_reservation_backend.api.UserController;
import consultation_reservation_backend.config.SecurityConfig;
import consultation_reservation_backend.config.TimeConfiguration;
import consultation_reservation_backend.domain.UserRole;
import consultation_reservation_backend.security.AuthenticatedUser;
import consultation_reservation_backend.security.BearerTokenFilter;
import consultation_reservation_backend.service.AuthService;
import consultation_reservation_backend.service.NotificationService;
import consultation_reservation_backend.service.UserService;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;

@WebMvcTest({NotificationController.class, UserController.class})
@Import({SecurityConfig.class, TimeConfiguration.class, BearerTokenFilter.class})
class NotificationAuthorizationTests {
  @Autowired MockMvc mvc;
  @MockitoBean AuthService auth;
  @MockitoBean NotificationService notifications;
  @MockitoBean UserService users;

  private final UUID token = UUID.randomUUID();
  private final AuthenticatedUser actor = new AuthenticatedUser(UUID.randomUUID(), UserRole.STUDENT);

  @BeforeEach
  void authenticate() {
    when(auth.authenticate(token)).thenReturn(actor);
    when(notifications.list(actor)).thenReturn(List.of());
  }

  @Test
  void notificationListAlwaysUsesAuthenticatedRecipientEvenIfQueryContainsAnotherId()
      throws Exception {
    mvc.perform(
            get("/api/notifications")
                .header("Authorization", "Bearer " + token)
                .param("userId", UUID.randomUUID().toString()))
        .andExpect(status().isOk());

    verify(notifications).list(actor);
  }

  @Test
  void markingReadUsesAuthenticatedRecipientEvenIfQueryContainsAnotherId() throws Exception {
    UUID notificationId = UUID.randomUUID();
    mvc.perform(
            post("/api/notifications/" + notificationId + "/read")
                .header("Authorization", "Bearer " + token)
                .param("userId", UUID.randomUUID().toString()))
        .andExpect(status().isOk());

    verify(notifications).markRead(actor, notificationId);
  }

  @Test
  void authenticatedUserCannotCreateAnotherAccountThroughApi() throws Exception {
    mvc.perform(
            post("/api/users")
                .header("Authorization", "Bearer " + token)
                .contentType("application/json")
                .content(
                    """
                    {"role":"TEACHER","firstName":"Intruder","lastName":"Teacher",
                     "login":"BAD0001","email":"intruder@example.test","password":"unused"}
                    """))
        .andExpect(status().is4xxClientError());

    verifyNoInteractions(users);
  }
}
