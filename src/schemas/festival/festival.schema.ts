// // festival.schema.ts
// import { z } from "zod";

// import {
//   requiredText,
//   optionalText,
//   optionalUrl,
//   optionalInt,
// } from "@/lib/zod/helpers";

// import {
//   MAX_RIAL_PRICE,
//   MAX_DESCRIPTION_LENGTH,
//   MAX_CAPACITY,
//   MIN_TITLE_LENGTH,
//   MAX_TITLE_LENGTH,
//   MAX_TERMS_LENGTH,
//   MAX_INSTALLMENTS,
// } from "@/lib/constants/festival";
// import {
//   MAX_SEO_DESCRIPTION_LENGTH,
//   MAX_SEO_TITLE_LENGTH,
// } from "@/lib/constants/seo";

// /* --------------------------- helpers --------------------------- */

// const requiredString = (message: string) => z.string().trim().min(1, message);

// /* ------------------------ shared fields ------------------------ */

// const baseFields = {
//   title: requiredText({
//     min: MIN_TITLE_LENGTH,
//     max: MAX_TITLE_LENGTH,
//     minMessage: `عنوان باید حداقل ${MIN_TITLE_LENGTH} کاراکتر باشد`,
//     maxMessage: `عنوان باید حداکثر ${MAX_TITLE_LENGTH} کاراکتر باشد`,
//   }),

//   description: optionalText(
//     MAX_DESCRIPTION_LENGTH,
//     `توضیحات حداکثر ${MAX_DESCRIPTION_LENGTH} کاراکتر است`,
//   ),
// };

// /* ---------------------- category schema ------------------------ */

// export const categorySchema = z.object({
//   ...baseFields,

//   price: optionalInt({
//     label: "قیمت",
//     min: 0,
//     max: MAX_RIAL_PRICE,
//   }),

//   capacity: optionalInt({
//     label: "ظرفیت",
//     min: 1,
//     max: MAX_CAPACITY,
//   }),

//   requiresResume: z.boolean().default(false),

//   requiresInterview: z.boolean().default(false),

//   requiresSubmission: z.boolean().default(false),

//   submissionTypes: z
//     .array(z.enum(["image", "video", "pdf", "zip", "link"]))
//     .default([]),
// });

// /* ---------------------- festival schema ------------------------ */

// export const festivalSchema = z
//   .object({
//     ...baseFields,
//     poster: z.instanceof(File).nullable().optional(),

//     /* ---------------- pricing/capacity ---------------- */

//     basePrice: optionalInt({
//       label: "قیمت پایه",
//       min: 0,
//       max: MAX_RIAL_PRICE,
//     }),

//     capacity: optionalInt({
//       label: "ظرفیت کل جشنواره",
//       min: 1,
//       max: MAX_CAPACITY,
//     }),
//     /* ---------------------- SEO ---------------------- */

//     slug: requiredString("اسلاگ الزامی است")
//       .transform((v) => v.trim().replace(/\s+/g, "-").replace(/-+/g, "-"))
//       .refine(
//         (v) => /^[\u0600-\u06FFa-zA-Z0-9-]+$/.test(v),
//         "اسلاگ فقط می‌تواند شامل حروف فارسی، انگلیسی، عدد و - باشد",
//       ),

//     seoTitle: optionalText(
//       MAX_SEO_TITLE_LENGTH,
//       `حداکثر ${MAX_SEO_TITLE_LENGTH} کاراکتر برای SEO Title`,
//     ),

//     seoDescription: optionalText(
//       MAX_SEO_DESCRIPTION_LENGTH,
//       `حداکثر ${MAX_SEO_DESCRIPTION_LENGTH} کاراکتر برای SEO Description`,
//     ),

//     /* ---------------------- dates ---------------------- */

//     registrationStartDate: requiredString("تاریخ شروع ثبت‌نام الزامی است"),

