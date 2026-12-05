package consultation_reservation_backend;

import consultation_reservation_backend.service.ReservationExpiryScheduler;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

@SpringBootTest(
    properties = {
      "spring.datasource.url=jdbc:postgresql://localhost:5432/consultation_reservation",
      "spring.datasource.username=consultation_reservation",
      "spring.datasource.password=change-me"
    })
class ConsultationReservationBackendApplicationTests {
  @MockitoBean ReservationExpiryScheduler expiryScheduler;

  @Test
  void contextLoads() {}
}
