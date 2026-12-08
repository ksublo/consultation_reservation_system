package consultation_reservation_backend.repository;

import consultation_reservation_backend.domain.AppUser;
import consultation_reservation_backend.domain.UserRole;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AppUserRepository extends JpaRepository<AppUser, UUID> {
  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("select user from AppUser user where user.id = :id")
  Optional<AppUser> findByIdForUpdate(@Param("id") UUID id);

  Optional<AppUser> findByLoginIgnoreCase(String login);

  List<AppUser> findDistinctByRolesContainingOrderByLastNameAscFirstNameAsc(UserRole role);
}
