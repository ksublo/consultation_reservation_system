package consultation_reservation_backend.service;

import consultation_reservation_backend.api.NotificationResponse;
import consultation_reservation_backend.api.ApiException;
import consultation_reservation_backend.domain.*;
import consultation_reservation_backend.repository.NotificationRepository;
import consultation_reservation_backend.security.AuthenticatedUser;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class NotificationService {
  private final NotificationRepository notifications;

  public NotificationService(NotificationRepository notifications) {
    this.notifications = notifications;
  }

  public void create(
      AppUser recipient, Reservation reservation, String type, String title, String message) {
    notifications.save(new Notification(recipient, reservation, type, title, message));
  }

  @Transactional(readOnly = true)
  public List<NotificationResponse> list(AuthenticatedUser actor) {
    if (actor == null)
      throw new ApiException(HttpStatus.UNAUTHORIZED, "Authentication is required.");
    return notifications
        .findByRecipientIdAndReadAtIsNullOrderByCreatedAtDesc(actor.id())
        .stream()
        .map(NotificationResponse::from)
        .toList();
  }

  @Transactional
  public void markRead(AuthenticatedUser actor, UUID notificationId) {
    if (actor == null)
      throw new ApiException(HttpStatus.UNAUTHORIZED, "Authentication is required.");
    notifications
        .findByIdAndRecipientId(notificationId, actor.id())
        .ifPresent(Notification::markRead);
  }
}
