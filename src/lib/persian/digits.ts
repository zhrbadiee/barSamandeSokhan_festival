// digits.ts

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const ENGLISH_DIGITS = "0123456789";

/**
 * تبدیل اعداد فارسی/عربی به انگلیسی
 *
 * مثال:
 * ۱۲۳ → 123
 * ٤٥٦ → 456
 */
export function toEnglishDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => {
      return ENGLISH_DIGITS[PERSIAN_DIGITS.indexOf(digit)];
    })
    .replace(/[٠-٩]/g, (digit) => {
      return ENGLISH_DIGITS[ARABIC_DIGITS.indexOf(digit)];
    });
}

/**
 * تبدیل اعداد انگلیسی به فارسی
 *
 * مثال:
 * 1405 → ۱۴۰۵
 */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => {
    return PERSIAN_DIGITS[Number(digit)];
  });
}
