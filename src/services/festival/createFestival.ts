// //services/festival/createFestival.ts
// import { prisma } from "@/lib/prisma";
// import { FestivalData } from "@/schemas/festival/festival.schema";
// import moment from "moment-jalaali";
// import "moment/locale/fa";

// /* ---------------- combine date + time ---------------- */
// export function combineDateTime(date?: string, time?: string) {
//   if (!date) return null;

//   const t = time || "00:00";

//   const m = moment(`${date} ${t}`, "jYYYY/jMM/jDD HH:mm");

//   if (!m.isValid()) {
//     console.error("INVALID DATE:", date, time);
//     return null;
//   }

//   return m.toDate();
// }

// /* ---------------- create festival ---------------- */

// export async function createFestival(data: FestivalData) {
//   try {
//     console.log("CREATE FESTIVAL INPUT:", data);
//     /* ---------- build dates ---------- */

//     const registrationStart = combineDateTime(
//       data.registrationStartDate,
//       data.registrationStartTime,
//     );

//     const registrationEnd = combineDateTime(
//       data.registrationEndDate,
//       data.registrationEndTime,
//     );

//     const startDate = combineDateTime(
//       data.festivalStartDate,
//       data.festivalStartTime,
//     );

//     const endDate = combineDateTime(data.festivalEndDate, data.festivalEndTime);

//     console.log("DATES:", {
//       registrationStart,
//       registrationEnd,
//       startDate,
//       endDate,
//     });

//     /* ---------- validate dates ---------- */

//     if (!registrationStart || !registrationEnd || !startDate || !endDate) {
//       return {
//         success: false,
//         error: "تاریخ‌های جشنواره معتبر نیستند",
//       };
//     }

//     /* ---------- create festival ---------- */

//     const festival = await prisma.festival.create({
//       data: {
//         /* ---------- basic ---------- */
//         title: data.title,
//         description: data.description ?? null,
//         // posterMediaId: data.poster ?? null,
//         posterMediaId: null,

//         /* ---------- pricing ---------- */
//         basePrice: data.basePrice ?? null,
//         capacity: data.capacity ?? null,

//         /* ---------- seo ---------- */
//         slug: data.slug,
//         seoTitle: data.seoTitle ?? null,
//         seoDescription: data.seoDescription ?? null,

//         /* ---------- requirements ---------- */

//         requiresResume: data.requiresResume ?? false,
//         requiresInterview: data.requiresInterview ?? false,

//         requiresSubmission: data.requiresSubmission ?? false,
//         submissionTypes: data.submissionTypes ?? [],

//         /* ---------- terms ---------- */
//         requiresAcceptanceOfTerms: data.requiresAcceptanceOfTerms ?? false,
//         termsText: data.termsText ?? null,
//         termsUrl: data.termsUrl ?? null,

//         /* ---------- installments ---------- */

//         allowInstallments: data.allowInstallments ?? false,
//         maxInstallments: data.maxInstallments ?? null,

//         /* ---------- dates ---------- */

//         registrationStart,
//         registrationEnd,
//         startDate,
//         endDate,

//         /* ---------- categories ---------- */

//         categories: {
//           create: (data.categories ?? []).map((cat) => ({
//             title: cat.title,
//             description: cat.description ?? null,
//             price: cat.price ?? null,
//             capacity: cat.capacity ?? null,
//             requiresResume: cat.requiresResume ?? false,
//             requiresInterview: cat.requiresInterview ?? false,
//             requiresSubmission: cat.requiresSubmission ?? false,
//             submissionTypes: cat.submissionTypes ?? [],
//           })),
//         },
//       },
//     });

//     console.log("FESTIVAL CREATED:", festival.id);

//     return {
//       success: true,
//       festival,
//     };
//   } catch (error) {
//     console.error("CREATE FESTIVAL ERROR:", error);

//     return {
//       success: false,
//       error: error?.message ?? "خطا در ایجاد جشنواره",
//     };
//   }
// }

