package consultation_reservation_backend.service;

import consultation_reservation_backend.api.*;
import consultation_reservation_backend.domain.AppUser;
import consultation_reservation_backend.domain.UserRole;
import consultation_reservation_backend.repository.AppUserRepository;
import java.util.UUID;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class UserService {
  private final AppUserRepository users;

  public UserService(AppUserRepository users) {
    this.users = users;
  }

  public AppUser get(UUID id) {
    return users
        .findById(id)
        .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
  }

  public AppUser getForUpdate(UUID id) {
    return users
        .findByIdForUpdate(id)
        .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
  }

  @Transactional(readOnly = true)
  public List<UserResponse> teachers() {
    return users
        .findDistinctByRolesContainingOrderByLastNameAscFirstNameAsc(UserRole.TEACHER)
        .stream()
        .map(UserResponse::from)
        .toList();
  }
}
