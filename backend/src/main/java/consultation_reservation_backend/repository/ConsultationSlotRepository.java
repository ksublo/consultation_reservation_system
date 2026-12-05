package consultation_reservation_backend.repository;

import consultation_reservation_backend.domain.ConsultationSlot;
import consultation_reservation_backend.domain.ReservationStatus;
import consultation_reservation_backend.domain.SlotStatus;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import java.util.Optional;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ConsultationSlotRepository extends JpaRepository<ConsultationSlot, UUID> {
  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("select slot from ConsultationSlot slot where slot.id = :id")
  Optional<ConsultationSlot> findByIdForUpdate(@Param("id") UUID id);

  List<ConsultationSlot> findByTeacher_IdAndStartsAtGreaterThanEqualOrderByStartsAt(
      UUID teacherId, OffsetDateTime from);

  @Query(
      """
            select slot from ConsultationSlot slot
            where slot.status = :slotStatus
              and slot.startsAt > :reservationCutoff
              and slot.startsAt >= :from
              and not exists (select reservation from Reservation reservation where reservation.slot = slot and reservation.status in :reservationStatuses)
            order by slot.startsAt
            """)
  List<ConsultationSlot> findAvailable(
      @Param("slotStatus") SlotStatus slotStatus,
      @Param("reservationCutoff") OffsetDateTime reservationCutoff,
      @Param("from") OffsetDateTime from,
      @Param("reservationStatuses") List<ReservationStatus> reservationStatuses);
}