//services/festival/createFestival.ts
import { prisma } from "@/lib/prisma";
import { FestivalData } from "@/schemas/festival/festival.schema";
import { jalaliToDate } from "@/lib/date/jalali";
import { MAX_FESTIVAL_POSTER_UPLOAD_SIZE } from "@/lib/constants/festival";
import { createImageMedia } from "@/services/media/createImageMedia";

/* ---------------- create festival ---------------- */

export async function createFestival(data: FestivalData) {
  try {
    console.log("CREATE FESTIVAL INPUT:", data);
    /* ---------- build dates ---------- */

    const registrationStart = jalaliToDate(
      data.registrationStartDate,
      data.registrationStartTime,
    );

    const registrationEnd = jalaliToDate(
      data.registrationEndDate,
      data.registrationEndTime,
    );

    const startDate = jalaliToDate(
      data.festivalStartDate,
      data.festivalStartTime,
    );

    const endDate = jalaliToDate(data.festivalEndDate, data.festivalEndTime);

    console.log("DATES:", {
      registrationStart,
      registrationEnd,
      startDate,
      endDate,
    });

    /* ---------- validate dates ---------- */

    if (!registrationStart || !registrationEnd || !startDate || !endDate) {
      return {
        success: false,
        error: "تاریخ‌های جشنواره معتبر نیستند",
      };
    }

    let posterMediaId: string | null = null;

      if (data.poster) {
    const media = await createImageMedia(
      data.poster,
      "festivals",
      MAX_FESTIVAL_POSTER_UPLOAD_SIZE,
      `پوستر ${data.title}`
    );

    posterMediaId = media?.id ?? null;
  }
    /* ---------- create festival ---------- */

    const festival = await prisma.festival.create({
      data: {
        /* ---------- basic ---------- */
        title: data.title,
        description: data.description ?? null,
        status: data.status ?? FestivalStatus.DRAFT,
        // posterMediaId: data.poster ?? null,
        posterMediaId,

        /* ---------- pricing ---------- */
        basePrice: data.basePrice ?? null,
        capacity: data.capacity ?? null,

        /* ---------- seo ---------- */
        slug: data.slug,
        seoTitle: data.seoTitle ?? null,
        seoDescription: data.seoDescription ?? null,

        /* ---------- requirements ---------- */

        requiresResume: data.requiresResume ?? false,
        requiresInterview: data.requiresInterview ?? false,

        requiresSubmission: data.requiresSubmission ?? false,
        // اگر submissionTypes هم نیاز به تبدیل یا نرمال‌سازی دارد، اینجا اعمال شود
        submissionTypes: data.submissionTypes ?? [],

        /* ---------- terms ---------- */
        requiresAcceptanceOfTerms: data.requiresAcceptanceOfTerms ?? false,
        termsText: data.termsText ?? null,
        termsUrl: data.termsUrl ?? null,

        /* ---------- installments ---------- */

        allowInstallments: data.allowInstallments ?? false,
        maxInstallments: data.maxInstallments ?? null,

        /* ---------- dates ---------- */

        registrationStart, // الان از نوع Date | null است
        registrationEnd, // الان از نوع Date | null است
        startDate, // الان از نوع Date | null است
        endDate, // الان از نوع Date | null است

        /* ---------- categories ---------- */

        categories: {
          create: (data.categories ?? []).map((cat) => ({
            title: cat.title,
            description: cat.description ?? null,
            price: cat.price ?? null,
            capacity: cat.capacity ?? null,
            requiresResume: cat.requiresResume ?? false,
            requiresInterview: cat.requiresInterview ?? false,
            requiresSubmission: cat.requiresSubmission ?? false,
            // اگر submissionTypes در categories هم نیاز به تبدیل دارد، اینجا اعمال شود
            submissionTypes: cat.submissionTypes ?? [],
          })),
        },
      },
    });

    console.log("FESTIVAL CREATED:", festival.id);

    return {
      success: true,
      festival,
    };
  } catch (error) {
    console.error("CREATE FESTIVAL ERROR:", error);

    return {
      success: false,
      error: error?.message ?? "خطا در ایجاد جشنواره",
    };
  }
}
