-- Migration: RLS policies for core tables
-- ================================================================
-- Purpose: Enable Row-Level Security for users, feeds, and alerts
-- to prevent unauthorized data access when Supabase is queried
-- directly (e.g., from client-side or if service_role is compromised).
--
-- Note: The Python backend uses the service_role key which bypasses RLS.
-- These policies serve as defense-in-depth.
-- ================================================================

begin;

-- Enable RLS on core tables
alter table public.users enable row level security;
alter table public.feeds enable row level security;
alter table public.alerts enable row level security;

-- =============================================================================
-- Users table RLS policies
-- =============================================================================

-- Auth users can only SELECT their own row by auth_user_id (email auth)
create policy "auth_users_select_by_auth_user_id" on public.users
  for select using (
    auth.uid() is not null
    and auth.uid() = auth_user_id
  );

-- Authenticated users can UPDATE their own row
-- This allows updates via service_role but blocks direct client access
create policy "authenticated_users_update_own" on public.users
  for update using (
    auth.uid() is not null
    and auth.uid() = auth_user_id
  );

-- =============================================================================
-- Feeds table RLS policies
-- =============================================================================

-- Users can only SELECT feeds they own
create policy "users_select_own_feeds" on public.feeds
  for select using (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- Authenticated users can INSERT feeds for their own user
create policy "authenticated_users_insert_own" on public.feeds
  for insert with check (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- Users can only UPDATE their own feeds
create policy "users_update_own_feeds" on public.feeds
  for update using (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- Users can only DELETE their own feeds
create policy "users_delete_own_feeds" on public.feeds
  for delete using (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- =============================================================================
-- Alerts table RLS policies
-- =============================================================================

-- Users can only SELECT alerts they own
create policy "users_select_own_alerts" on public.alerts
  for select using (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- Users can only INSERT alerts for their own user
create policy "authenticated_users_insert_own_alerts" on public.alerts
  for insert with check (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- Users can only UPDATE their own alerts
create policy "users_update_own_alerts" on public.alerts
  for update using (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- Users can only DELETE their own alerts
create policy "users_delete_own_alerts" on public.alerts
  for delete using (
    auth.uid() is not null
    and user_id = (
      select id from public.users
      where auth_user_id = auth.uid()
      limit 1
    )
  );

-- =============================================================================
-- Allow service_role to access all tables (for backend operations)
-- =============================================================================

-- Already granted via the existing grants in platform_setup.sql
-- These policies work alongside service_role access

commit;

-- ================================================================
-- Post-migration verification
-- ================================================================
-- -- Verify RLS is enabled:
-- select tablename, rowlevelsecurity from pg_tables where tablename in ('users', 'feeds', 'alerts');
--
-- -- Verify policies exist:
-- select polname from pg_policies where tablename in ('users', 'feeds', 'alerts');