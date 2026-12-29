"use client";

// Guarda os parâmetros de campanha (UTM, gclid, fbclid) da primeira visita
// para enviar junto com o lead ao CRM.
const KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
] as const;

export type Tracking = Partial<Record<(typeof KEYS)[number] | "referrer" | "landingPage", string>>;

const STORAGE_KEY = "geo_tracking";

export function captureTracking(): Tracking {
  if (typeof window === "undefined") return {};

  let saved: Tracking = {};
  try {
    saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    saved = {};
  }

  const params = new URLSearchParams(window.location.search);
  const fresh: Tracking = {};
  for (const key of KEYS) {
    const value = params.get(key);
    if (value) fresh[key] = value.slice(0, 200);
  }

  const merged: Tracking = Object.keys(fresh).length
    ? { ...fresh, landingPage: window.location.pathname }
    : { ...saved };

  if (!merged.referrer && document.referrer && !document.referrer.includes(window.location.host)) {
    merged.referrer = document.referrer.slice(0, 300);
  }
  if (!merged.landingPage) merged.landingPage = window.location.pathname;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    /* navegação privada: segue sem guardar */
  }
  return merged;
}
