// //FestivalInfoSection.tsx
"use client";

import { Info } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Controller } from "react-hook-form";

import { Editor } from "@/components/ui/editor/Editor";

import { FestivalInput } from "@/schemas/festival/festival.schema";

import { normalizeText } from "@/lib/persian/normalize";

import { formatTomanHintFromRialInput } from "@/lib/persian/price";
import { NumericInput } from "@/components/ui/form/numeric-input";

import {
  MAX_DESCRIPTION_LENGTH,
  MAX_TITLE_LENGTH,
} from "@/lib/constants/festival";

export default function FestivalInfoSection() {
  const {
    register,
    watch,
    setValue,
    control,
    trigger,
    formState: { errors },
  } = useFormContext<FestivalInput>();

  const capacity = watch("capacity", "");
  const basePrice = watch("basePrice", "");
  const description = watch("description", "");

  const tomanHint = formatTomanHintFromRialInput(basePrice);

  const handleTitleChange = (value: string) => {
    const normalized = normalizeText(value);

    setValue("title", normalized, {
      shouldValidate: true,
    });
  };

  return (
    <div className="rounded-2xl border bg-white p-6">
      <div className="mb-6 flex items-center gap-2 border-b pb-4">
        <Info size={18} className="text-primary" />
        <h2 className="font-bold">اطلاعات جشنواره</h2>
      </div>

      <div className="space-y-5">
        {/* title */}
        <div>
          <label className="text-sm">عنوان جشنواره</label>

          <input
            {...register("title")}
            maxLength={MAX_TITLE_LENGTH}
            onChange={(e) => handleTitleChange(e.target.value)}
            className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
              errors.title ? "border-red-500" : "border-gray-300"
            }`}
          />

          {errors.title && (
            <p className="mt-1 text-xs font-semibold text-red-600">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* capacity + base price */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm">ظرفیت</label>

            <NumericInput name="capacity" placeholder="مثلاً ۲۰۰" />
            {errors.capacity && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.capacity.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm">قیمت پایه (ریال)</label>
            <NumericInput
              name="basePrice"
              error={!!errors.basePrice}
              placeholder="مثلاً 50000"
            />
            {tomanHint && (
              <p className="mt-1 text-xs text-gray-500">معادل: {tomanHint}</p>
            )}

            {errors.basePrice && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.basePrice.message}
              </p>
            )}
          </div>
        </div>

        {/* description */}
        <div>
          <label className="text-sm">توضیحات جشنواره</label>
          <div className="mt-2">
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Editor value={field.value} onChange={(value) => {
        field.onChange(value);
        trigger("description");
      }} />
              )}
            />
          </div>

          {errors.description && (
            <p className="mt-1 text-xs font-semibold text-red-600">
              {errors.description.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
