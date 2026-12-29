import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

export const cookie = "geo-admin";
export function equal(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function session(until: number) {
  return (
    until +
    "." +
    createHmac("sha256", process.env.ADMIN_PASSWORD!)
      .update("admin:" + until)
      .digest("hex")
  );
}
export function authorized() {
  const value = cookies().get(cookie)?.value || "";
  const until = Number(value.split(".")[0]);
  return (
    !!process.env.ADMIN_PASSWORD &&
    until > Date.now() &&
    equal(value, session(until))
  );
}
