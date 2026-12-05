export type AppEnv = 'development' | 'staging' | 'production';

const DEFAULT_API_TIMEOUT_MS = 15000;

function normalizeUrl(raw: string | undefined): string | undefined {
  const trimmed = raw?.trim();
  if (!trimmed) return undefined;
  return trimmed.replace(/\/+$/, '');
}

function parseAppEnv(raw: string | undefined): AppEnv {
  const value = raw?.trim().toLowerCase();
  if (value === 'staging' || value === 'production' || value === 'development') {
    return value;
  }
  return 'development';
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/**
 * Centralized environment configuration for Expo (`EXPO_PUBLIC_*`).
 * Note: Metro only inlines `process.env.EXPO_PUBLIC_*` when accessed statically.
 */
export const ENV = {
  APP_ENV: parseAppEnv(process.env.EXPO_PUBLIC_APP_ENV),
  API_URL: normalizeUrl(process.env.EXPO_PUBLIC_API_URL),
  WS_URL: normalizeUrl(process.env.EXPO_PUBLIC_WS_URL),
  API_TIMEOUT: parsePositiveInt(process.env.EXPO_PUBLIC_API_TIMEOUT, DEFAULT_API_TIMEOUT_MS),
} as const;
