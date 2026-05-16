"use server";

import { festivalSchema } from "@/schemas/festival/festival.schema";
import { createFestival } from "@/services/festival/createFestival";

export async function createFestivalAction(data: unknown) {
  console.log("ACTION CALLED"); // تست
  const parsed = festivalSchema.parse(data);

  // const festival = await createFestival(parsed);
  return await createFestival(parsed);
}
