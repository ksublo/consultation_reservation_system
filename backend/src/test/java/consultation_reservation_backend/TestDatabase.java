package consultation_reservation_backend;

/** Connection settings for test-only PostgreSQL instances. */
final class TestDatabase {
  private static final String HOST = System.getenv().getOrDefault("TEST_POSTGRES_HOST", "localhost");
  private static final String PORT = System.getenv().getOrDefault("TEST_POSTGRES_PORT", "5432");
  private static final String USER =
      System.getenv().getOrDefault("TEST_POSTGRES_USER", "consultation_reservation");
  private static final String PASSWORD =
      System.getenv().getOrDefault("TEST_POSTGRES_PASSWORD", "change-me");

  private TestDatabase() {}

  static String url() {
    return "jdbc:postgresql://" + HOST + ":" + PORT + "/consultation_reservation";
  }

  static String url(String schema) {
    return url() + "?currentSchema=" + schema + ",public";
  }

  static String user() {
    return USER;
  }

  static String password() {
    return PASSWORD;
  }
}
