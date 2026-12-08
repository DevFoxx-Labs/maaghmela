-- Rollback of 0001. LOCAL / throwaway databases only: lib/db/migrate.ts refuses `down`
-- unless DB_ENV is "local" or "test" (database-safety rule: no DROP on staging/production).
DROP TABLE IF EXISTS feature_flags;
DROP TABLE IF EXISTS rate_limits;
DROP TRIGGER IF EXISTS audit_log_append_only ON audit_log;
DROP TRIGGER IF EXISTS consent_records_append_only ON consent_records;
DROP TABLE IF EXISTS audit_log;
DROP TABLE IF EXISTS consent_records;
DROP FUNCTION IF EXISTS forbid_change();
DROP TABLE IF EXISTS shop_reports;
DROP TABLE IF EXISTS field_visits;
DROP TABLE IF EXISTS allotment_matches;
DROP TABLE IF EXISTS allotment_records;
DROP TABLE IF EXISTS shop_photos;
DROP TABLE IF EXISTS shop_revisions;
DROP TABLE IF EXISTS shops;
DROP TABLE IF EXISTS shop_categories;
DROP TABLE IF EXISTS otp_challenges;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS users;
