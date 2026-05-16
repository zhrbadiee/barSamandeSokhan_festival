//normalize.ts
import { toEnglishDigits } from "./digits";

/**
 * نرمال‌سازی متن
 *
 * - trim
 * - تبدیل اعداد فارسی به انگلیسی
 */
export function normalizeText(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  return toEnglishDigits(String(value));
}

/**
 * نرمال‌سازی شماره موبایل
 *
 * مثال:
 * ۰۹۱۲۳۴۵۶۷۸۹
 * +989123456789
 * 989123456789
 *
 * خروجی:
 * 09123456789
 */
export function normalizePhone(phone: string): string {
  const normalized = toEnglishDigits(phone)
    .replace(/\D/g, "")
    .trim();

  if (normalized.startsWith("98")) {
    return "0" + normalized.slice(2);
  }

  return normalized;
}

/**
 * نرمال‌سازی ورودی عددی
 *
 * مثال:
 * ۱,۲۰۰,۰۰۰
 *
 * خروجی:
 * 1200000
 */
export function normalizeNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const normalized = toEnglishDigits(String(value))
    .replace(/,/g, "")
    .replace(/\s/g, "")
    .trim();

  if (!normalized) {
    return null;
  }

  const numberValue = Number(normalized);

  if (Number.isNaN(numberValue)) {
    return null;
  }

  return numberValue;
}
