// //FestivalRulesSection
// "use client";

// import React from "react";
// import dynamic from "next/dynamic";
// import { FileText, Upload } from "lucide-react";
// import Toggle from "@/components/ui/toggle";

// import { Editor } from "@/components/ui/editor/Editor";

// type FestivalRulesSectionProps = {
//   requiresTerms: boolean;
//   setRequiresTerms: React.Dispatch<React.SetStateAction<boolean>>;
//   termsText: string;
//   setTermsText: React.Dispatch<React.SetStateAction<string>>;
//   rulesFile: File | null;
//   setRulesFile: React.Dispatch<React.SetStateAction<File | null>>;
//   description: string;
//     setDescription: React.Dispatch<React.SetStateAction<string>>;
// };


// /*
//   Festival rules section
//   Includes:
//   - require terms toggle
//   - terms editor
//   - optional PDF file upload
// */

// export default function FestivalRulesSection({
//   requiresTerms,
//   setRequiresTerms,
//   termsText,
//   setTermsText,
//   rulesFile,
//   setRulesFile,
//   description,
//   setDescription
// }: FestivalRulesSectionProps) {
//   return (
//     <div className="rounded-2xl border bg-white p-6">
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <FileText size={18} className="text-primary" />
//         <h2 className="font-bold">قوانین جشنواره</h2>
//       </div>

//       <div className="space-y-6">
//         <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-4">
//           <span className="text-sm">پذیرش قوانین برای ثبت نام الزامی است</span>
//           <Toggle enabled={requiresTerms} onChange={setRequiresTerms} />
//         </div>

//         <div className="mt-2">
//           <Editor value={description} onChange={setDescription} />
//         </div>

//         <div>
//           <label className="text-sm">فایل قوانین (PDF)</label>

//           <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed py-4 text-xs text-gray-500">
//             <Upload size={16} />
//             {rulesFile ? rulesFile.name : "آپلود فایل"}

//             <input
//               type="file"
//               accept=".pdf"
//               className="hidden"
//               onChange={(e) => setRulesFile(e.target.files?.[0] || null)}
//             />
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// }


// //////////////


// "use client";

// import React from "react";
// import { FileText, Upload } from "lucide-react";
// import Toggle from "@/components/ui/toggle";
// import { Editor } from "@/components/ui/editor/Editor";

// type FestivalRulesSectionProps = {
//   requiresTerms: boolean;
//   setRequiresTerms: React.Dispatch<React.SetStateAction<boolean>>;
//   termsText: string;
//   setTermsText: React.Dispatch<React.SetStateAction<string>>;
//   rulesFile: File | null;
//   setRulesFile: React.Dispatch<React.SetStateAction<File | null>>;
//   errors?: {
//     termsText?: string;
//     rulesFile?: string;
//   };
// };

// export default function FestivalRulesSection({
//   requiresTerms,
//   setRequiresTerms,
//   termsText,
//   setTermsText,
//   rulesFile,
//   setRulesFile,
//   errors,
// }: FestivalRulesSectionProps) {
//   return (
//     <div className="rounded-2xl border bg-white p-6">
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <FileText size={18} className="text-primary" />
//         <h2 className="font-bold">قوانین جشنواره</h2>
//       </div>

//       <div className="space-y-6">
//         <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-4">
//           <span className="text-sm">پذیرش قوانین برای ثبت نام الزامی است</span>
//           <Toggle enabled={requiresTerms} onChange={setRequiresTerms} />
//         </div>

//         <div className="mt-2">
//           <Editor value={termsText} onChange={setTermsText} />
//           {errors?.termsText && (
//             <p className="mt-2 text-sm text-red-500">{errors.termsText}</p>
//           )}
//         </div>

//         <div>
//           <label className="text-sm">فایل قوانین (PDF)</label>

//           <label
//             className={`mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed py-4 text-xs text-gray-500 ${
//               errors?.rulesFile ? "border-red-500" : ""
//             }`}
//           >
//             <Upload size={16} />
//             {rulesFile ? rulesFile.name : "آپلود فایل"}

//             <input
//               type="file"
//               accept=".pdf"
//               className="hidden"
//               onChange={(e) => setRulesFile(e.target.files?.[0] || null)}
//             />
//           </label>

//           {errors?.rulesFile && (
//             <p className="mt-2 text-sm text-red-500">{errors.rulesFile}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



//////////////new
// import { FileText, Upload } from "lucide-react";
// import Toggle from "@/components/ui/toggle";
// import {Editor} from "@/components/ui/editor/Editor"; // فرض می‌گیریم یک ادیتور ری‌اکت داری

// type Props = {
//   termsText: string;
//   setTermsText: (text: string) => void;
//   requiresTerms: boolean;
//   setRequiresTerms: (val: boolean) => void;
//   rulesFile: File | null;
//   setRulesFile: (file: File | null) => void;
//   errors?: {
//     termsText?: string;
//     rulesFile?: string;
//   };
// };

// export default function FestivalRulesSection({
//   termsText,
//   setTermsText,
//   requiresTerms,
//   setRequiresTerms,
//   rulesFile,
//   setRulesFile,
//   errors,
// }: Props) {
//   return (
//     <div className="rounded-2xl border bg-white p-6">
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <FileText size={18} className="text-primary" />
//         <h2 className="font-bold">قوانین جشنواره</h2>
//       </div>

