import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "bligus_admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 8;

function sign(value: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET || "").update(value).digest("base64url");
}

export function createAdminSessionToken() {
  const payload = `${Date.now() + ADMIN_SESSION_MAX_AGE * 1000}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidAdminSessionToken(token?: string) {
  if (!token || !process.env.ADMIN_SESSION_SECRET) return false;
  const separator = token.lastIndexOf(".");
  if (separator < 1) return false;
  const payload = token.slice(0, separator);
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;
  const actual = Buffer.from(token.slice(separator + 1));
  const expected = Buffer.from(sign(payload));
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function isAdminRequest() {
  const store = await cookies();
  return isValidAdminSessionToken(store.get(ADMIN_SESSION_COOKIE)?.value);
}
