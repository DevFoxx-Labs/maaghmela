-- 0001 — Shops directory (D1) + DPDP consent ledger (closes G-14 once wired).
-- Plan: docs/plan/shops-directory.md §5.2. Additive only; idempotent (IF NOT EXISTS).
-- Run ONLY through `pnpm db:migrate` (local) or the deploy pipeline (staging/production).
-- All times are UTC timestamptz. Money is not stored in D1.

CREATE TABLE IF NOT EXISTS schema_migrations (
  version     text PRIMARY KEY,
  applied_at  timestamptz NOT NULL DEFAULT now()
);

-- ── People and sign-in ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id                 bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  -- NULL only after account erasure (the row stays so consent proof keeps its user_id).
  phone_e164         text UNIQUE CHECK (phone_e164 IS NULL OR phone_e164 ~ '^\+91[6-9][0-9]{9}$'),
  phone_verified_at  timestamptz,
  name               text CHECK (char_length(name) BETWEEN 1 AND 80),
  role               text NOT NULL DEFAULT 'vendor'
                     CHECK (role IN ('vendor', 'field_agent', 'moderator', 'admin')),
  -- TOTP secret for staff, encrypted with AUTH_SECRET-derived key (lib/auth/totp.ts). Never plain.
  totp_secret_enc    text,
  totp_enabled_at    timestamptz,
  totp_last_step     bigint,          -- last accepted TOTP step: a code can't be replayed
  status             text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'deleted')),
  is_adult_confirmed boolean NOT NULL DEFAULT false,
  created_at         timestamptz NOT NULL DEFAULT now(),
  updated_at         timestamptz NOT NULL DEFAULT now(),
  deleted_at         timestamptz,
  CHECK (status = 'deleted' OR phone_e164 IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS sessions (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      bigint NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash   text NOT NULL UNIQUE,           -- sha256 of the cookie token; the token itself is never stored
  mfa_passed   boolean NOT NULL DEFAULT false, -- staff need true for staff routes
  created_at   timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz NOT NULL,
  revoked_at   timestamptz,
  ip_masked    text,
  user_agent   text CHECK (char_length(user_agent) <= 300)
);
CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions (user_id) WHERE revoked_at IS NULL;

CREATE TABLE IF NOT EXISTS otp_challenges (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  phone_hash  text NOT NULL,   -- HMAC of the phone; the OTP row never holds the number
  code_hash   text NOT NULL,   -- HMAC of the code
  purpose     text NOT NULL CHECK (purpose IN ('sign_in', 'field_signup')),
  attempts    smallint NOT NULL DEFAULT 0 CHECK (attempts BETWEEN 0 AND 10),
  expires_at  timestamptz NOT NULL,
  used_at     timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS otp_phone_idx ON otp_challenges (phone_hash, created_at DESC);

-- ── Directory ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS shop_categories (
  id       smallint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug     text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{2,40}$'),
  name_en  text NOT NULL,
  name_hi  text NOT NULL,
  icon     text NOT NULL DEFAULT 'store',
  sort     smallint NOT NULL DEFAULT 100,
  active   boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS shops (
  id                  bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  vendor_id           bigint NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  slug                text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{3,80}$'),
  name                text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
  category_id         smallint NOT NULL REFERENCES shop_categories(id) ON DELETE RESTRICT,
  description         text NOT NULL DEFAULT '' CHECK (char_length(description) <= 600),
  items_text          text NOT NULL DEFAULT '' CHECK (char_length(items_text) <= 600),
  hours               text NOT NULL DEFAULT '' CHECK (char_length(hours) <= 80),
  languages           text[] NOT NULL DEFAULT '{}',
  sector              text NOT NULL DEFAULT '' CHECK (char_length(sector) <= 40),
  landmark            text NOT NULL DEFAULT '' CHECK (char_length(landmark) <= 120),
  -- Mela area bounding box (Prayagraj Sangam region), generous; rounded to 5 decimals by the app.
  lat                 numeric(8,5) CHECK (lat IS NULL OR lat BETWEEN 25.30 AND 25.55),
  lng                 numeric(8,5) CHECK (lng IS NULL OR lng BETWEEN 81.75 AND 82.00),
  show_phone          boolean NOT NULL DEFAULT false,   -- separate, optional consent (ledger purpose 'show_phone')
  whatsapp            boolean NOT NULL DEFAULT false,
  status              text NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('draft', 'pending', 'published', 'rejected', 'paused', 'hidden')),
  reject_reason       text CHECK (char_length(reject_reason) <= 300),
  verification_level  text NOT NULL DEFAULT 'listed'
                      CHECK (verification_level IN ('listed', 'field_visited', 'allotment_matched')),
  verified_on         date,
  edition             smallint NOT NULL CHECK (edition BETWEEN 2026 AND 2100),
  open_reports        smallint NOT NULL DEFAULT 0 CHECK (open_reports >= 0),
  created_by          bigint REFERENCES users(id) ON DELETE SET NULL,   -- field agent, if assisted
  published_at        timestamptz,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now(),
  deleted_at          timestamptz
);
CREATE INDEX IF NOT EXISTS shops_public_idx ON shops (category_id, published_at DESC) WHERE status = 'published' AND deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS shops_vendor_idx ON shops (vendor_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS shops_queue_idx ON shops (updated_at) WHERE status = 'pending';

-- Edits to a published shop wait here; the live version stays until approved. One open revision per shop.
CREATE TABLE IF NOT EXISTS shop_revisions (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  shop_id      bigint NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  changes      jsonb NOT NULL,
  submitted_by bigint REFERENCES users(id) ON DELETE SET NULL,
  status       text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'superseded')),
  reviewer_id  bigint REFERENCES users(id) ON DELETE SET NULL,
  reason       text CHECK (char_length(reason) <= 300),
  created_at   timestamptz NOT NULL DEFAULT now(),
  decided_at   timestamptz
);
CREATE UNIQUE INDEX IF NOT EXISTS shop_revisions_one_open ON shop_revisions (shop_id) WHERE status = 'pending';

CREATE TABLE IF NOT EXISTS shop_photos (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  shop_id     bigint NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  storage_key text NOT NULL UNIQUE CHECK (storage_key ~ '^[a-z0-9/_-]{10,120}$'),  -- server-chosen random name
  width       smallint NOT NULL CHECK (width > 0),
  height      smallint NOT NULL CHECK (height > 0),
  status      text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  sort        smallint NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS shop_photos_shop_idx ON shop_photos (shop_id, sort);

-- Official allotment list rows (owner imports CSV). Holder name stored masked only.
CREATE TABLE IF NOT EXISTS allotment_records (
  id                 bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  edition            smallint NOT NULL,
  source             text NOT NULL CHECK (char_length(source) BETWEEN 3 AND 200),
  source_date        date NOT NULL,
  plot_ref           text NOT NULL CHECK (char_length(plot_ref) <= 60),
  sector             text NOT NULL DEFAULT '' CHECK (char_length(sector) <= 40),
  holder_name_masked text NOT NULL DEFAULT '' CHECK (char_length(holder_name_masked) <= 80),
  trade              text NOT NULL DEFAULT '' CHECK (char_length(trade) <= 120),
  imported_by        bigint REFERENCES users(id) ON DELETE SET NULL,
  imported_at        timestamptz NOT NULL DEFAULT now(),
  UNIQUE (edition, source, plot_ref)
);

CREATE TABLE IF NOT EXISTS allotment_matches (
  shop_id      bigint NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  record_id    bigint NOT NULL REFERENCES allotment_records(id) ON DELETE CASCADE,
  moderator_id bigint REFERENCES users(id) ON DELETE SET NULL,
  decided_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (shop_id, record_id)
);

CREATE TABLE IF NOT EXISTS field_visits (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  shop_id     bigint NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  agent_id    bigint REFERENCES users(id) ON DELETE SET NULL,
  photo_key   text CHECK (photo_key ~ '^[a-z0-9/_-]{10,120}$'),
  lat         numeric(8,5),
  lng         numeric(8,5),
  distance_m  integer CHECK (distance_m >= 0),
  visited_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS shop_reports (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  shop_id     bigint NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  reason      text NOT NULL CHECK (reason IN ('wrong_place', 'closed', 'fake', 'fraud', 'offensive', 'other')),
  note        text NOT NULL DEFAULT '' CHECK (char_length(note) <= 500),
  contact     text CHECK (char_length(contact) <= 120),   -- optional, deleted with the report
  ip_hash     text NOT NULL,
  status      text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'upheld', 'dismissed')),
  resolved_by bigint REFERENCES users(id) ON DELETE SET NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz
);
-- One open report per shop per IP: spam from one address can't hide a shop.
CREATE UNIQUE INDEX IF NOT EXISTS shop_reports_one_per_ip ON shop_reports (shop_id, ip_hash) WHERE status = 'open';

-- ── Compliance and security ──────────────────────────────────────────────────
-- Append-only (DPDP proof). No UPDATE/DELETE except legal erasure of an account (trigger below).
CREATE TABLE IF NOT EXISTS consent_records (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         bigint REFERENCES users(id) ON DELETE SET NULL,
  visitor_id      text CHECK (visitor_id ~ '^[A-Za-z0-9_-]{16,64}$'),
  purpose         text NOT NULL CHECK (char_length(purpose) BETWEEN 2 AND 40),
  status          text NOT NULL CHECK (status IN ('granted', 'denied', 'withdrawn')),
  method          text NOT NULL CHECK (method IN ('checkbox', 'signup_notice', 'field_assisted', 'cookie_banner', 'preferences', 'consent_settings')),
  source          text NOT NULL CHECK (source IN ('web', 'android', 'ios')),
  notice_version  text NOT NULL CHECK (char_length(notice_version) <= 300),
  ip_address      text,          -- masked (last IPv4 octet / IPv6 /48)
  user_agent      text CHECK (char_length(user_agent) <= 300),
  actor_id        bigint REFERENCES users(id) ON DELETE SET NULL,   -- field agent who assisted
  created_at      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS consent_user_idx ON consent_records (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS audit_log (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id   bigint REFERENCES users(id) ON DELETE SET NULL,
  action     text NOT NULL CHECK (char_length(action) <= 60),
  target     text CHECK (char_length(target) <= 80),
  detail     jsonb NOT NULL DEFAULT '{}'::jsonb,
  ip_masked  text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS audit_created_idx ON audit_log (created_at DESC);

CREATE OR REPLACE FUNCTION forbid_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  -- Users are never hard-deleted (erasure anonymises the row), so no FK action touches these rows.
  -- A legal erasure that must change a row sets `app.erasure = on` in its own transaction.
  IF TG_OP = 'UPDATE' AND current_setting('app.erasure', true) = 'on' THEN
    RETURN NEW;
  END IF;
  RAISE EXCEPTION '% is append-only', TG_TABLE_NAME;
END $$;

DROP TRIGGER IF EXISTS consent_records_append_only ON consent_records;
CREATE TRIGGER consent_records_append_only BEFORE UPDATE OR DELETE ON consent_records
  FOR EACH ROW EXECUTE FUNCTION forbid_change();
DROP TRIGGER IF EXISTS audit_log_append_only ON audit_log;
CREATE TRIGGER audit_log_append_only BEFORE UPDATE OR DELETE ON audit_log
  FOR EACH ROW EXECUTE FUNCTION forbid_change();

CREATE TABLE IF NOT EXISTS rate_limits (
  key          text NOT NULL,
  window_start timestamptz NOT NULL,
  count        integer NOT NULL DEFAULT 0,
  PRIMARY KEY (key, window_start)
);

-- Fail-closed flags: a feature is on only if its row exists AND enabled = true AND env allows it.
CREATE TABLE IF NOT EXISTS feature_flags (
  key        text PRIMARY KEY,
  enabled    boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO feature_flags (key, enabled) VALUES
  ('shops_directory', false),
  ('shops_signup', false),
  ('shops_reports', false)
ON CONFLICT (key) DO NOTHING;

-- Starting categories (plan §11.8, owner to confirm). Reference data, not demo data.
INSERT INTO shop_categories (slug, name_en, name_hi, icon, sort) VALUES
  ('puja-samagri',  'Puja samagri',                 'पूजा सामग्री',              'puja',     10),
  ('prasad-sweets', 'Prasad & sweets',              'प्रसाद और मिठाई',            'sweets',   20),
  ('food-tea',      'Food & tea',                   'भोजन और चाय',              'food',     30),
  ('bedding-tents', 'Blankets, bedding & tents',    'कंबल, बिस्तर और टेंट',        'bedding',  40),
  ('malas-idols',   'Rudraksh, malas & idols',      'रुद्राक्ष, माला और मूर्तियाँ',    'mala',     50),
  ('books',         'Books & religious literature', 'किताबें और धार्मिक साहित्य',     'books',    60),
  ('clothes',       'Clothes & shawls',             'कपड़े और शॉल',               'clothes',  70),
  ('toys-bangles',  'Toys & bangles',               'खिलौने और चूड़ियाँ',            'toys',     80),
  ('daily-needs',   'Daily needs',                  'रोज़मर्रा का सामान',            'daily',    90),
  ('services',      'Services',                     'सेवाएँ',                    'services', 100),
  ('other',         'Other',                        'अन्य',                     'store',    110)
ON CONFLICT (slug) DO NOTHING;
