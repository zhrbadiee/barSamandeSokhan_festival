// page.tsx
import { notFound } from "next/navigation";
import { getFestivalById } from "./actions";
import { EditFestivalForm } from "@/components/admin/festivals/edit/EditFestivalForm";
import { mapFestivalToForm } from "@/lib/mappers/mapFestivalToForm";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const festival = await getFestivalById(id);

  const formData = mapFestivalToForm(festival);

  if (!festival) {
    notFound();
  }

  return <EditFestivalForm festival={formData} />;
}
