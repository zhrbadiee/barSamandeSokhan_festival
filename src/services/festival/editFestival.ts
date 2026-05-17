// // services/festival/editFestival.ts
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

// /* ---------------- get festival by id ---------------- */

// export async function getFestivalById(id: string) {
//   console.log("SERVICE ID:", id);

//   return prisma.festival.findUnique({
//     where: { id },
//     include: {
//       categories: true,
//     },
//   });
// }

// /* ---------------- edit festival ---------------- */

// export async function editFestival(
//   id: string,
//   data: FestivalData,
// ) {
//   try {
//     console.log("EDIT FESTIVAL INPUT:", data);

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

//     const endDate = combineDateTime(
//       data.festivalEndDate,
//       data.festivalEndTime,
//     );

//     if (!registrationStart || !registrationEnd || !startDate || !endDate) {
//       return {
//         success: false,
//         error: "تاریخ‌های جشنواره معتبر نیستند",
//       };
//     }

//     /* ---------- update festival ---------- */

//     const festival = await prisma.festival.update({
//       where: { id },

//       data: {
//         /* ---------- basic ---------- */
//         title: data.title,
//         description: data.description ?? null,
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
//           deleteMany: {}, // حذف همه قبلی‌ها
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

//       include: {
//         categories: true,
//       },
//     });

//     console.log("FESTIVAL UPDATED:", festival.id);

//     return {
//       success: true,
//       festival,
//     };
//   } catch (error: any) {
//     console.error("EDIT FESTIVAL ERROR:", error);

//     return {
//       success: false,
//       error: error?.message ?? "خطا در ویرایش جشنواره",
//     };
//   }
// }

// services/festival/editFestival.ts
import { prisma } from "@/lib/prisma";
import { FestivalData } from "@/schemas/festival/festival.schema";
import { jalaliToDate } from "@/lib/date/jalali";
import fs from "fs/promises";
import path from "path";

/* ---------------- get festival by id ---------------- */

export async function getFestivalById(id: string) {
  console.log("SERVICE ID:", id);

  return prisma.festival.findUnique({
    where: { id },
    include: {
      categories: true,
    },
  });
}

/* ---------------- edit festival ---------------- */

export async function editFestival(id: string, data: FestivalData) {
  try {
    console.log("EDIT FESTIVAL INPUT:", data);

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

    if (!registrationStart || !registrationEnd || !startDate || !endDate) {
      return {
        success: false,
        error: "تاریخ‌های جشنواره معتبر نیستند",
      };
    }

    /* ---------- update festival ---------- */

    /* ---------- get old poster ---------- */

    const oldFestival = await prisma.festival.findUnique({
      where: { id },
      select: {
        posterMediaId: true,
        posterMedia: true,
      },
    });

    const festival = await prisma.festival.update({
      where: { id },

      data: {
        /* ---------- basic ---------- */
        title: data.title,
        description: data.description ?? null,
        posterMediaId: data.posterMediaId ?? undefined,
        status: data.status ?? undefined,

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
          deleteMany: {},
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

      include: {
        categories: true,
      },
    });

    console.log("FESTIVAL UPDATED:", festival.id);

    /* ---------- delete old poster if changed ---------- */

    if (
      oldFestival?.posterMediaId &&
      data.posterMediaId &&
      oldFestival.posterMediaId !== data.posterMediaId
    ) {
      try {
        const oldMedia = await prisma.media.findUnique({
          where: { id: oldFestival.posterMediaId },
        });

        if (oldMedia?.url) {
          const filePath = path.join(process.cwd(), "public", oldMedia.url);

          // حذف فایل از سرور
          await fs.unlink(filePath).catch(() => {});

          // حذف رکورد مدیا از دیتابیس
          await prisma.media.delete({
            where: { id: oldFestival.posterMediaId },
          });

          console.log("OLD POSTER DELETED");
        }
      } catch (err) {
        console.error("DELETE OLD POSTER ERROR:", err);
      }
    }

    return {
      success: true,
      festival,
    };
  } catch (error: any) {
    console.error("EDIT FESTIVAL ERROR:", error);

    return {
      success: false,
      error: error?.message ?? "خطا در ویرایش جشنواره",
    };
  }
}
