import { prisma } from "@/lib/prisma";

export async function deleteFestival(id: string) {
  try {
    await prisma.festival.delete({
      where: { id },
    });
    return { success: true };
  } catch (error) {
    console.error("DELETE FESTIVAL ERROR:", error);
    return {
      success: false,
      error: error?.message ?? "خطا در حذف جشنواره",
    };
  }
}
