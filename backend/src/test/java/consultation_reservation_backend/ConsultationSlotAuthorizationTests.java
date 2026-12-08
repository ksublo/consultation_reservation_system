package consultation_reservation_backend;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import consultation_reservation_backend.api.ApiException;
import consultation_reservation_backend.api.CreateSlotRequest;
import consultation_reservation_backend.domain.AppUser;
import consultation_reservation_backend.domain.UserRole;
import consultation_reservation_backend.repository.ConsultationSlotRepository;
import consultation_reservation_backend.security.AuthenticatedUser;
import consultation_reservation_backend.service.ConsultationSlotService;
import consultation_reservation_backend.service.UserService;
import java.time.Clock;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.http.HttpStatus;
import org.springframework.test.util.ReflectionTestUtils;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ConsultationSlotAuthorizationTests {
  @Mock ConsultationSlotRepository slots;
  @Mock UserService users;

  private ConsultationSlotService service;
  private AppUser teacher;
  private UUID teacherId;
  private OffsetDateTime startsAt;

  @BeforeEach
  void setUp() {
    service =
        new ConsultationSlotService(
            slots,
            users,
            Clock.fixed(Instant.parse("2030-01-07T08:00:00Z"), ZoneOffset.UTC));
    teacherId = UUID.randomUUID();
    teacher = new AppUser(UserRole.TEACHER, "Karel", "Cerny", "CER0001", "karel@example.test", "hash");
    ReflectionTestUtils.setField(teacher, "id", teacherId);
    startsAt = OffsetDateTime.parse("2030-01-08T10:00:00+01:00");
  }

  @Test
  void studentCannotCreateTeacherSlot() {
    var actor = new AuthenticatedUser(UUID.randomUUID(), UserRole.STUDENT);

    ApiException error =
        assertThrows(ApiException.class, () -> service.create(request(teacherId), actor));

    assertEquals(HttpStatus.FORBIDDEN, error.getStatus());
    verifyNoInteractions(users, slots);
  }

  @Test
  void teacherCannotCreateSlotForAnotherTeacher() {
    var actor = new AuthenticatedUser(teacherId, UserRole.TEACHER);

    ApiException error =
        assertThrows(ApiException.class, () -> service.create(request(UUID.randomUUID()), actor));

    assertEquals(HttpStatus.FORBIDDEN, error.getStatus());
    verifyNoInteractions(users, slots);
  }

  @Test
  void teacherCanCreateOwnSlot() {
    when(users.get(teacherId)).thenReturn(teacher);
    when(slots.saveAndFlush(any())).thenAnswer(invocation -> invocation.getArgument(0));
    var actor = new AuthenticatedUser(teacherId, UserRole.TEACHER);

    var result = service.create(request(teacherId), actor);

    assertEquals(teacherId, result.teacherId());
    verify(users).get(teacherId);
    verify(slots).saveAndFlush(any());
  }

  private CreateSlotRequest request(UUID requestedTeacherId) {
    return new CreateSlotRequest(
        requestedTeacherId, startsAt, startsAt.plusMinutes(30), true, true);
  }
}
