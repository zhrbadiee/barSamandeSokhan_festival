// import moment from "moment-jalaali";
// import { toEnglishDigits } from "@/lib/persian/digits";

// (moment as any).loadPersian({
//   dialect: "persian-modern",
//   usePersianDigits: false,
// });

// export function jalaliToDate(date?: string | null, time?: string | null): Date | null {
//   if (!date) return null;

//   const cleanDate = toEnglishDigits(date);
//   const cleanTime = toEnglishDigits(time || "00:00");

//   const m = moment(`${cleanDate} ${cleanTime}`, "jYYYY/jMM/jDD HH:mm", true);

//   if (!m.isValid()) return null;

//   return m.toDate();
// }

// export function dateToJalali(date?: Date | null): string {
//   if (!date) return "";
//   return moment(date).format("jYYYY/jMM/jDD");
// }

// export function dateToTime(date?: Date | null): string {
//   if (!date) return "";
//   return moment(date).format("HH:mm");
// }

// export function dateToJalaliFull(date?: Date | null): string {
//   if (!date) return "";
//   return moment(date).format("jYYYY/jMM/jDD HH:mm");
// }


// lib/date/jalali.ts

import moment from "moment-jalaali";

(moment as any).loadPersian({
  dialect: "persian-modern",
  usePersianDigits: false,
});

/* ---------------- digits ---------------- */

export function toEnglishDigits(value?: string | null) {
  if (!value) return "";

  return value
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString())
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
}

/* ---------------- normalize ---------------- */

function normalizeDate(date?: string | null) {
  if (!date) return "";

  return toEnglishDigits(date)
    .trim()
    .replace(/-/g, "/");
}

function normalizeTime(time?: string | null) {
  if (!time) return "00:00";

  return toEnglishDigits(time).trim();
}

/* ---------------- Jalali → Date ---------------- */

export function jalaliToDate(
  date?: string | null,
  time?: string | null
): Date | null {
  const cleanDate = normalizeDate(date);
  const cleanTime = normalizeTime(time);

  if (!cleanDate) return null;

  const m = moment(
    `${cleanDate} ${cleanTime}`,
    "jYYYY/jMM/jDD HH:mm",
    true
  );

  if (!m.isValid()) return null;

  return m.toDate();
}

/* ---------------- Date → Jalali ---------------- */

export function dateToJalali(date?: Date | string | null) {
  if (!date) return "";

  const m = moment(date);

  if (!m.isValid()) return "";

  return m.format("jYYYY/jMM/jDD");
}

/* ---------------- Date → Time ---------------- */

export function dateToTime(date?: Date | string | null) {
  if (!date) return "";

  const m = moment(date);

  if (!m.isValid()) return "";

  return m.format("HH:mm");
}

/* ---------------- Date → Full ---------------- */

export function dateToJalaliFull(date?: Date | string | null) {
  if (!date) return "";

  const m = moment(date);

  if (!m.isValid()) return "";

  return m.format("jYYYY/jMM/jDD HH:mm");
}

