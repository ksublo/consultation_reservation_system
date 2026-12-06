-- C12 historical evidence recovery; this file is a query, NOT a recorded result.
-- Run only against the original session database with read-only credentials:
-- psql -X -v ON_ERROR_STOP=1 -f docs/evidence/C12_readback.sql
-- Preserve the actual output with execution date and database/build provenance.
-- A later readback proves current stored state, not the exact state on 5 Dec.
-- On 6 Dec 2026 a lookup of the reservation ID in this workstation's local
-- Compose database returned 0 rows. The original session output is unavailable.
-- No names, logins, passwords, tokens or free-text participant data are selected.
BEGIN READ ONLY;
SELECT id, slot_id, consultation_mode, status, created_at, confirmed_at,
       (SELECT count(*) FROM reservations r2
        WHERE r2.slot_id = r.slot_id AND r2.student_id = r.student_id
          AND r2.reason_title = 'C11-B') AS matching_request_count
FROM reservations r
WHERE id = 'be754318-0d17-465b-8054-1e378ad69419';

SELECT id, action, previous_status, new_status, created_at
FROM reservation_history
WHERE reservation_id = 'be754318-0d17-465b-8054-1e378ad69419'
ORDER BY created_at, id;

SELECT n.id, n.type, n.created_at, n.read_at IS NULL AS unread,
       n.recipient_user_id = s.teacher_id AS recipient_is_slot_teacher
FROM notifications n
JOIN reservations r ON r.id = n.reservation_id
JOIN consultation_slots s ON s.id = r.slot_id
WHERE r.id = 'be754318-0d17-465b-8054-1e378ad69419'
ORDER BY n.created_at, n.id;
COMMIT;
