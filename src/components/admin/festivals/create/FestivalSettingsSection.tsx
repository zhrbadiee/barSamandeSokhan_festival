// /////
// "use client";

// import { Settings } from "lucide-react";
// import { useFormContext } from "react-hook-form";

// import Toggle from "@/components/ui/toggle";

// export default function FestivalSettingsCard() {
//   const {
//     watch,
//     setValue,
//     formState: { errors },
//   } = useFormContext();

//   const status = watch("status");

//   const requiresResume = watch("requiresResume");
//   const requiresInterview = watch("requiresInterview");
//   const requiresSubmission = watch("requiresSubmission");

//   const allowInstallments = watch("allowInstallments");
//   const maxInstallments = watch("maxInstallments");

//   const submissionTypes = watch("submissionTypes") || [];

//   const toggleSubmissionType = (type: string) => {
//     const exists = submissionTypes.includes(type);

//     const updated = exists
//       ? submissionTypes.filter((item: string) => item !== type)
//       : [...submissionTypes, type];

//     setValue("submissionTypes", updated, {
//       shouldDirty: true,
//       shouldValidate: true,
//     });
//   };

//   return (
//     <div className="rounded-2xl border bg-white p-5">
//       {/* header */}
//       <div className="mb-4 flex items-center gap-2 border-b pb-3">
//         <Settings size={18} className="text-primary" />

//         <span className="text-sm font-bold">تنظیمات جشنواره</span>
//       </div>

//       <div className="space-y-4">
//         {/* وضعیت */}
//         <div className="space-y-1">
//           <label className="text-xs text-gray-600">وضعیت جشنواره</label>

//           <select
//             value={status}
//             onChange={(e) =>
//               setValue("status", e.target.value, {
//                 shouldDirty: true,
//                 shouldValidate: true,
//               })
//             }
//             className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:border-primary"
//           >
//             <option value="draft">پیش نویس</option>
//             <option value="open">ثبت نام فعال</option>
//             <option value="running">در حال برگزاری</option>
//             <option value="closed">پایان یافته</option>
//           </select>
//         </div>

//         {/* رزومه */}
//         <div className="flex items-center justify-between rounded-xl border p-3">
//           <span className="text-sm">نیاز به رزومه</span>

//           <Toggle
//             enabled={requiresResume}
//             onChange={(value) =>
//               setValue("requiresResume", value, { shouldDirty: true })
//             }
//           />
//         </div>
//         {errors.requiresResume && (
//     <p className="text-xs text-red-500">
//       {String(errors.requiresResume.message)}
//     </p>
//   )}

//         {/* مصاحبه */}
//         <div className="flex items-center justify-between rounded-xl border p-3">
//           <span className="text-sm">نیاز به مصاحبه</span>

//           <Toggle
//             enabled={requiresInterview}
//             onChange={(value) =>
//               setValue("requiresInterview", value, { shouldDirty: true })
//             }
//           />
//         </div>
//         {errors.requiresInterview && (
//     <p className="text-xs text-red-500">
//       {String(errors.requiresInterview.message)}
//     </p>
//   )}

//         {/* ارسال آثار */}
//         <div className="rounded-xl border p-3">
//           <div className="flex items-center justify-between">
//             <span className="text-sm">نیاز به ارسال آثار</span>

//             <Toggle
//               enabled={requiresSubmission}
//               onChange={(value) =>
//                 setValue("requiresSubmission", value, {
//                   shouldDirty: true,
//                   shouldValidate: true,
//                 })
//               }
//             />
//           </div>

//           {requiresSubmission && (
//             <div className="mt-4 space-y-3">
//               <p className="text-xs text-gray-500">نوع ارسال اثر را انتخاب کنید:</p>

//               <div className="flex flex-col gap-2">
//                 {["image", "video", "pdf", "audio", "zip"].map((type) => (
//                   <label
//                     key={type}
//                     className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm"
//                   >
//                     <span>
//                       {type === "image" && "عکس"}
//                       {type === "video" && "ویدیو"}
//                       {type === "pdf" && "PDF"}
//                       {type === "audio" && "صوت"}
//                       {type === "zip" && "فایل ZIP"}
//                     </span>

//                     <input
//                       type="checkbox"
//                       checked={submissionTypes.includes(type)}
//                       onChange={() => toggleSubmissionType(type)}
//                       className="h-4 w-4 cursor-pointer"
//                     />
//                   </label>
//                 ))}
//               </div>

//               {errors.submissionTypes && (
//                 <p className="text-xs text-red-500">
//                   {String(errors.submissionTypes.message)}
//                 </p>
//               )}
//             </div>
//           )}

//           {errors.requiresSubmission && (
//   <p className="text-xs text-red-500 mt-2">
//     {String(errors.requiresSubmission.message)}
//   </p>
// )}
//         </div>