//     registrationStartTime: requiredString("ساعت شروع ثبت‌نام الزامی است"),

//     registrationEndDate: requiredString("تاریخ پایان ثبت‌نام الزامی است"),

//     registrationEndTime: requiredString("ساعت پایان ثبت‌نام الزامی است"),

//     festivalStartDate: requiredString("تاریخ شروع جشنواره الزامی است"),

//     festivalStartTime: requiredString("ساعت شروع جشنواره الزامی است"),

//     festivalEndDate: requiredString("تاریخ پایان جشنواره الزامی است"),

//     festivalEndTime: requiredString("ساعت پایان جشنواره الزامی است"),

//     /* ------------------- requirements ------------------ */

//     requiresResume: z.boolean().default(false),

//     requiresInterview: z.boolean().default(false),

//     /* ---------------------- terms ---------------------- */

//     requiresAcceptanceOfTerms: z.boolean().default(false),

//     termsText: optionalText(
//       MAX_TERMS_LENGTH,
//       `متن قوانین حداکثر ${MAX_TERMS_LENGTH} کاراکتر است`,
//     ),

//     termsUrl: optionalUrl("لینک قوانین معتبر نیست"),

//     /* ---------------------- NEW: ارسال اثر جشنواره ---------------------- */

//     requiresSubmission: z.boolean().default(false),

//     submissionTypes: z
//       .array(z.enum(["image", "video", "pdf", "zip", "link"]))
//       .default([]),

//     /* ------------------ installments ------------------- */

//     allowInstallments: z.boolean().default(false),

//     maxInstallments: optionalInt({
//       label: "تعداد اقساط",
//       min: 1,
//       max: MAX_INSTALLMENTS,
//     }),

//     /* ------------------- categories -------------------- */

//     categories: z.array(categorySchema).default([]),
//     categoryDraft: z.any().optional(),
//   })

//   .superRefine((data, ctx) => {
//     /* ------------------- today ------------------- */

//     // const today = new Date();

//     // today.setHours(0, 0, 0, 0);

//     /* ------------ combine datetime ------------ */

//     // const registrationStart = new Date(
//     //   `${data.registrationStartDate}T${data.registrationStartTime}`,
//     // );

//     // const registrationEnd = new Date(
//     //   `${data.registrationEndDate}T${data.registrationEndTime}`,
//     // );

//     // const festivalStart = new Date(
//     //   `${data.festivalStartDate}T${data.festivalStartTime}`,
//     // );

//     /* ------------ normalize date only ------------ */

//     // const registrationStartOnly = new Date(registrationStart);

//     // registrationStartOnly.setHours(0, 0, 0, 0);

//     /* ---------------- date rules ---------------- */

//     // // تاریخ شروع ثبت‌نام نباید قبل از امروز باشد
//     // if (registrationStartOnly < today) {
//     //   ctx.addIssue({
//     //     code: z.ZodIssueCode.custom,
//     //     path: ["registrationStartDate"],
//     //     message:
//     //       "تاریخ شروع ثبت‌نام نمی‌تواند قبل از امروز باشد",
//     //   });
//     // }

//     // // تاریخ شروع جشنواره نباید قبل از پایان ثبت‌نام باشد
//     // if (festivalStart < registrationEnd) {
//     //   ctx.addIssue({
//     //     code: z.ZodIssueCode.custom,
//     //     path: ["festivalStartDate"],
//     //     message:
//     //       "تاریخ شروع جشنواره باید بعد از پایان ثبت‌نام باشد",
//     //   });
//     // }

//     /* -------------------- terms -------------------- */

//     if (data.requiresAcceptanceOfTerms && !data.termsText && !data.termsUrl) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         path: ["termsText"],
//         message:
//           "در صورت اجباری بودن پذیرش قوانین، متن قوانین یا لینک قوانین الزامی است",
//       });
//     }

//     /* ---------------- installments ---------------- */

