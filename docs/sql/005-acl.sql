DO $$
DECLARE
  table_name text;
BEGIN
  FOR table_name IN
    SELECT tablename FROM pg_tables WHERE schemaname = 'photo_check'
  LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'neondb_owner') THEN
      EXECUTE format('ALTER TABLE photo_check.%I OWNER TO neondb_owner', table_name);
    END IF;
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'admin_user') THEN
      EXECUTE format(
        'GRANT SELECT, INSERT, DELETE, UPDATE ON TABLE photo_check.%I TO admin_user',
        table_name);
    END IF;
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'tenant_user') THEN
      EXECUTE format(
        'GRANT SELECT, INSERT, DELETE, UPDATE ON TABLE photo_check.%I TO tenant_user',
        table_name);
    END IF;
  END LOOP;
END $$;
