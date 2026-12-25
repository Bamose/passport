CREATE TABLE IF NOT EXISTS photo_check.kiosks (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id uuid NOT NULL UNIQUE REFERENCES photo_check.devices(id),
  lock_enabled boolean NOT NULL DEFAULT true,
  pin_version integer NOT NULL DEFAULT 0 CHECK (pin_version >= 0),
  pin_salt text,
  pin_hash text,
  pin_iterations integer CHECK (pin_iterations >= 210000),
  pin_set_at timestamptz,
  lock_mode text NOT NULL CHECK (lock_mode IN ('locked', 'pinned', 'off')),
  device_owner boolean NOT NULL,
  escape_count integer NOT NULL CHECK (escape_count >= 0),
  applied_pin_version integer NOT NULL CHECK (applied_pin_version >= 0),
  pin_source text NOT NULL CHECK (pin_source IN ('phone', 'console')),
  app_version text NOT NULL,
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((pin_version = 0 AND num_nonnulls(pin_salt, pin_hash, pin_iterations, pin_set_at) = 0)
    OR (pin_version > 0 AND num_nonnulls(pin_salt, pin_hash, pin_iterations, pin_set_at) = 4))
);

ALTER TABLE photo_check.kiosks
  ADD COLUMN IF NOT EXISTS area_lat double precision CHECK (area_lat BETWEEN -90 AND 90),
  ADD COLUMN IF NOT EXISTS area_lng double precision CHECK (area_lng BETWEEN -180 AND 180),
  ADD COLUMN IF NOT EXISTS area_radius_m integer
    CHECK (area_radius_m BETWEEN 50 AND 50000)
    CHECK (num_nonnulls(area_lat, area_lng, area_radius_m) IN (0, 3)),
  ADD COLUMN IF NOT EXISTS location_state text NOT NULL DEFAULT 'off'
    CHECK (location_state IN ('off', 'inside', 'outside', 'searching',
      'denied', 'disabled', 'fake')),
  ADD COLUMN IF NOT EXISTS distance_m integer CHECK (distance_m >= 0);
