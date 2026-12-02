import "server-only";

// Only this boolean crosses the server/client boundary. Rebuild after configuring services.
export function onlineEnquiriesConfigured(env: Record<string, string | undefined> = process.env) {
  return Boolean(
    env.NEXT_PUBLIC_SITE_URL &&
      env.NEXT_PUBLIC_SUPABASE_URL &&
      env.SUPABASE_SECRET_KEY &&
      env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
      env.TURNSTILE_SECRET_KEY &&
      env.RATE_LIMIT_SALT &&
      !env.NEXT_PUBLIC_TURNSTILE_SITE_KEY.startsWith("1x000000") &&
      !env.TURNSTILE_SECRET_KEY.startsWith("1x000000"),
  );
}
