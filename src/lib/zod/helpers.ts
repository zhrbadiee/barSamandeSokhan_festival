//helpers.ts
import { z } from "zod";
import { normalizeNumber, normalizeText } from "@/lib/persian/normalize";

/* ---------------------------------- */
/* text */
/* ---------------------------------- */

// export const requiredText = ({
//   min = 1,
//   max,
//   requiredMessage,
//   minMessage,
//   maxMessage,
// }: {
//   min?: number;
//   max?: number;
//   requiredMessage?: string;
//   minMessage?: string;
//   maxMessage?: string;
// }) =>
//   z.preprocess(
//     (value) => normalizeText(value),
//     z
//       .string()
//       .min(
//         min,
//         requiredMessage ??
//           minMessage ??
//           `حداقل ${min} کاراکتر الزامی است`
//       )
//       .max(
//         max ?? Infinity,
//         maxMessage ??
//           `حداکثر ${max} کاراکتر مجاز است`
//       )
//   );





  export const requiredText = ({
  min = 1,
  max,
  requiredMessage,
  minMessage,
  maxMessage,
}: {
  min?: number;
  max?: number;
  requiredMessage?: string;
  minMessage?: string;
  maxMessage?: string;
}) =>
  z.preprocess(
    (value) => normalizeText(value),
    z
      .string()
      .min(
        min,
        requiredMessage ??
          minMessage ??
          `حداقل ${min} کاراکتر الزامی است`
      )
      .max(
        max ?? Infinity,
        maxMessage ??
          `حداکثر ${max} کاراکتر مجاز است`
      )
  ) as z.ZodType<string>;

  //////////

// export const optionalText = (
//   max = 1000,
//   message?: string
// ) =>
//   z.preprocess(
//     (value) => {
//       const normalized = normalizeText(value);
//       return normalized === "" ? undefined : normalized;
//     },
//     z
//       .string()
//       .max(
//         max,
//         message ?? `حداکثر ${max} کاراکتر مجاز است`
//       )
//       .optional()
//   );


//////
// export const optionalText = (
//   max = 1000,
//   message?: string
// ) =>
//   z.preprocess(
//     (value) => {
//       const normalized = normalizeText(value);

//       if (!normalized) return undefined;

//       // متن واقعی بدون html
//       const plainText = stripHtml(normalized);

//       // اگر ادیتور خالی بود
//       if (!plainText) return undefined;

//       return normalized;
//     },

//     z
//       .string()
//       .refine(
//         (value) => stripHtml(value).length <= max,
//         message ?? `حداکثر ${max} کاراکتر مجاز است`
//       )
//       .optional()
//   );



  ///////
  export const optionalText = (
  max = 1000,
  message?: string
) =>
  z.preprocess(
    (value) => {
      const normalized = normalizeText(value);

      if (!normalized) return undefined;

      const plainText = stripHtml(normalized);

      if (!plainText) return undefined;

      return normalized;
    },

    z
      .string()
      .refine(
        (value) => stripHtml(value).length <= max,
        message ?? `حداکثر ${max} کاراکتر مجاز است`
      )
      .optional()
  ) as z.ZodType<string | undefined>;


/* ---------------------------------- */
/* integer */
/* ---------------------------------- */

type IntOptions = {
  min?: number;
  max?: number;
  label: string;
};

const buildIntSchema = ({ min, max, label }: IntOptions) => {
  let schema = z
    .number({
      error: `${label} باید عدد باشد`,
    })
    .finite(`${label} معتبر نیست`)
    .int(`${label} باید عدد صحیح باشد`);

  if (min !== undefined) {
    schema = schema.min(min, `حداقل ${label} ${min} است`);
  }

  if (max !== undefined) {
    schema = schema.max(max, `حداکثر ${label} ${max} است`);
  }

  return schema;
};

const parseIntInput = (value: unknown) => {
  if (value === null || value === undefined || value === "") {
    return undefined;
  }

  const normalized = normalizeNumber(value);
  return normalized ?? NaN;
};

export const requiredInt = (options: IntOptions) =>
  z.preprocess(
    parseIntInput,
    buildIntSchema(options)
  );

export const optionalInt = (options: IntOptions) =>
  z.preprocess(
    parseIntInput,
    buildIntSchema(options).optional()
  );


/* ---------------------------------- */
/* url */
/* ---------------------------------- */

export const optionalUrl = (
  message = "لینک معتبر نیست"
) =>
  z.preprocess(
    (value) => {
      const normalized = normalizeText(value);
      return normalized === "" ? undefined : normalized;
    },
    z.string().url(message).optional()
  );

/* ---------------------------------- */
/* datetime */
/* ---------------------------------- */

export const requiredDateTime = (message: string) =>
  z.preprocess(
    (val) => {
      if (!val) return undefined;

      // react-multi-date-picker DateObject
      if (
        typeof val === "object" &&
        val !== null &&
        "toDate" in (val as any)
      ) {
        return (val as any).toDate();
      }

      // already Date
      if (val instanceof Date) {
        return val;
      }

      // string => "2026-05-14 18:30"
      if (typeof val === "string") {
        const normalized = val.replace(" ", "T");

        const date = new Date(normalized);

        return isNaN(date.getTime())
          ? undefined
          : date;
      }

      return undefined;
    },

    z.date({
      error: message,
    })
  );

export const stripHtml = (html?: string) => {
  if (!html) return "";

  return html
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
};








    