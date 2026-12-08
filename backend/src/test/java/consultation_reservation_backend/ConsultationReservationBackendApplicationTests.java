package consultation_reservation_backend;

import consultation_reservation_backend.service.ReservationExpiryScheduler;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

@SpringBootTest
class ConsultationReservationBackendApplicationTests {
  @MockitoBean ReservationExpiryScheduler expiryScheduler;

  @DynamicPropertySource
  static void database(DynamicPropertyRegistry properties) {
    properties.add("spring.datasource.url", TestDatabase::url);
    properties.add("spring.datasource.username", TestDatabase::user);
    properties.add("spring.datasource.password", TestDatabase::password);
  }

  @Test
  void contextLoads() {}
}
