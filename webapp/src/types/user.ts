export type CurrentUserAccess = {
  can_access_web_app: boolean;
  can_manage_sources: boolean;
  cancel_at_period_end?: boolean;
  current_period_end?: string;
  enterprise?: { role: string; status: string } | null;
  is_active: boolean;
} & Record<string, unknown>;

export type CurrentUser = {
  id: number;
  email: string | null;
  email_verified: boolean;
  username: string;
  plan: string;
  status?: string;
  access?: CurrentUserAccess;
};
