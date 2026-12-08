package consultation_reservation_backend.api;

import consultation_reservation_backend.service.NotificationService;
import consultation_reservation_backend.security.AuthenticatedUser;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
  private final NotificationService notifications;

  public NotificationController(NotificationService notifications) {
    this.notifications = notifications;
  }

  @GetMapping
  public List<NotificationResponse> list(@AuthenticationPrincipal AuthenticatedUser actor) {
    return notifications.list(actor);
  }

  @PostMapping("/{notificationId}/read")
  public void markRead(
      @PathVariable UUID notificationId, @AuthenticationPrincipal AuthenticatedUser actor) {
    notifications.markRead(actor, notificationId);
  }
}
