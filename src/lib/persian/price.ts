// Prise.ts
import { toPersianDigits } from "./digits";
import { normalizeNumber } from "./normalize";

/**
 * فرمت عدد با جداکننده هزارگان
 * 720000 => ۷۲۰,۰۰۰
 */
export function formatPrice(value: number): string {
  const formatted = new Intl.NumberFormat("en-US").format(value);
  return toPersianDigits(formatted);
}

/**
 * فرمت مبلغ ریال
 * 720000 => ۷۲۰,۰۰۰ ریال
 */
export function formatRial(rial: number): string {
  return `${formatPrice(rial)} ریال`;
}

/**
 * تبدیل ریال به تومان
 */
export function rialToToman(rial: number): number {
  return Math.floor(rial / 10);
}

/**
 * گرد کردن تمیز
 */
function cleanDecimal(value: number): string {
  const truncated = Math.floor(value * 100) / 100;

  return toPersianDigits(
    truncated.toLocaleString("en-US", {
      maximumFractionDigits: 2,
    }),
  );
}


/**
 * نمایش طبیعی مبلغ تومان
 */
export function formatCompactToman(toman: number): string {
  if (toman < 1000) {
    return `${toPersianDigits(toman)} تومان`;
  }

  if (toman < 1_000_000) {
    return `${cleanDecimal(toman / 1000)} هزار تومان`;
  }

  if (toman < 1_000_000_000) {
    return `${cleanDecimal(toman / 1_000_000)} میلیون تومان`;
  }

  if (toman < 1_000_000_000_000) {
    return `${cleanDecimal(toman / 1_000_000_000)} میلیارد تومان`;
  }

  return `${cleanDecimal(toman / 1_000_000_000_000)} همت`;
}

/**
 * تبدیل ریال به متن طبیعی تومان
 */
export function formatTomanWordsFromRial(rial: number): string {
  const toman = rialToToman(rial);

  return formatCompactToman(toman);
}

/**
 * گرفتن ورودی خام کاربر
 * و ساخت متن راهنمای تومان
 */
export function formatTomanHintFromRialInput(
  value: unknown,
): string {
  const rial = normalizeNumber(value);

  if (rial == null || rial <= 0) {
    return "";
  }

  return formatTomanWordsFromRial(rial);
}
