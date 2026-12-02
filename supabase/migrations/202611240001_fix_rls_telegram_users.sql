-- Migration: Fix RLS policies to cover Telegram-only users
-- ================================================================
-- Purpose: The current RLS policies (202611060001) only work for
-- email-authenticated users (auth.uid() = auth_user_id). Telegram-only
-- users have auth_user_id = NULL and cannot access their own data
-- via direct Supabase queries (defense-in-depth gap).
--
-- Solution: Create a SECURITY DEFINER helper function that resolves
-- the current user's business user_id from either auth_user_id (email)
-- or telegram_id (Telegram), and update all policies to use it.
--
-- Idempotency: Safe to re-run (CREATE OR REPLACE, DROP POLICY IF EXISTS).
-- ================================================================

begin;

-- =============================================================================
-- Helper function: resolve current user's business user_id
-- =============================================================================
-- This function runs with service_role privileges (SECURITY DEFINER) and can
-- query the users table to find the business user_id for the current auth context.
-- It handles both identity types:
--   1. Email users: auth.uid() = auth_user_id
--   2. Telegram users: telegram_id stored in JWT custom claim (set by backend)
-- =============================================================================

create or replace function public.get_my_user_id()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id bigint;
  v_telegram_id bigint;
begin
  -- 1) Try email-authenticated user (Supabase Auth)
  if auth.uid() is not null then
    select id into v_user_id
    from public.users
    where auth_user_id = auth.uid()
    limit 1;

    if v_user_id is not null then
      return v_user_id;
    end if;
  end if;

  -- 2) Try Telegram user via custom JWT claim
  -- The backend sets 'telegram_id' claim when issuing session tokens
  -- This requires the JWT to include the claim (handled in app/web/auth.py)
  v_telegram_id := null;
  begin
    v_telegram_id := (auth.jwt() ->> 'telegram_id')::bigint;
  exception when others then
    v_telegram_id := null;
  end;

  if v_telegram_id is not null then
    select id into v_user_id
    from public.users
    where telegram_id = v_telegram_id
    limit 1;

    if v_user_id is not null then
      return v_user_id;
    end if;
  end if;

  -- 3) No match
  return null;
end;
$$;

-- Grant execute to roles that need to evaluate policies
grant execute on function public.get_my_user_id() to anon, authenticated, service_role;

-- =============================================================================
-- Update USERS table policies
-- =============================================================================

-- Drop existing policies
drop policy if exists "auth_users_select_by_auth_user_id" on public.users;
drop policy if exists "authenticated_users_update_own" on public.users;

-- New policies using get_my_user_id()
create policy "users_select_own" on public.users
  for select using (
    public.get_my_user_id() is not null
    and id = public.get_my_user_id()
  );

create policy "users_update_own" on public.users
  for update using (
    public.get_my_user_id() is not null
    and id = public.get_my_user_id()
  )
  with check (
    public.get_my_user_id() is not null
    and id = public.get_my_user_id()
  );

-- =============================================================================
-- Update FEEDS table policies
-- =============================================================================

drop policy if exists "users_select_own_feeds" on public.feeds;
drop policy if exists "authenticated_users_insert_own" on public.feeds;
drop policy if exists "users_update_own_feeds" on public.feeds;
drop policy if exists "users_delete_own_feeds" on public.feeds;

create policy "feeds_select_own" on public.feeds
  for select using (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

create policy "feeds_insert_own" on public.feeds
  for insert with check (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

create policy "feeds_update_own" on public.feeds
  for update using (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  )
  with check (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

create policy "feeds_delete_own" on public.feeds
  for delete using (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

-- =============================================================================
-- Update ALERTS table policies
-- =============================================================================

drop policy if exists "users_select_own_alerts" on public.alerts;
drop policy if exists "authenticated_users_insert_own_alerts" on public.alerts;
drop policy if exists "users_update_own_alerts" on public.alerts;
drop policy if exists "users_delete_own_alerts" on public.alerts;

create policy "alerts_select_own" on public.alerts
  for select using (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

create policy "alerts_insert_own" on public.alerts
  for insert with check (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

create policy "alerts_update_own" on public.alerts
  for update using (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  )
  with check (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

create policy "alerts_delete_own" on public.alerts
  for delete using (
    public.get_my_user_id() is not null
    and user_id = public.get_my_user_id()
  );

-- =============================================================================
-- Enable RLS on stripe_webhook_events (defense in depth)
-- =============================================================================

alter table public.stripe_webhook_events enable row level security;

-- Only service_role can access (backend processes webhooks)
revoke all on table public.stripe_webhook_events from public, anon, authenticated;
grant select, insert, update on table public.stripe_webhook_events to service_role;

create policy "stripe_webhook_events_service_role_only" on public.stripe_webhook_events
  for all using (
    current_user = 'service_role'
  )
  with check (
    current_user = 'service_role'
  );

-- =============================================================================
-- Grant sequence usage for anon/authenticated (needed for INSERT with identity)
-- =============================================================================

grant usage on sequence public.feeds_id_seq to anon, authenticated;
grant usage on sequence public.alerts_id_seq to anon, authenticated;
grant usage on sequence public.stripe_webhook_events_id_seq to service_role;

commit;

-- ================================================================
-- Post-migration verification
-- ================================================================
-- -- Verify function exists:
-- select proname, prosecdef from pg_proc where proname = 'get_my_user_id';
--
-- -- Verify policies updated:
-- select polname, polcmd, pg_get_expr(polqual, polrelid) as using_expr
-- from pg_policies
-- where tablename in ('users', 'feeds', 'alerts', 'stripe_webhook_events')
-- order by tablename, polname;
--
-- -- Test function as authenticated user (run in Supabase SQL editor with auth context):
-- select public.get_my_user_id();