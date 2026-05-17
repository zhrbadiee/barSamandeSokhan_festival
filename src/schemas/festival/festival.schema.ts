// festival.schema.ts
import { z } from "zod";

import {
  requiredText,
  optionalText,
  optionalUrl,
  optionalInt,
} from "@/lib/zod/helpers"; // فرض می‌کنیم این مسیر درست است

import {
  MAX_RIAL_PRICE,
  MAX_DESCRIPTION_LENGTH,
  MAX_CAPACITY,
  MIN_TITLE_LENGTH,
  MAX_TITLE_LENGTH,
  MAX_TERMS_LENGTH,
  MAX_INSTALLMENTS,
  MAX_FESTIVAL_POSTER_UPLOAD_SIZE,
} from "@/lib/constants/festival";
import {
  MAX_SEO_DESCRIPTION_LENGTH,
  MAX_SEO_TITLE_LENGTH,
} from "@/lib/constants/seo";

import { jalaliToDate } from "@/lib/date/jalali";

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const FestivalStatusEnum = z.nativeEnum({
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
} as const);
/* --------------------------- helpers --------------------------- */

const requiredString = (message: string) => z.string().trim().min(1, message);

/* ------------------------ shared fields ------------------------ */

const baseFields = {
  title: requiredText({
    min: MIN_TITLE_LENGTH,
    max: MAX_TITLE_LENGTH,
    minMessage: `عنوان باید حداقل ${MIN_TITLE_LENGTH} کاراکتر باشد`,
    maxMessage: `عنوان باید حداکثر ${MAX_TITLE_LENGTH} کاراکتر باشد`,
  }),

  description: optionalText(
    MAX_DESCRIPTION_LENGTH,
    `توضیحات حداکثر ${MAX_DESCRIPTION_LENGTH} کاراکتر است`,
  ),
};

/* ---------------------- category schema ------------------------ */

export const categorySchema = z
  .object({
    ...baseFields,

    price: optionalInt({
      label: "قیمت",
      min: 0,
      max: MAX_RIAL_PRICE,
    }),

    capacity: optionalInt({
      label: "ظرفیت",
      min: 1,
      max: MAX_CAPACITY,
    }),

    requiresResume: z.boolean().default(false),

    requiresInterview: z.boolean().default(false),

    requiresSubmission: z.boolean().default(false),

    submissionTypes: z
      .array(z.enum(["image", "video", "pdf", "zip", "link"]))
      .default([]),
  })
  .superRefine((data, ctx) => {
    // Add refine to categorySchema as well if needed
    if (data.requiresSubmission && data.submissionTypes.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["submissionTypes"],
        message: "حداقل یک نوع ارسال اثر باید انتخاب شود",
      });
    }
  });

/* ---------------------- festival schema ------------------------ */