//         {/* پرداخت اقساطی */}
//         <div className="rounded-xl border bg-gray-50 p-4">
//           <div className="flex items-center justify-between">
//             <span className="text-sm font-medium">پرداخت اقساطی</span>

//             <Toggle
//               enabled={allowInstallments}
//               onChange={(value) => {
//                 setValue("allowInstallments", value, {
//                   shouldDirty: true,
//                   shouldValidate: true,
//                 });

//                 if (!value) {
//                   setValue("maxInstallments", undefined, {
//                     shouldDirty: true,
//                     shouldValidate: true,
//                   });
//                 }
//               }}
//             />
//           </div>

//           {allowInstallments && (
//             <div className="mt-4 space-y-2">
//               <input
//                 type="number"
//                 min={1}
//                 step={1}
//                 placeholder="حداکثر تعداد اقساط"
//                 value={maxInstallments ?? ""}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   setValue("maxInstallments", value, {
//                     shouldDirty: true,
//                     shouldValidate: true,
//                   });
//                 }}
//                 className={`w-full rounded-xl border px-3 py-2 text-sm outline-none transition ${
//                   errors.maxInstallments ? "border-red-500" : "focus:border-primary"
//                 }`}
//               />

//               {errors.maxInstallments && (
//                 <p className="text-xs text-red-500">
//                   {String(errors.maxInstallments.message)}
//                 </p>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect } from "react";
import { Settings } from "lucide-react";
import { useFormContext } from "react-hook-form";

import Toggle from "@/components/ui/toggle";