//       <div className="space-y-6">
//         {/* پذیرش قوانین */}
//         <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-4">
//           <span className="text-sm">پذیرش قوانین برای ثبت نام الزامی است</span>
//           <Toggle enabled={requiresTerms} onChange={setRequiresTerms} />
//         </div>

//         {/* متن قوانین */}
//         <div className="mt-2">
//           <Editor value={termsText} onChange={setTermsText} />
//           {errors?.termsText && (
//             <p className="mt-2 text-sm text-red-500">{errors.termsText}</p>
//           )}
//         </div>

//         {/* فایل قوانین */}
//         <div>
//           <label className="text-sm">فایل قوانین (PDF)</label>

//           <label
//             className={`mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed py-4 text-xs text-gray-500 ${
//               errors?.rulesFile ? "border-red-500" : ""
//             }`}
//           >
//             <Upload size={16} />
//             {rulesFile ? rulesFile.name : "آپلود فایل"}

//             <input
//               type="file"
//               accept=".pdf"
//               className="hidden"
//               onChange={(e) => setRulesFile(e.target.files?.[0] || null)}
//             />
//           </label>

//           {errors?.rulesFile && (
//             <p className="mt-2 text-sm text-red-500">{errors.rulesFile}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }




import { FileText, Upload, Trash2 } from "lucide-react";
import Toggle from "@/components/ui/toggle";
import { Editor } from "@/components/ui/editor/Editor";

import { useFormContext } from "react-hook-form";
import { useState, useEffect } from "react";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export default function FestivalRulesSection() {
  const {
    watch,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext();

  const requiresTerms = watch("requiresAcceptanceOfTerms");
  const termsText = watch("termsText");
  const termsUrl = watch("termsUrl");

  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (termsUrl) {
      setPreview(termsUrl);
    }
  }, [termsUrl]);

  const uploadPdf = async (file: File) => {
    // const formData = new FormData();
    // formData.append("file", file);

    // const res = await fetch("/api/upload/pdf", {
    //   method: "POST",
    //   body: formData,
    // });

    // if (!res.ok) throw new Error();

    // const data = await res.json();

    // return data.url;
    // موقت برای فرانت
  return URL.createObjectURL(file);
  };

  const handleFile = async (file: File) => {
    if (file.type !== "application/pdf") {
      setError("termsUrl", {
        type: "manual",
        message: "فقط فایل PDF مجاز است",
      });
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("termsUrl", {
        type: "manual",
        message: "حجم فایل نباید بیشتر از ۱۰ مگابایت باشد",
      });
      return;
    }

    clearErrors("termsUrl");

    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    setUploading(true);

    // try {
    //   const uploadedUrl = await uploadPdf(file);

    //   setValue("termsUrl", uploadedUrl, {
    //     shouldValidate: true,
    //     shouldDirty: true,
    //   });
    // } catch {
    //   setError("termsUrl", {
    //     type: "manual",
    //     message: "آپلود فایل ناموفق بود",
    //   });

    //   setPreview(null);
    // } finally {
    //   setUploading(false);
    // }

    // فعلاً همین را در فرم ذخیره می‌کنیم
  setValue("termsUrl", localPreview, {
    shouldValidate: true,
    shouldDirty: true,
  });
  };

  const handleFileInput = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    handleFile(file);
  };

  const removeFile = () => {
    setPreview(null);

    setValue("termsUrl", undefined, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <div className="rounded-2xl border bg-white p-6">
      <div className="mb-6 flex items-center gap-2 border-b pb-4">
        <FileText size={18} className="text-primary" />
        <h2 className="font-bold">قوانین جشنواره</h2>
      </div>

      <div className="space-y-6">
        {/* toggle */}
        <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-4">
          <span className="text-sm">
            پذیرش قوانین برای ثبت نام الزامی است
          </span>

          <Toggle
            enabled={requiresTerms}
            onChange={(value) =>
              setValue("requiresAcceptanceOfTerms", value, {
                shouldDirty: true,
              })
            }
          />
        </div>

        {/* editor */}
        <div>
          <Editor
            value={termsText}
            onChange={(value) =>
              setValue("termsText", value, {
                shouldValidate: true,
                shouldDirty: true,
              })
            }
          />

          {errors.termsText && (
            <p className="mt-2 text-sm text-red-500">
              {String(errors.termsText.message)}
            </p>
          )}
        </div>

        {/* upload */}
        <div>
          <label className="text-sm">فایل قوانین (PDF)</label>

          {!preview && (
            <label
              className={`mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed py-6 text-sm text-gray-500 ${
                errors.termsUrl ? "border-red-500" : ""
              }`}
            >
              <Upload size={18} />

              {uploading
                ? "در حال آپلود..."
                : "انتخاب فایل PDF"}

              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={handleFileInput}
              />
            </label>
          )}

          {/* preview */}
          {preview && (
            <div className="mt-4 rounded-xl border overflow-hidden">
              <div className="flex items-center justify-between bg-gray-50 px-3 py-2 border-b">
                <span className="text-xs">
                  پیش‌نمایش فایل قوانین
                </span>

                <button
                  type="button"
                  onClick={removeFile}
                  className="flex items-center gap-1 text-red-500 text-xs"
                >
                  <Trash2 size={14} />
                  حذف فایل
                </button>
              </div>

              <iframe
                src={preview}
                className="w-full h-64"
              />
            </div>
          )}

          {errors.termsUrl && (
            <p className="mt-2 text-sm text-red-500">
              {String(errors.termsUrl.message)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}