//     if (data.allowInstallments && data.maxInstallments === undefined) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         path: ["maxInstallments"],
//         message: "در صورت فعال بودن پرداخت اقساطی، تعداد اقساط الزامی است",
//       });
//     }

//     /* ---------------- categories logic ---------------- */

//     const hasCategories = data.categories && data.categories.length > 0;

//     const categoryRequiresResume = data.categories.some(
//       (cat) => cat.requiresResume,
//     );

//     const categoryRequiresInterview = data.categories.some(
//       (cat) => cat.requiresInterview,
//     );

//     const categoryRequiresSubmission = data.categories.some(
//       (cat) => cat.requiresSubmission,
//     );

//     /* اگر هر دسته‌ای رزومه بخواهد */
//     if (categoryRequiresResume && data.requiresResume) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         path: ["requiresResume"],
//         message:
//           "وقتی در یکی از بخش های رقابتی رزومه الزامی است، نمی‌توان در سطح جشنواره نیز رزومه را الزامی کرد",
//       });
//     }

//     /* اگر هر دسته‌ای مصاحبه بخواهد */
//     if (categoryRequiresInterview && data.requiresInterview) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         path: ["requiresInterview"],
//         message:
//           "وقتی در یکی از بخش های رقابتی مصاحبه الزامی است، نمی‌توان در سطح جشنواره نیز مصاحبه را الزامی کرد",
//       });
//     }

//     /* اگر هر دسته‌ای ارسال اثر بخواهد */
//     if (categoryRequiresSubmission && data.requiresSubmission) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         path: ["requiresSubmission"],
//         message:
//           "وقتی در یکی از بخش های رقابتی ارسال اثر فعال است، نمی‌توان آن را در سطح جشنواره فعال کرد",
//       });
//     }

    
//   });

// /* ------------------------- types ------------------------- */

// export type FestivalInput = z.input<typeof festivalSchema>;

// export type FestivalData = z.infer<typeof festivalSchema>;


// festival.schema.ts
import { z } from "zod";

import {
  requiredText,
  optionalText,
  optionalUrl,
  optionalInt,
} from "@/lib/zod/helpers";

import {
  MAX_RIAL_PRICE,
  MAX_DESCRIPTION_LENGTH,
  MAX_CAPACITY,
  MIN_TITLE_LENGTH,
  MAX_TITLE_LENGTH,
  MAX_TERMS_LENGTH,
  MAX_INSTALLMENTS,
} from "@/lib/constants/festival";

import {
  MAX_SEO_DESCRIPTION_LENGTH,
  MAX_SEO_TITLE_LENGTH,
} from "@/lib/constants/seo";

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

  .transform((data) => {
    if (!data.requiresSubmission) {
      return { ...data, submissionTypes: [] };
    }
    return data;
  })

  .superRefine((data, ctx) => {
    if (data.requiresSubmission && data.submissionTypes.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["submissionTypes"],
        message:
          "در صورت فعال بودن ارسال اثر، باید حداقل یک نوع فایل انتخاب شود",
      });
    }
  });

/* ---------------------- festival schema ------------------------ */

export const festivalSchema = z
  .object({
    ...baseFields,

    poster: z.instanceof(File).nullable().optional(),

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

    /* ---------------------- ارسال اثر جشنواره ---------------------- */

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

  .transform((data) => {
    if (!data.requiresSubmission) {
      return { ...data, submissionTypes: [] };
    }
    return data;
  })

  .superRefine((data, ctx) => {
    /* -------------------- terms -------------------- */

    if (data.requiresAcceptanceOfTerms && !data.termsText && !data.termsUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["termsText"],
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

    /* ---------------- submission festival ---------------- */

    if (data.requiresSubmission && data.submissionTypes.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["submissionTypes"],
        message:
          "در صورت فعال بودن ارسال اثر، حداقل یک نوع فایل باید انتخاب شود",
      });
    }

    /* ---------------- categories logic ---------------- */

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