export default function FestivalSettingsCard() {
  const {
    watch,
    setValue,
    clearErrors,
    formState: { errors },
  } = useFormContext();

  const status = watch("status");

  const requiresResume = watch("requiresResume");
  const requiresInterview = watch("requiresInterview");
  const requiresSubmission = watch("requiresSubmission");

  const allowInstallments = watch("allowInstallments");
  const maxInstallments = watch("maxInstallments");

  const categories = watch("categories") || [];
  const submissionTypes = watch("submissionTypes") || [];

  /* -------------------- category guards -------------------- */

  const categoryRequiresResume = categories.some(
    (c: any) => c.requiresResume
  );

  const categoryRequiresInterview = categories.some(
    (c: any) => c.requiresInterview
  );

  const categoryRequiresSubmission = categories.some(
    (c: any) => c.requiresSubmission
  );

  /* ---------------- auto sync when categories change ---------------- */

  useEffect(() => {
    if (categoryRequiresResume && requiresResume) {
      setValue("requiresResume", false, { shouldValidate: true });
    }
    if (!categoryRequiresResume) {
      clearErrors("requiresResume");
    }
  }, [categoryRequiresResume]);

  useEffect(() => {
    if (categoryRequiresInterview && requiresInterview) {
      setValue("requiresInterview", false, { shouldValidate: true });
    }
    if (!categoryRequiresInterview) {
      clearErrors("requiresInterview");
    }
  }, [categoryRequiresInterview]);

  useEffect(() => {
    if (categoryRequiresSubmission && requiresSubmission) {
      setValue("requiresSubmission", false, { shouldValidate: true });
    }
    if (!categoryRequiresSubmission) {
      clearErrors("requiresSubmission");
    }
  }, [categoryRequiresSubmission]);

  /* ---------------- submission types toggle ---------------- */

  const toggleSubmissionType = (type: string) => {
    const exists = submissionTypes.includes(type);

    const updated = exists
      ? submissionTypes.filter((item: string) => item !== type)
      : [...submissionTypes, type];

    setValue("submissionTypes", updated, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <div className="rounded-2xl border bg-white p-5">
      {/* header */}
      <div className="mb-4 flex items-center gap-2 border-b pb-3">
        <Settings size={18} className="text-primary" />
        <span className="text-sm font-bold">تنظیمات جشنواره</span>
      </div>

      <div className="space-y-4">
        {/* وضعیت */}
        <div className="space-y-1">
          <label className="text-xs text-gray-600">وضعیت جشنواره</label>

          <select
            value={status}
            onChange={(e) =>
              setValue("status", e.target.value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
            className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="draft">پیش نویس</option>
            <option value="open">ثبت نام فعال</option>
            <option value="running">در حال برگزاری</option>
            <option value="closed">پایان یافته</option>
          </select>
        </div>

        {/* رزومه */}
        <div className="flex items-center justify-between rounded-xl border p-3">
          <span className="text-sm">نیاز به رزومه</span>

          <Toggle
            enabled={requiresResume}
            disabled={categoryRequiresResume}
            onChange={(value) =>
              setValue("requiresResume", value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
        </div>
        {errors.requiresResume && (
          <p className="text-xs text-red-500">
            {String(errors.requiresResume.message)}
          </p>
        )}

        {/* مصاحبه */}
        <div className="flex items-center justify-between rounded-xl border p-3">
          <span className="text-sm">نیاز به مصاحبه</span>

          <Toggle
            enabled={requiresInterview}
            disabled={categoryRequiresInterview}
            onChange={(value) =>
              setValue("requiresInterview", value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
        </div>
        {errors.requiresInterview && (
          <p className="text-xs text-red-500">
            {String(errors.requiresInterview.message)}
          </p>
        )}

        {/* ارسال آثار
        <div className="rounded-xl border p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">نیاز به ارسال آثار</span>

            <Toggle
              enabled={requiresSubmission}
              disabled={categoryRequiresSubmission}
              onChange={(value) =>
                setValue("requiresSubmission", value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            />
          </div>

          {requiresSubmission && (
            <div className="mt-4 space-y-3">
              <p className="text-xs text-gray-500">
                نوع ارسال اثر را انتخاب کنید:
              </p>

              <div className="flex flex-col gap-2">
                {["image", "video", "pdf", "audio", "zip"].map((type) => (
                  <label
                    key={type}
                    className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm"
                  >
                    <span>
                      {type === "image" && "عکس"}
                      {type === "video" && "ویدیو"}
                      {type === "pdf" && "PDF"}
                      {type === "audio" && "صوت"}
                      {type === "zip" && "فایل ZIP"}
                    </span>

                    <input
                      type="checkbox"
                      checked={submissionTypes.includes(type)}
                      onChange={() => toggleSubmissionType(type)}
                      className="h-4 w-4 cursor-pointer"
                    />
                  </label>
                ))}
              </div>

              {errors.submissionTypes && (
                <p className="text-xs text-red-500">
                  {String(errors.submissionTypes.message)}
                </p>
              )}
            </div>
          )}

          {errors.requiresSubmission && (
            <p className="text-xs text-red-500 mt-2">
              {String(errors.requiresSubmission.message)}
            </p>
          )}
        </div> */}
        {/* ارسال آثار */}
<div className="rounded-xl border p-3">
  <div className="flex items-center justify-between">
    <span className="text-sm">نیاز به ارسال آثار</span>

    <Toggle
      enabled={requiresSubmission}
      disabled={categoryRequiresSubmission}
      onChange={(value) =>
        setValue("requiresSubmission", value, {
          shouldDirty: true,
          shouldValidate: true,
        })
      }
    />
  </div>

  {requiresSubmission && (
    <div className="mt-4 space-y-3">
      <p className="text-xs text-gray-500">
        نوع ارسال اثر را انتخاب کنید:
      </p>

      <div className="flex flex-wrap gap-2">
        {["image", "video", "pdf", "audio", "zip"].map((type) => {
          const active = submissionTypes.includes(type)

          const label =
            type === "image"
              ? "عکس"
              : type === "video"
              ? "ویدیو"
              : type === "pdf"
              ? "PDF"
              : type === "audio"
              ? "صوت"
              : "فایل ZIP"

          return (
            <button
              key={type}
              type="button"
              onClick={() => toggleSubmissionType(type)}
              className={`px-3 py-1 rounded-lg text-xs border transition ${
                active
                  ? "bg-primary text-white border-primary"
                  : "bg-white border-gray-300 hover:bg-gray-50"
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {errors.submissionTypes && (
        <p className="text-xs text-red-500">
          {String(errors.submissionTypes.message)}
        </p>
      )}
    </div>
  )}

  {errors.requiresSubmission && (
    <p className="text-xs text-red-500 mt-2">
      {String(errors.requiresSubmission.message)}
    </p>
  )}
</div>


        {/* پرداخت اقساطی */}
        <div className="rounded-xl border bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">پرداخت اقساطی</span>

            <Toggle
              enabled={allowInstallments}
              onChange={(value) => {
                setValue("allowInstallments", value, {
                  shouldDirty: true,
                  shouldValidate: true,
                });

                if (!value) {
                  setValue("maxInstallments", undefined, {
                    shouldDirty: true,
                    shouldValidate: true,
                  });
                }
              }}
            />
          </div>

          {allowInstallments && (
            <div className="mt-4 space-y-2">
              <input
                type="number"
                min={1}
                step={1}
                placeholder="حداکثر تعداد اقساط"
                value={maxInstallments ?? ""}
                onChange={(e) => {
                  setValue("maxInstallments", e.target.value, {
                    shouldDirty: true,
                    shouldValidate: true,
                  });
                }}
                className={`w-full rounded-xl border px-3 py-2 text-sm outline-none transition ${
                  errors.maxInstallments
                    ? "border-red-500"
                    : "focus:border-primary"
                }`}
              />

              {errors.maxInstallments && (
                <p className="text-xs text-red-500">
                  {String(errors.maxInstallments.message)}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



