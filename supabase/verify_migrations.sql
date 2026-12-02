-- ================================================================
-- VERIFICACIÓN COMPLETA DE MIGRACIONES SUPABASE
-- Ejecuta este script en Supabase Dashboard → SQL Editor
-- ================================================================

-- --------------------------------------------------------------------
-- 1. TABLAS BASE (platform_setup.sql)
-- --------------------------------------------------------------------
SELECT '=== 1. TABLAS BASE ===' AS check_section;
SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename;

-- --------------------------------------------------------------------
-- 2. COLUMNAS CRÍTICAS EN users
-- --------------------------------------------------------------------
SELECT '=== 2. COLUMNAS EN public.users ===' AS check_section;
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema='public' AND table_name='users'
ORDER BY ordinal_position;

-- Verificar columnas específicas
SELECT '=== 2b. Columnas clave ===' AS check_section;
SELECT
  column_name,
  CASE WHEN column_name IN ('telegram_id','auth_user_id','email','email_verified','last_stripe_event_created_at') THEN '✅ REQUERIDA' ELSE '' END AS flag
FROM information_schema.columns
WHERE table_schema='public' AND table_name='users'
  AND column_name IN ('id','telegram_id','auth_user_id','email','email_verified','plan','subscription_status','last_stripe_event_created_at')
ORDER BY ordinal_position;

-- --------------------------------------------------------------------
-- 3. IDENTITY EN users.id (surrogate ≥ 10^12)
-- --------------------------------------------------------------------
SELECT '=== 3. IDENTITY EN users.id ===' AS check_section;
SELECT pg_get_serial_sequence('public.users', 'id') AS sequence_name;
SELECT attidentity FROM pg_attribute WHERE attrelid='public.users'::regclass AND attname='id';
-- attidentity = 'd' significa BY DEFAULT

SELECT last_value, is_called FROM public.users_id_seq;
-- Esperado: last_value >= 1000000000000, is_called = false (si vacío)

-- --------------------------------------------------------------------
-- 4. ÍNDICES ÚNICOS PARCIALES
-- --------------------------------------------------------------------
SELECT '=== 4. ÍNDICES ÚNICOS PARCIALES ===' AS check_section;
SELECT indexname, indexdef
FROM pg_indexes
WHERE schemaname='public' AND tablename='users'
  AND indexname IN ('users_telegram_id_uidx','users_auth_user_id_uidx','users_email_uidx')
ORDER BY indexname;

-- --------------------------------------------------------------------
-- 5. RLS HABILITADO (Supabase lo hace por defecto, pero verificamos)
-- --------------------------------------------------------------------
SELECT '=== 5. RLS EN TABLAS CORE ===' AS check_section;
SELECT schemaname, tablename, rowsecurity
FROM pg_tables
WHERE tablename IN ('users','feeds','alerts','stripe_webhook_events','enterprise_organizations','enterprise_members','enterprise_invitations','subscription_trials')
ORDER BY tablename;

-- --------------------------------------------------------------------
-- 6. POLÍTICAS RLS (deben usar get_my_user_id)
-- --------------------------------------------------------------------
SELECT '=== 6. POLÍTICAS RLS ===' AS check_section;
SELECT
  pol.tablename,
  pol.policyname AS polname,
  pol.cmd AS command,
  pol.qual AS using_expr,
  pol.with_check AS with_check_expr
FROM pg_policies pol
WHERE pol.tablename IN ('users','feeds','alerts','stripe_webhook_events')
ORDER BY pol.tablename, pol.policyname;

-- Verificar específicamente que usan get_my_user_id()
SELECT '=== 6b. Políticas usando get_my_user_id() ===' AS check_section;
SELECT pol.tablename, pol.policyname AS polname
FROM pg_policies pol
WHERE pol.tablename IN ('users','feeds','alerts')
  AND (pol.qual LIKE '%get_my_user_id%' OR pol.with_check LIKE '%get_my_user_id%')
ORDER BY pol.tablename, pol.policyname;

-- --------------------------------------------------------------------
-- 7. FUNCIÓN HELPER get_my_user_id()
-- --------------------------------------------------------------------
SELECT '=== 7. FUNCIÓN get_my_user_id() ===' AS check_section;
SELECT proname, prosecdef, pg_get_function_arguments(oid) AS args, pg_get_function_result(oid) AS returns
FROM pg_proc
WHERE proname='get_my_user_id';

SELECT grantee, privilege_type
FROM information_schema.routine_privileges
WHERE routine_name='get_my_user_id';

