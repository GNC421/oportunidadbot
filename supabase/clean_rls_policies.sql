-- Limpieza de políticas RLS (ejecutar ANTES de la migración #4 si falla)
-- Borra tanto los nombres viejos como los nuevos para empezar limpio

begin;

-- USERS
drop policy if exists "auth_users_select_by_auth_user_id" on public.users;
drop policy if exists "authenticated_users_update_own" on public.users;
drop policy if exists "users_select_own" on public.users;
drop policy if exists "users_update_own" on public.users;

-- FEEDS
drop policy if exists "users_select_own_feeds" on public.feeds;
drop policy if exists "authenticated_users_insert_own" on public.feeds;
drop policy if exists "users_update_own_feeds" on public.feeds;
drop policy if exists "users_delete_own_feeds" on public.feeds;
drop policy if exists "feeds_select_own" on public.feeds;
drop policy if exists "feeds_insert_own" on public.feeds;
drop policy if exists "feeds_update_own" on public.feeds;
drop policy if exists "feeds_delete_own" on public.feeds;

-- ALERTS
drop policy if exists "users_select_own_alerts" on public.alerts;
drop policy if exists "authenticated_users_insert_own_alerts" on public.alerts;
drop policy if exists "users_update_own_alerts" on public.alerts;
drop policy if exists "users_delete_own_alerts" on public.alerts;
drop policy if exists "alerts_select_own" on public.alerts;
drop policy if exists "alerts_insert_own" on public.alerts;
drop policy if exists "alerts_update_own" on public.alerts;
drop policy if exists "alerts_delete_own" on public.alerts;

-- STRIPE_WEBHOOK_EVENTS
drop policy if exists "stripe_webhook_events_service_role_only" on public.stripe_webhook_events;

commit;

-- Verificar limpieza
select tablename, policyname from pg_policies where tablename in ('users','feeds','alerts','stripe_webhook_events');