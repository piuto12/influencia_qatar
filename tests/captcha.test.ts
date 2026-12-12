import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { captchaEnabled, verifyCaptcha } from "@/lib/captcha";

const ok = (success: boolean) => vi.fn(async () => new Response(JSON.stringify({ success }), { status: 200 })) as unknown as typeof fetch;
const TOKEN = "x".repeat(40);

describe("verifyCaptcha", () => {
  it("is a no-op when no secret is configured", async () => {
    expect(captchaEnabled({} as unknown as NodeJS.ProcessEnv)).toBe(false);
    expect(await verifyCaptcha(undefined, "1.1.1.1", {} as unknown as NodeJS.ProcessEnv)).toBe(true);
  });
  it("fails closed when CAPTCHA=required but the secret is missing", async () => {
    expect(await verifyCaptcha(TOKEN, "1.1.1.1", { CAPTCHA: "required" } as unknown as NodeJS.ProcessEnv)).toBe(false);
  });
  it("rejects missing or malformed tokens without calling Cloudflare", async () => {
    const f = ok(true);
    const env = { TURNSTILE_SECRET_KEY: "s" } as unknown as NodeJS.ProcessEnv;
    expect(await verifyCaptcha(undefined, "1.1.1.1", env, f)).toBe(false);
    expect(await verifyCaptcha("short", "1.1.1.1", env, f)).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
  it("accepts only an explicit success from Cloudflare", async () => {
    const env = { TURNSTILE_SECRET_KEY: "s" } as unknown as NodeJS.ProcessEnv;
    expect(await verifyCaptcha(TOKEN, "1.1.1.1", env, ok(true))).toBe(true);
    expect(await verifyCaptcha(TOKEN, "1.1.1.1", env, ok(false))).toBe(false);
  });
  it("fails closed on network errors and non-200 responses", async () => {
    const env = { TURNSTILE_SECRET_KEY: "s" } as unknown as NodeJS.ProcessEnv;
    expect(await verifyCaptcha(TOKEN, "1.1.1.1", env, (async () => { throw new Error("down"); }) as unknown as typeof fetch)).toBe(false);
    expect(await verifyCaptcha(TOKEN, "1.1.1.1", env, (async () => new Response("x", { status: 500 })) as unknown as typeof fetch)).toBe(false);
  });
});