-- Test rápido (requiere contexto auth - no funcionará aquí directamente)
-- SELECT public.get_my_user_id();

-- --------------------------------------------------------------------
-- 8. RPCs DE SUBSCRIPTION SYNC
-- --------------------------------------------------------------------
SELECT '=== 8. RPCs SUBSCRIPTION SYNC ===' AS check_section;
SELECT
  p.proname,
  pg_get_function_identity_arguments(p.oid) AS arguments,
  p.prosecdef
FROM pg_proc p
JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE n.nspname='public'
  AND p.proname IN ('sync_user_subscription','sync_starter_trial','reserve_starter_trial');

SELECT routine_name, grantee, privilege_type
FROM information_schema.routine_privileges
WHERE routine_name IN ('sync_user_subscription','sync_starter_trial','reserve_starter_trial')
ORDER BY routine_name, grantee;

-- --------------------------------------------------------------------
-- 9. ENTERPRISE TABLES
-- --------------------------------------------------------------------
SELECT '=== 9. TABLAS ENTERPRISE ===' AS check_section;
SELECT tablename FROM pg_tables WHERE schemaname='public' AND tablename LIKE 'enterprise_%' ORDER BY tablename;

-- --------------------------------------------------------------------
-- 10. SUBSCRIPTION_TRIALS
-- --------------------------------------------------------------------
SELECT '=== 10. SUBSCRIPTION_TRIALS ===' AS check_section;
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema='public' AND table_name='subscription_trials'
ORDER BY ordinal_position;

-- --------------------------------------------------------------------
-- 11. STRIPE_WEBHOOK_EVENTS
-- --------------------------------------------------------------------
SELECT '=== 11. STRIPE_WEBHOOK_EVENTS ===' AS check_section;
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema='public' AND table_name='stripe_webhook_events'
ORDER BY ordinal_position;

-- --------------------------------------------------------------------
-- 12. FOREIGN KEYS HACIA users
-- --------------------------------------------------------------------
SELECT '=== 12. FOREIGN KEYS REFERENCIANDO users ===' AS check_section;
SELECT
  conrelid::regclass AS child_table,
  conname,
  pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE contype='f' AND confrelid='public.users'::regclass
ORDER BY child_table;

-- --------------------------------------------------------------------
-- 13. CHECK CONSTRAINTS EN users
-- --------------------------------------------------------------------
SELECT '=== 13. CHECK CONSTRAINTS EN users ===' AS check_section;
SELECT conname, pg_get_constraintdef(oid) AS definition
FROM pg_constraint
WHERE contype='c' AND conrelid='public.users'::regclass
ORDER BY conname;

-- --------------------------------------------------------------------
-- 14. GRANTS DE SERVICIO (service_role)
-- --------------------------------------------------------------------
SELECT '=== 14. GRANTS A service_role ===' AS check_section;
SELECT table_name, grantee, privilege_type
FROM information_schema.table_privileges
WHERE table_schema='public' AND grantee='service_role'
  AND table_name IN ('users','feeds','alerts','stripe_webhook_events','enterprise_organizations','enterprise_members','enterprise_invitations','subscription_trials')
ORDER BY table_name, privilege_type;

-- --------------------------------------------------------------------
-- 15. RESUMEN FINAL
-- --------------------------------------------------------------------
SELECT '=== 15. RESUMEN ===' AS check_section;
SELECT
  'Tablas core' AS item, count(*) AS count FROM pg_tables WHERE schemaname='public' AND tablename IN ('users','feeds','alerts')
UNION ALL
SELECT 'Tablas enterprise', count(*) FROM pg_tables WHERE schemaname='public' AND tablename LIKE 'enterprise_%'
UNION ALL
SELECT 'Políticas RLS', count(*) FROM pg_policies WHERE tablename IN ('users','feeds','alerts')
UNION ALL
SELECT 'Funciones RPC', count(*) FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.proname LIKE 'sync_%'
UNION ALL
SELECT 'Índices únicos parciales users', count(*) FROM pg_indexes WHERE schemaname='public' AND tablename='users' AND indexname LIKE 'users_%_uidx'
UNION ALL
SELECT 'get_my_user_id existe', CASE WHEN EXISTS(SELECT 1 FROM pg_proc WHERE proname='get_my_user_id') THEN 1 ELSE 0 END;

-- ================================================================
-- FIN - Si todo sale verde, las migraciones están aplicadas
-- ================================================================