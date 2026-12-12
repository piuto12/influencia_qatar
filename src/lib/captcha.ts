import "server-only";

/**
 * Cloudflare Turnstile verification for public forms.
 * - Enforced whenever TURNSTILE_SECRET_KEY is set.
 * - With CAPTCHA=required the check fails closed if the secret is missing, so production cannot silently run without it.
 * - If the verification service cannot be reached the check fails closed (the person can retry).
 */
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function captchaEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.TURNSTILE_SECRET_KEY) || env.CAPTCHA === "required";
}

export async function verifyCaptcha(token: unknown, ip: string, env: NodeJS.ProcessEnv = process.env, fetchImpl: typeof fetch = fetch): Promise<boolean> {
  if (!captchaEnabled(env)) return true;
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) return false; // CAPTCHA=required but no secret configured
  if (typeof token !== "string" || token.length < 10 || token.length > 4096) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== "unknown") body.set("remoteip", ip);
    const res = await fetchImpl(VERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return false;
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}
