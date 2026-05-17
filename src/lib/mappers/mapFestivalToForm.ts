// mapFestivalToForm.ts
import { dateToJalali, dateToTime } from "@/lib/date/jalali";
export function mapFestivalToForm(festival: any) {
  return {
    ...festival,
    title: festival.title ?? "",
    description: festival.description ?? "",
    basePrice: festival.basePrice ?? "",
    capacity: festival.capacity ?? "",

    status: festival.status ?? "DRAFT",
    
    slug: festival.slug ?? "",
    seoTitle: festival.seoTitle ?? "",
    seoDescription: festival.seoDescription ?? "",
    
    posterMediaId: festival.posterMediaId ?? "",
    
    requiresResume: festival.requiresResume ?? false,
    requiresInterview: festival.requiresInterview ?? false,

    requiresSubmission: festival.requiresSubmission ?? false,
    submissionTypes: festival.submissionTypes ?? [],

    termsText: festival.termsText ?? "",
    termsUrl: festival.termsUrl ?? "",
    requiresAcceptanceOfTerms: festival.requiresAcceptanceOfTerms ?? false,

    allowInstallments: festival.allowInstallments ?? false,
    maxInstallments: festival.maxInstallments ?? "",

    categories: (festival.categories ?? []).map((cat: any) => ({
      ...cat,
      title: cat.title ?? "",
      description: cat.description ?? "",
      price: cat.price ?? "",
      capacity: cat.capacity ?? "",
      submissionTypes: cat.submissionTypes ?? [],
      requiresResume: cat.requiresResume ?? false,
      requiresInterview: cat.requiresInterview ?? false,
      requiresSubmission: cat.requiresSubmission ?? false,
    })),

    /* ---------- registration ---------- */

    registrationStartDate: dateToJalali(festival.registrationStart),
    registrationStartTime: dateToTime(festival.registrationStart),

    registrationEndDate: dateToJalali(festival.registrationEnd),
    registrationEndTime: dateToTime(festival.registrationEnd),

    /* ---------- festival ---------- */

    festivalStartDate: dateToJalali(festival.startDate),
    festivalStartTime: dateToTime(festival.startDate),

    festivalEndDate: dateToJalali(festival.endDate),
    festivalEndTime: dateToTime(festival.endDate),
  };
}
