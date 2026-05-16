import { prisma } from "@/lib/prisma";
import {
  FestivalData,
  FestivalInput,
} from "@/schemas/festival/festival.schema";
import moment from "moment-jalaali";
import "moment/locale/fa";

/* ---------------- combine date + time ---------------- */
export function combineDateTime(date?: string, time?: string) {
  if (!date) return null;

  const t = time || "00:00";

  const m = moment(`${date} ${t}`, "jYYYY/jMM/jDD HH:mm");

  if (!m.isValid()) {
    console.error("INVALID DATE:", date, time);
    return null;
  }

  return m.toDate();
}

/* ---------------- create festival ---------------- */

export async function createFestival(data: FestivalData) {
  try {
    console.log("CREATE FESTIVAL INPUT:", data);
    /* ---------- build dates ---------- */

    const registrationStart = combineDateTime(
      data.registrationStartDate,
      data.registrationStartTime,
    );

    const registrationEnd = combineDateTime(
      data.registrationEndDate,
      data.registrationEndTime,
    );

    const startDate = combineDateTime(
      data.festivalStartDate,
      data.festivalStartTime,
    );

    const endDate = combineDateTime(data.festivalEndDate, data.festivalEndTime);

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

    /* ---------- create festival ---------- */

    const festival = await prisma.festival.create({
      data: {
        /* ---------- basic ---------- */
        title: data.title,
        description: data.description ?? null,
        // posterMediaId: data.poster ?? null,
        posterMediaId: null,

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
        submissionTypes: data.submissionTypes ?? [],

        /* ---------- terms ---------- */
        requiresAcceptanceOfTerms: data.requiresAcceptanceOfTerms ?? false,
        termsText: data.termsText ?? null,
        termsUrl: data.termsUrl ?? null,

        /* ---------- installments ---------- */

        allowInstallments: data.allowInstallments ?? false,
        maxInstallments: data.maxInstallments ?? null,

        /* ---------- dates ---------- */

        registrationStart,
        registrationEnd,
        startDate,
        endDate,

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

// export async function createFestival(data: FestivalInput) {

//     const categoriesData = data.categories?.length
//     ? data.categories.map((cat) => ({
//         title: cat.title,
//         description: cat.description,
//         price: cat.price,
//         capacity: cat.capacity,
//         requiresResume: cat.requiresResume,
//         requiresInterview: cat.requiresInterview,
//         requiresSubmission: cat.requiresSubmission,
//         submissionTypes: cat.submissionTypes,
//       }))
//     : [];

//   console.log("categoriesData:", categoriesData);
// console.log(prisma);

// //   const festival = await prisma.festival.create({
// //     data: {
// //       title: data.title,
// //       description: data.description,
// //       posterMediaId: data.poster,

// //       slug: data.slug,
// //       seoTitle: data.seoTitle,
// //       seoDescription: data.seoDescription,

// //       requiresResume: data.requiresResume,
// //       requiresInterview: data.requiresInterview,
// //       requiresSubmission: data.requiresSubmission,
// //       submissionTypes: data.submissionTypes,

// //       allowInstallments: data.allowInstallments,
// //       maxInstallments: data.maxInstallments,

// //       basePrice: data.basePrice,
// //       capacity: data.capacity,

// //       registrationStart: combineDateTime(
// //         data.registrationStartDate,
// //         data.registrationStartTime
// //       ),
// //       registrationEnd: combineDateTime(
// //         data.registrationEndDate,
// //         data.registrationEndTime
// //       ),
// //       startDate: combineDateTime(
// //         data.festivalStartDate,
// //         data.festivalStartTime
// //       ),
// //       endDate: combineDateTime(
// //         data.festivalEndDate,
// //         data.festivalEndTime
// //       ),

// //       categories: {
// //         create: data.categories.map((cat) => ({
// //           title: cat.title,
// //           description: cat.description,
// //           price: cat.price,
// //           capacity: cat.capacity,
// //           requiresResume: cat.requiresResume,
// //           requiresInterview: cat.requiresInterview,
// //           requiresSubmission: cat.requiresSubmission,
// //           submissionTypes: cat.submissionTypes,
// //         })),
// //       },
// //     },
// //   });

// const festival = await prisma.festival.create({
//   data: {
//     /* ---------------- basic ---------------- */

//     title: data.title,
//     description: data.description ?? null,

//     // اگر poster در دیتابیس String? است (mediaId)
//     posterMediaId: data.poster ?? null,

//     slug: data.slug,

//     seoTitle: data.seoTitle ?? null,
//     seoDescription: data.seoDescription ?? null,

//     /* ---------------- requirements ---------------- */

//     requiresResume: data.requiresResume ?? false,
//     requiresInterview: data.requiresInterview ?? false,
//     requiresSubmission: data.requiresSubmission ?? false,
//     submissionTypes: data.submissionTypes ?? [],

//     /* ---------------- installments ---------------- */

//     allowInstallments: data.allowInstallments ?? false,
//     maxInstallments: data.maxInstallments ?? null,

//     /* ---------------- pricing ---------------- */

//     basePrice: data.basePrice ?? null,
//     capacity: data.capacity ?? null,

//     /* ---------------- dates ---------------- */

//     registrationStart: combineDateTime(
//       data.registrationStartDate,
//       data.registrationStartTime
//     ),

//     registrationEnd: combineDateTime(
//       data.registrationEndDate,
//       data.registrationEndTime
//     ),

//     startDate: combineDateTime(
//       data.festivalStartDate,
//       data.festivalStartTime
//     ),

//     endDate: combineDateTime(
//       data.festivalEndDate,
//       data.festivalEndTime
//     ),

//     /* ---------------- categories ---------------- */

//     categories: {
//       create: (data.categories ?? []).map((cat) => ({
//         title: cat.title,
//         description: cat.description ?? null,
//         price: cat.price ?? null,
//         capacity: cat.capacity ?? null,
//         requiresResume: cat.requiresResume ?? false,
//         requiresInterview: cat.requiresInterview ?? false,
//         requiresSubmission: cat.requiresSubmission ?? false,
//         submissionTypes: cat.submissionTypes ?? [],
//       })),
//     },
//   },
// });

//   console.log("Festival saved:", festival);

//   return festival;
// }
