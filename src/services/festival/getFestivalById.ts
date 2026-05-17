////services/festival/getFestivalById.tsx
import { prisma } from "@/lib/prisma";

export async function getFestivalById(id: number) {
  try {
    const festival = await prisma.festival.findUnique({
      where: { id },
    });
    return festival;
  } catch (error) {
    console.error("GET FESTIVAL BY ID ERROR:", error);
    return null;
  }
}
