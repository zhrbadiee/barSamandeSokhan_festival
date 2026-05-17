//actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { dateToJalali } from "@/lib/date/jalali";
import { getFestivals as getFestivalsService } from "@/services/festival/getFestivals";
import { deleteFestival as deleteFestivalService } from "@/services/festival/deleteFestival";
import { updateFestivalStatus } from "@/services/festival/updateFestivalStatus";
import { getFestivalById as getFestivalByIdService } from "@/services/festival/getFestivalById";
import { toggleFestivalArchive as toggleFestivalArchiveService } 
from "@/services/festival/toggleFestivalArchive";

export type FestivalListItem = {
 id: string;
  title: string;
  description: string | null;
  status: "DRAFT" | "ACTIVE";
  isArchived: boolean;

  festivalStartDate: string | null;
  festivalEndDate: string | null;

  registrationStart: string | null;
  registrationEnd: string | null;

  poster?: string | null;
};

export async function getFestivals(): Promise<FestivalListItem[]> {
  const festivals = await getFestivalsService();

  return festivals.map((festival: any) => ({
    id: festival.id,
    title: festival.title,
    description: festival.description,

    status: festival.status,
    isArchived: festival.isArchived,

    festivalStartDate: dateToJalali(festival.startDate),
    festivalEndDate: dateToJalali(festival.endDate),

    registrationStart: dateToJalali(festival.registrationStart),
    registrationEnd: dateToJalali(festival.registrationEnd),

    poster: festival.posterMedia?.url ?? null,
  }));
}

export async function deleteFestival(id: string) {
  const result = await deleteFestivalService(id);

  if (!result.success) {
    throw new Error(result.error || "خطا در حذف جشنواره");
  }

  revalidatePath("/admin/festivals");

  return result;
}

export async function toggleFestivalStatus(
  id: string,
  currentStatus: "ACTIVE" | "DRAFT"
) {
  const newStatus = currentStatus === "ACTIVE" ? "DRAFT" : "ACTIVE";

  await updateFestivalStatus(id, newStatus);

  revalidatePath("/admin/festivals");
}

export async function getFestivalById(id: number) {
  return await getFestivalByIdService(id);
}

export async function toggleFestivalArchive(
  id: string,
  current: boolean
) {
  await toggleFestivalArchiveService(id, current);

  revalidatePath("/admin/festivals");
}
