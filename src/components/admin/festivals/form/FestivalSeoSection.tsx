// import { Info } from "lucide-react";
// import { useFormContext } from "react-hook-form";
// import {
//   MAX_SEO_TITLE_LENGTH,
//   MAX_SEO_DESCRIPTION_LENGTH,
// } from "@/lib/constants/festival";

// export default function FestivalSeoSection() {
//   const {
//     register,
//     trigger,
//     formState: { errors },
//   } = useFormContext();

//   return (
//     <div className="rounded-2xl border bg-white p-6">
//       {/* header */}
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <Info size={18} className="text-primary" />
//         <h2 className="font-bold">سئو جشنواره</h2>
//       </div>

//       {/* body */}
//       <div className="space-y-5">
//         {/* slug */}
//         <div>
//           <label className="text-sm">اسلاگ</label>
//           <input
//             {...register("slug")}
//             placeholder="مثلاً festival-1403"
//             className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
//               errors.slug ? "border-red-500" : "border-gray-300"
//             }`}
//             onBlur={() => trigger("slug")}
//           />
//           {errors.slug && (
//             <p className="mt-1 text-xs font-semibold text-red-600">
//               {errors.slug.message as string}
//             </p>
//           )}
//         </div>

//         {/* seoTitle */}
//         <div>
//            <div className="flex justify-between items-center">
//             <label className="text-sm">عنوان سئو (SEO Title)</label>
//             <span className={`text-[10px] ${seoTitleValue.length > MAX_SEO_TITLE_LENGTH ? "text-red-600 font-bold" : "text-gray-400"}`}>
//               {seoTitleValue.length} / {MAX_SEO_TITLE_LENGTH}
//             </span>
//           </div>
//           <input
//             {...register("seoTitle")}
//             maxLength={MAX_SEO_TITLE_LENGTH}
//             placeholder="عنوان متا برای موتورهای جستجو"
//             className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
//               errors.seoTitle ? "border-red-500" : "border-gray-300"
//             }`}
//             onBlur={() => trigger("seoTitle")}
//           />
//           <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
//             <span>حداکثر {MAX_SEO_TITLE_LENGTH} کاراکتر</span>
//             {/* شمارنده زنده تعداد کاراکترها */}
//             <span>
//               {(
//                 (document.querySelector(
//                   '[name="seoTitle"]'
//                 ) as HTMLInputElement)?.value?.length || 0
//               ).toString()}
//               /{MAX_SEO_TITLE_LENGTH}
//             </span>
//           </div>
//           {errors.seoTitle && (
//             <p className="mt-1 text-xs font-semibold text-red-600">
//               {errors.seoTitle.message as string}
//             </p>
//           )}
//         </div>

//         {/* seoDescription */}
//         <div>
//           <label className="text-sm">SEO Description</label>
//           <textarea
//             {...register("seoDescription")}
//             rows={3}
//             maxLength={MAX_SEO_DESCRIPTION_LENGTH}
//             placeholder="توضیح کوتاهی برای نمایش در نتایج گوگل"
//             className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
//               errors.seoDescription ? "border-red-500" : "border-gray-300"
//             }`}
//             onBlur={() => trigger("seoDescription")}
//           />
//           <div className="mt-1 text-xs text-gray-500">
//             حداکثر {MAX_SEO_DESCRIPTION_LENGTH} کاراکتر
//           </div>
//           {errors.seoDescription && (
//             <p className="mt-1 text-xs font-semibold text-red-600">
//               {errors.seoDescription.message as string}
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



//////
"use client";

import { Info } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { FestivalInput } from "@/schemas/festival/festival.schema";

import { normalizeText } from "@/lib/persian/normalize";

import {MAX_SEO_DESCRIPTION_LENGTH,MAX_SEO_TITLE_LENGTH} from "@/lib/constants/seo"

export default function FestivalSeoSection() {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext<FestivalInput>();

  const handleSeoTitleChange = (value: string) => {
    const normalized = normalizeText(value);

    setValue("seoTitle", normalized, {
      shouldValidate: true,
    });
  };

  return (
    <div className="rounded-2xl border bg-white p-6">
      <div className="mb-6 flex items-center gap-2 border-b pb-4">
        <Info size={18} className="text-primary" />
        <h2 className="font-bold">سئو جشنواره</h2>
      </div>

      <div className="space-y-5">
        {/* slug */}
        <div>
          <label className="text-sm">اسلاگ (Slug)</label>

          <input
            {...register("slug")}
            placeholder="festival-name"
            className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
              errors.slug ? "border-red-500" : "border-gray-300"
            }`}
          />

          {errors.slug && (
            <p className="mt-1 text-xs font-semibold text-red-600">
              {errors.slug.message}
            </p>
          )}
        </div>

        {/* seo title */}
        <div>
          <label className="text-sm">عنوان سئو</label>

          <input
            {...register("seoTitle")}
            onChange={(e) => handleSeoTitleChange(e.target.value)}
            placeholder="عنوانی که در نتایج گوگل نمایش داده می‌شود"
            className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
              errors.seoTitle ? "border-red-500" : "border-gray-300"
            }`}
          />

          {errors.seoTitle && (
            <p className="mt-1 text-xs font-semibold text-red-600">
              {errors.seoTitle.message}
            </p>
          )}
        </div>

        {/* seo description */}
        <div>
          <label className="text-sm">توضیحات سئو</label>

          <textarea
            {...register("seoDescription")}
            maxLength={MAX_SEO_DESCRIPTION_LENGTH}
            rows={3}
            placeholder="توضیحی که در نتایج جستجو زیر عنوان نمایش داده می‌شود"
            className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
              errors.seoDescription ? "border-red-500" : "border-gray-300"
            }`}
          />

          {errors.seoDescription && (
            <p className="mt-1 text-xs font-semibold text-red-600">
              {errors.seoDescription.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

