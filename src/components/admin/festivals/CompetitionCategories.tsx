//CompetitionCategories.tsx
"use client";

import { useState } from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";

import { Pencil, Trash2, Trophy } from "lucide-react";
import { Info } from "lucide-react";

import Toggle from "@/components/ui/toggle";
import { NumericInput } from "@/components/ui/form/numeric-input";
import { Editor } from "@/components/ui/editor/Editor";

import type { FestivalInput } from "@/schemas/festival/festival.schema";
import { categorySchema } from "@/schemas/festival/festival.schema";

import { formatRial } from "@/lib/persian/price";
import { formatTomanHintFromRialInput } from "@/lib/persian/price";
import { toPersianDigits } from "@/lib/persian/digits";

const EMPTY_DRAFT = {
  id: "",
  title: "",
  description: "",
  price: undefined,
  capacity: undefined,
  requiresResume: false,
  requiresInterview: false,
  requiresSubmission: false,
  submissionTypes: [],
  isActive: true,
};

export default function CompetitionCategories() {
  const {
    control,
    watch,
    setValue,
    clearErrors,
    trigger,
    getValues,
    setError,
    formState: { errors },
  } = useFormContext<FestivalInput>();

  const { remove } = useFieldArray({
    control,
    name: "categories",
  });

  const categories = watch("categories") || [];
  const draft = watch("categoryDraft");

  const watchedPrice = watch("categoryDraft.price");

  const [showForm, setShowForm] = useState(false);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const resetDraft = () => {
    setValue("categoryDraft", EMPTY_DRAFT);

    clearErrors("categoryDraft");

    setEditingIndex(null);
    setShowForm(false);
  };

  const handleAdd = () => {
    setValue("categoryDraft", {
      ...EMPTY_DRAFT,
      id: crypto.randomUUID(),
    });

    clearErrors("categoryDraft");

    setEditingIndex(null);
    setShowForm(true);
  };

  const handleEdit = (index: number) => {
    setValue("categoryDraft", categories[index]);

    clearErrors("categoryDraft");

    setEditingIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index: number) => {
    remove(index);

    if (categories.length === 1) {
      setShowForm(false);
    }
  };

  // const handleSave = async () => {
  //   const valid = await trigger("categoryDraft");
  //   if (!valid) return;
  //   const draftValue = getValues("categoryDraft");
  //   if (!draftValue) return;

  //   const updated = [...categories];

  //   if (editingIndex !== null) {
  //     updated[editingIndex] = draftValue;
  //   } else {
  //     updated.push(draftValue);
  //   }

  //   setValue("categories", updated, {
  //     shouldValidate: true,
  //   });

  //   resetDraft();
  // };

  const handleSave = async () => {
    const draftValue = getValues("categoryDraft");
    if (!draftValue) return;

    const result = categorySchema.safeParse(draftValue);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const path = issue.path.join(".");

        setError(`categoryDraft.${path}` as any, {
          type: "manual",
          message: issue.message,
        });
      });

      return;
    }

    const updated = [...categories];

    if (editingIndex !== null) {
      updated[editingIndex] = draftValue;
    } else {
      updated.push(draftValue);
    }

    setValue("categories", updated, {
      shouldValidate: true,
    });

    resetDraft();
  };

  return (
    <div className="space-y-6  bg-white rounded-2xl border p-6">
      <div className="mb-6 flex items-center gap-2 border-b pb-4">
        <Trophy size={18} className="text-primary" />
        <h2 className="font-bold"> بخش‌های رقابتی</h2>
      </div>
      {/* initial toggle */}
      {categories.length === 0 && (
        <div className="rounded-2xl border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">
              آیا این جشنواره بخش رقابتی دارد؟
            </p>

            <Toggle
              size="sm"
              enabled={showForm}
              onChange={(enabled) => {
                if (enabled) {
                  handleAdd();
                } else {
                  setValue("categories", []);
                  resetDraft();
                }
              }}
            />
          </div>
        </div>
      )}

      {/* header */}
      {categories.length > 0 && (
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">بخش‌های رقابتی</h3>

          <button
            type="button"
            onClick={handleAdd}
            className="rounded-xl bg-primary px-4 py-2 text-sm text-white"
          >
            + افزودن بخش
          </button>
        </div>
      )}

      {/* form */}
      {showForm && (
        <div className="space-y-5 rounded-2xl border bg-gray-50 p-5">
          <div className="grid gap-4 md:grid-cols-3">
            {/* title */}
            <div>
              <label className="mb-2 block text-xs font-medium">
                عنوان بخش
              </label>

              <Controller
                control={control}
                name="categoryDraft.title"
                render={({ field }) => (
                  <input
                    {...field}
                    placeholder="مثلاً حافظ‌خوانی"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${
                      errors.categoryDraft?.title
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                )}
              />

              {errors.categoryDraft?.title && (
                <p className="mt-1 text-xs font-semibold text-red-600">
                  {errors.categoryDraft.title.message as string}
                </p>
              )}
            </div>

            {/* price */}
            <div>
              <label className="mb-2 block text-xs font-medium">
                هزینه (ریال)
              </label>

              <NumericInput
                name="categoryDraft.price"
                placeholder="مثلاً 720000"
                error={!!errors.categoryDraft?.price}
              />

              {!!watchedPrice && (
                <p className="mt-1 text-xs text-gray-500">
                  {formatTomanHintFromRialInput(String(watchedPrice))}
                </p>
              )}

              {errors.categoryDraft?.price && (
                <p className="mt-1 text-xs font-semibold text-red-600">
                  {errors.categoryDraft.price.message as string}
                </p>
              )}
            </div>

            {/* capacity */}
            <div>
              <label className="mb-2 block text-xs font-medium">ظرفیت</label>

              <NumericInput
                name="categoryDraft.capacity"
                placeholder="مثلاً 50"
                error={!!errors.categoryDraft?.capacity}
              />

              {errors.categoryDraft?.capacity && (
                <p className="mt-1 text-xs font-semibold text-red-600">
                  {errors.categoryDraft.capacity.message as string}
                </p>
              )}
            </div>
          </div>

          {/* toggles */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl border bg-white px-4 py-3">
              <span className="text-sm">نیاز به رزومه</span>

              <Controller
                control={control}
                name="categoryDraft.requiresResume"
                render={({ field }) => (
                  <Toggle
                    size="sm"
                    enabled={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border bg-white px-4 py-3">
              <span className="text-sm">نیاز به مصاحبه</span>

              <Controller
                control={control}
                name="categoryDraft.requiresInterview"
                render={({ field }) => (
                  <Toggle
                    size="sm"
                    enabled={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>
            
            <div className="rounded-xl border bg-white px-4 py-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">نیاز به ارسال اثر</span>

                <Controller
                  control={control}
                  name="categoryDraft.requiresSubmission"
                  render={({ field }) => (
                    <Toggle
                      size="sm"
                      enabled={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>

              {draft?.requiresSubmission && (
                <div className="space-y-2 pt-2 border-t">
                  <p className="text-xs font-medium text-gray-600">
                    فرمت‌های قابل ارسال
                  </p>

                  <Controller
                    control={control}
                    name="categoryDraft.submissionTypes"
                    render={({ field }) => {
                      const options = ["image", "video", "audio", "pdf"];

                      const toggleType = (type: string) => {
                        const current = field.value || [];

                        if (current.includes(type)) {
                          field.onChange(
                            current.filter((t: string) => t !== type),
                          );
                        } else {
                          field.onChange([...current, type]);
                        }
                      };

                      return (
                        <div className="flex flex-wrap gap-2">
                          {options.map((type) => {
                            const active = field.value?.includes(type);

                            return (
                              <button
                                key={type}
                                type="button"
                                onClick={() => toggleType(type)}
                                className={`px-3 py-1 rounded-lg text-xs border transition ${
                                  active
                                    ? "bg-primary text-white border-primary"
                                    : "bg-white border-gray-300 hover:bg-gray-50"
                                }`}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      );
                    }}
                  />

                  {errors.categoryDraft?.submissionTypes && (
                    <p className="text-xs text-red-500">
                      {errors.categoryDraft.submissionTypes.message as string}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
          {/* description */}
          <div>
            <label className="mb-2 block text-xs font-medium">توضیحات</label>

            <Controller
              control={control}
              name="categoryDraft.description"
              render={({ field }) => (
                <div
                  className={`overflow-hidden rounded-xl border ${
                    errors.categoryDraft?.description
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                >
                  <Editor
                    value={field.value || ""}
                    onChange={(value) => {
                      field.onChange(value);

                      clearErrors("categoryDraft.description");

                      setTimeout(() => {
                        trigger("categoryDraft.description");
                      }, 0);
                    }}
                  />
                </div>
              )}
            />

            {errors.categoryDraft?.description && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.categoryDraft.description.message as string}
              </p>
            )}
          </div>

          {/* actions */}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={resetDraft}
              className="px-4 py-2 text-sm text-gray-500"
            >
              انصراف
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="rounded-xl bg-primary px-5 py-2 text-sm text-white"
            >
              ذخیره
            </button>
          </div>
        </div>
      )}

      {/* cards */}
      {categories.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <div key={category.id} className="rounded-2xl border bg-white p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h4 className="font-semibold">{category.title}</h4>

                  <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                    {category.price != null && (
                      <span>💰 {formatRial(Number(category.price))}</span>
                    )}

                    {category.capacity != null && (
                      <span>
                        👥 ظرفیت {toPersianDigits(Number(category.capacity))}
                      </span>
                    )}

                    {category.requiresResume && <span>📄 رزومه</span>}

                    {category.requiresInterview && <span>🎤 مصاحبه</span>}
                  </div>
                </div>

                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => handleEdit(index)}
                    className="rounded-lg p-2 hover:bg-gray-100"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(index)}
                    className="rounded-lg p-2 hover:bg-red-50"
                  >
                    <Trash2 size={16} className="text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
