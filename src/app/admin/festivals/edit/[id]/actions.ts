//actions.ts
"use server";

import { festivalSchema } from "@/schemas/festival/festival.schema";
import { editFestival, getFestivalById as getServiceFestival } from "@/services/festival/editFestival";
import { revalidatePath } from "next/cache";
import moment from "moment-jalaali";

/**
 * دریافت اطلاعات جشنواره و تبدیل تاریخ‌ها برای فرم
 */
export async function getFestivalById(id: string) {
   if (!id) return null;
  const festival = await getServiceFestival(id);

  if (!festival) return null;

  // تبدیل تاریخ‌های دیتابیس به فرمت مورد نیاز فرم (جلالی)
  return {
    ...festival,
    registrationStartDate: festival.registrationStart ? moment(festival.registrationStart).format("jYYYY/jMM/jDD") : "",
    registrationStartTime: festival.registrationStart ? moment(festival.registrationStart).format("HH:mm") : "",
    
    registrationEndDate: festival.registrationEnd ? moment(festival.registrationEnd).format("jYYYY/jMM/jDD") : "",
    registrationEndTime: festival.registrationEnd ? moment(festival.registrationEnd).format("HH:mm") : "",
    
    festivalStartDate: festival.startDate ? moment(festival.startDate).format("jYYYY/jMM/jDD") : "",
    festivalStartTime: festival.startDate ? moment(festival.startDate).format("HH:mm") : "",
    
    festivalEndDate: festival.endDate ? moment(festival.endDate).format("jYYYY/jMM/jDD") : "",
    festivalEndTime: festival.endDate ? moment(festival.endDate).format("HH:mm") : "",
  };
}

/**
 * اکشن ویرایش جشنواره
 */
export async function updateFestivalAction(data: any) {
  try {
    const { id, ...formData } = data;

    const parsed = festivalSchema.parse(formData);

    const result = await editFestival(id, parsed);

    if (result.success) {
      revalidatePath("/admin/festivals");
      revalidatePath(`/admin/festivals/edit/${id}`);
    }

    return result;
  } catch (error: any) {
    console.error("UPDATE ACTION ERROR:", error);

    return {
      success: false,
      error: error?.message ?? "خطا در عملیات ویرایش",
    };
  }
}


