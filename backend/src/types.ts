export interface Env {
  DB: D1Database;
  FORM_LIMIT: RateLimit;
  SITE_ORIGINS: string;
  OWNER_EMAIL: string;
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_AUD?: string;
  BREVO_API_KEY?: string;
  BREVO_SENDER_EMAIL?: string;
}
export interface Entry {
  id: string;
  created_at: number;
  details: string;
  attempts: number;
  retry_at: number;
  notified_at: number | null;
}
