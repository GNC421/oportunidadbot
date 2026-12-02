-- Migration: email_verified cache for email authentication
-- ==========================================================
--
-- Purpose
-- -------
-- Cache the email verification state from Supabase Auth in the users table
-- to avoid calling the Admin API on every authenticated request.
-- This improves latency and provides fail-closed behavior when the
-- Admin API is unavailable.
--
-- This migration also adds a partial unique index on email to prevent
-- duplicate identities of business users.
--
-- Order
-- -----
-- a. Add email_verified column (default false)
-- b. Backfill: set to true for users with auth_user_id and a non-null email
-- c. Add partial unique index on email (where email is not null)
--
-- Idempotency
-- -----------
-- Safe to re-run: each statement uses IF NOT EXISTS or guarded operations.
-- The backfill only affects rows with email not null and email_verified false.
--
-- Post-migration verification
-- ---------------------------
-- 1) Column added correctly:
--    select column_name, column_default from information_schema.columns where table_name='users' and column_name='email_verified';
-- 2) Unique index works:
--    select count(*) from public.users where email = 'some@test.com';
--    (should be 0 or 1 after migration)

begin;

-- a) Add email_verified column with default false
alter table public.users
  add column if not exists email_verified boolean not null default false;

-- b) Backfill: users with auth_user_id and email should be verified
--    (they have gone through email confirmation in Supabase Auth)
update public.users
set email_verified = true
where email is not null
  and auth_user_id is not null
  and email_verified = false;

-- c) Partial unique index on email (prevents duplicate business identities)
create unique index if not exists users_email_uidx
  on public.users (email)
  where email is not null;

commit;
