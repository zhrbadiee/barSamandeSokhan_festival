//services/festival/getFestival.tsx
import { prisma } from "@/lib/prisma";

export async function getFestivals() {
  try {
    const festivals = await prisma.festival.findMany({
      orderBy: { startDate: "desc" },include: { 
        posterMedia: true,
      },
    });
    return festivals;
  } catch (error) {
    console.error("GET FESTIVALS ERROR:", error);
    return [];
  }
}