export const festivalSchema = z
  .object({
    ...baseFields,

     status: FestivalStatusEnum.default("DRAFT"), // وضعیت مدیریتی، پیش‌فرض DRAFT
  isArchived: z.boolean().default(false),     // وضعیت بایگانی، پیش‌فرض false

    /* ---------------- poster ---------------- */
    poster: z
      .instanceof(File)
      .nullable()
      .optional()
      // چک حجم
      .refine(
        (file) => !file || file.size <= MAX_FESTIVAL_POSTER_UPLOAD_SIZE,
        `حجم پوستر نباید بیشتر از ${
          MAX_FESTIVAL_POSTER_UPLOAD_SIZE / (1024 * 1024)
        } مگابایت باشد`,
      )

      // چک نوع فایل
      .refine(
        (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
        "فرمت تصویر باید jpg ،png یا webp باشد",
      ),
      posterMediaId: z.string().optional().nullable(),

    /* ---------------- pricing/capacity ---------------- */

    basePrice: optionalInt({
      label: "قیمت پایه",
      min: 0,
      max: MAX_RIAL_PRICE,
    }),

    capacity: optionalInt({
      label: "ظرفیت کل جشنواره",
      min: 1,
      max: MAX_CAPACITY,
    }),

    /* ---------------------- SEO ---------------------- */

    slug: requiredString("اسلاگ الزامی است")
      .transform((v) => v.trim().replace(/\s+/g, "-").replace(/-+/g, "-"))
      .refine(
        (v) => /^[\u0600-\u06FFa-zA-Z0-9-]+$/.test(v),
        "اسلاگ فقط می‌تواند شامل حروف فارسی، انگلیسی، عدد و - باشد",
      ),

    seoTitle: optionalText(
      MAX_SEO_TITLE_LENGTH,
      `حداکثر ${MAX_SEO_TITLE_LENGTH} کاراکتر برای SEO Title`,
    ),

    seoDescription: optionalText(
      MAX_SEO_DESCRIPTION_LENGTH,
      `حداکثر ${MAX_SEO_DESCRIPTION_LENGTH} کاراکتر برای SEO Description`,
    ),

    /* ---------------------- dates ---------------------- */
    // Use requiredString for all date/time fields as per your original code
    registrationStartDate: requiredString("تاریخ شروع ثبت‌نام الزامی است"),
    registrationStartTime: requiredString("ساعت شروع ثبت‌نام الزامی است"),
    registrationEndDate: requiredString("تاریخ پایان ثبت‌نام الزامی است"),
    registrationEndTime: requiredString("ساعت پایان ثبت‌نام الزامی است"),
    festivalStartDate: requiredString("تاریخ شروع جشنواره الزامی است"),
    festivalStartTime: requiredString("ساعت شروع جشنواره الزامی است"),
    festivalEndDate: requiredString("تاریخ پایان جشنواره الزامی است"),
    festivalEndTime: requiredString("ساعت پایان جشنواره الزامی است"),

    /* ------------------- requirements ------------------ */

    requiresResume: z.boolean().default(false),
    requiresInterview: z.boolean().default(false),

    /* ---------------------- terms ---------------------- */

    requiresAcceptanceOfTerms: z.boolean().default(false),
    termsText: optionalText(
      MAX_TERMS_LENGTH,
      `متن قوانین حداکثر ${MAX_TERMS_LENGTH} کاراکتر است`,
    ),
    termsUrl: optionalUrl("لینک قوانین معتبر نیست"),

    /* ---------------------- NEW: ارسال اثر جشنواره ---------------------- */

    requiresSubmission: z.boolean().default(false),
    submissionTypes: z
      .array(z.enum(["image", "video", "pdf", "zip", "link"]))
      .default([]),

    /* ------------------ installments ------------------- */

    allowInstallments: z.boolean().default(false),
    maxInstallments: optionalInt({
      label: "تعداد اقساط",
      min: 1,
      max: MAX_INSTALLMENTS,
    }),

    /* ------------------- categories -------------------- */

    categories: z.array(categorySchema).default([]),
    categoryDraft: z.any().optional(),
  })

  .superRefine((data, ctx) => {
    /* ------------ combine datetime using jalaliToDate ------------ */
    // Use the jalaliToDate helper to create Date objects for comparison
    const registrationStart = jalaliToDate(
      data.registrationStartDate,
      data.registrationStartTime,
    );
    const registrationEnd = jalaliToDate(
      data.registrationEndDate,
      data.registrationEndTime,
    );
    const festivalStart = jalaliToDate(
      data.festivalStartDate,
      data.festivalStartTime,
    );
    const festivalEnd = jalaliToDate(
      data.festivalEndDate,
      data.festivalEndTime,
    );

    // ---- Check if any date conversion failed ----
    // This is crucial because jalaliToDate returns null on invalid dates
    const dateFields = [
      "registrationStartDate",
      "registrationStartTime",
      "registrationEndDate",
      "registrationEndTime",
      "festivalStartDate",
      "festivalStartTime",
      "festivalEndDate",
      "festivalEndTime",
    ];
    dateFields.forEach((field, index) => {
      const value = (data as any)[field];
      // If the string is empty, it's handled by requiredString, so we only check non-empty invalid dates.
      if (
        value &&
        !jalaliToDate(
          field.endsWith("Time") ? (data as any)[dateFields[index - 1]] : value,
          field.endsWith("Time") ? value : undefined,
        )
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [field],
          message: `فرمت ${field.includes("Date") ? "تاریخ" : "زمان"} نامعتبر است`,
        });
      }
    });

    /* ---------------- date rules ---------------- */

    // تاریخ شروع ثبت‌نام نباید قبل از امروز باشد (Optional: Uncomment if needed)
    // const today = new Date();
    // today.setHours(0, 0, 0, 0);
    // if (registrationStart && registrationStart < today) {
    //   ctx.addIssue({
    //     code: z.ZodIssueCode.custom,
    //     path: ["registrationStartDate"],
    //     message: "تاریخ شروع ثبت‌نام نمی‌تواند قبل از امروز باشد",
    //   });
    // }

    // تاریخ شروع جشنواره نباید قبل از پایان ثبت‌نام باشد
    if (festivalStart && registrationEnd && festivalStart < registrationEnd) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["festivalStartDate"], // Point error to the festival start date
        message: "تاریخ شروع جشنواره باید بعد از پایان ثبت‌نام باشد",
      });
    }

    // تاریخ پایان جشنواره نباید قبل از شروع جشنواره باشد
    if (festivalEnd && festivalStart && festivalEnd < festivalStart) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["festivalEndDate"], // Point error to the festival end date
        message: "تاریخ پایان جشنواره باید بعد از تاریخ شروع جشنواره باشد",
      });
    }

    /* -------------------- terms -------------------- */
    if (data.requiresAcceptanceOfTerms && !data.termsText && !data.termsUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["termsText"], // Or termsUrl, depending on which one you want to highlight
        message:
          "در صورت اجباری بودن پذیرش قوانین، متن قوانین یا لینک قوانین الزامی است",
      });
    }

    /* ---------------- installments ---------------- */
    if (data.allowInstallments && data.maxInstallments === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["maxInstallments"],
        message: "در صورت فعال بودن پرداخت اقساطی، تعداد اقساط الزامی است",
      });
    }

    /* ---------------- categories logic ---------------- */
    const hasCategories = data.categories && data.categories.length > 0;
    const categoryRequiresResume = data.categories.some(
      (cat) => cat.requiresResume,
    );
    const categoryRequiresInterview = data.categories.some(
      (cat) => cat.requiresInterview,
    );
    const categoryRequiresSubmission = data.categories.some(
      (cat) => cat.requiresSubmission,
    );

    if (categoryRequiresResume && data.requiresResume) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["requiresResume"],
        message:
          "وقتی در یکی از بخش های رقابتی رزومه الزامی است، نمی‌توان در سطح جشنواره نیز رزومه را الزامی کرد",
      });
    }
    if (categoryRequiresInterview && data.requiresInterview) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["requiresInterview"],
        message:
          "وقتی در یکی از بخش های رقابتی مصاحبه الزامی است، نمی‌توان در سطح جشنواره نیز مصاحبه را الزامی کرد",
      });
    }
    if (categoryRequiresSubmission && data.requiresSubmission) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["requiresSubmission"],
        message:
          "وقتی در یکی از بخش های رقابتی ارسال اثر فعال است، نمی‌توان آن را در سطح جشنواره فعال کرد",
      });
    }
  });

/* ------------------------- types ------------------------- */
export type FestivalInput = z.input<typeof festivalSchema>;
export type FestivalData = z.infer<typeof festivalSchema>;
