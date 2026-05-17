// //FestivalPosterCard
// "use client";

// import React, { useCallback } from "react";
// import { Upload, Image as ImageIcon, Trash2 } from "lucide-react";

// type FestivalPosterCardProps = {
//   posterPreview: string | null;
//   setPosterPreview: React.Dispatch<React.SetStateAction<string | null>>;
//   setPosterFile: React.Dispatch<React.SetStateAction<File | null>>;
//   handlePosterChange: (file: File) => void;
// };

// /*
//   Festival poster upload card
//   Includes:
//   - drag and drop area
//   - file input
//   - preview image
//   - remove poster button
// */

// export default function FestivalPosterCard({
//   posterPreview,
//   setPosterPreview,
//   setPosterFile,
//   handlePosterChange,
// }: FestivalPosterCardProps) {
//   const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     handlePosterChange(file);
//   };

//   const removePoster = () => {
//     setPosterFile(null);
//     setPosterPreview(null);
//   };

//   const handleDrop = useCallback(
//     (e: React.DragEvent) => {
//       e.preventDefault();
//       const file = e.dataTransfer.files[0];
//       if (!file) return;
//       handlePosterChange(file);
//     },
//     [handlePosterChange]
//   );

//   return (
//     <div className="rounded-2xl border bg-white p-5">
//       <h3 className="mb-4 text-sm font-bold">پوستر جشنواره</h3>

//       <div
//         onDragOver={(e) => e.preventDefault()}
//         onDrop={handleDrop}
//         className="flex aspect-video items-center justify-center rounded-xl border-2 border-dashed bg-gray-50"
//       >
//         {posterPreview ? (
//           <img
//             src={posterPreview}
//             className="h-full w-full rounded-xl object-cover"
//           />
//         ) : (
//           <div className="text-center text-gray-400">
//             <ImageIcon className="mx-auto mb-2" />
//             drag & drop
//           </div>
//         )}
//       </div>

//       <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs font-bold text-white">
//         <Upload size={14} />
//         انتخاب پوستر
//         <input type="file" className="hidden" onChange={handleFileInput} />
//       </label>

//       {posterPreview && (
//         <button
//           type="button"
//           onClick={removePoster}
//           className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border py-2 text-xs text-red-600"
//         >
//           <Trash2 size={14} />
//           حذف پوستر
//         </button>
//       )}
//     </div>
//   );
// }
//////newww
// "use client";

// import {
//   ImageIcon,
//   Info,
//   Loader2,
//   PictureInPicture,
//   PilcrowRightIcon,
//   Trash2,
//   Upload,
// } from "lucide-react";

// import { useEffect, useState } from "react";
// import { useFormContext } from "react-hook-form";
// // import { Image as ImageIcon } from "lucide-react";

// const MAX_FILE_SIZE = 10 * 1024 * 1024;

// const ACCEPTED_TYPES = [
//   "image/png",
//   "image/jpeg",
//   "image/jpg",
//   "image/webp",
// ];

// export default function FestivalPoster() {
//   const {
//     setValue,
//     watch,
//     setError,
//     clearErrors,
//     formState: { errors },
//   } = useFormContext();

//   const poster = watch("poster");

//   const error = errors.poster?.message;

//   const [posterPreview, setPosterPreview] =
//     useState<string | null>(null);

//   const [loading, setLoading] = useState(false);

//   const [imageError, setImageError] =
//     useState(false);

//   useEffect(() => {
//     if (!poster) {
//       setPosterPreview(null);
//       return;
//     }

//     setLoading(true);

//     const url = URL.createObjectURL(poster);

//     setPosterPreview(url);

//     const img = new Image();

//     img.src = url;

//     img.onload = () => {
//       setLoading(false);
//       setImageError(false);
//     };

//     img.onerror = () => {
//       setLoading(false);
//       setImageError(true);
//     };

//     return () => {
//       URL.revokeObjectURL(url);
//     };
//   }, [poster]);

//   const validateFile = (file: File) => {
//     if (!ACCEPTED_TYPES.includes(file.type)) {
//       setError("poster", {
//         type: "manual",
//         message:
//           "فرمت تصویر باید png, jpg, jpeg یا webp باشد",
//       });

//       return false;
//     }

//     if (file.size > MAX_FILE_SIZE) {
//       setError("poster", {
//         type: "manual",
//         message:
//           "حجم تصویر نباید بیشتر از ۱۰ مگابایت باشد",
//       });

//       return false;
//     }

//     clearErrors("poster");

//     return true;
//   };

//   const handleFile = (file: File) => {
//     const isValid = validateFile(file);

//     if (!isValid) return;

//     setValue("poster", file, {
//       shouldValidate: true,
//       shouldDirty: true,
//     });
//   };

//   const handleFileInput = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     handleFile(file);
//   };

//   const handleDrop = (
//     e: React.DragEvent<HTMLDivElement>
//   ) => {
//     e.preventDefault();

//     const file = e.dataTransfer.files?.[0];

//     if (!file) return;

//     handleFile(file);
//   };

//   const removePoster = () => {
//   setValue("poster", null, {
//     shouldValidate: true,
//     shouldDirty: true,
//   });

//   clearErrors("poster");

//   setPosterPreview(null);
// };

//   return (
//     <div className="rounded-2xl border bg-white p-5">
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <ImageIcon size={18} className="text-primary" />
//         <h2 className="font-bold"> پوستر جشنواره</h2>
//       </div>
     
//       <div
//         onDragOver={(e) => e.preventDefault()}
//         onDrop={handleDrop}
//         className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border-2 border-dashed bg-gray-50"
//       >
//         {loading ? (
//           <Loader2 className="animate-spin text-gray-400" />
//         ) : posterPreview && !imageError ? (
//           <img
//             src={posterPreview}
//             alt="poster"
//             className="h-full w-full object-cover"
//           />
//         ) : (
//           <div className="text-center text-gray-400">
//             <ImageIcon className="mx-auto mb-2" />

//             <p className="text-xs">
//               تصویر را انتخاب کنید
//             </p>

//             <p className="mt-1 text-[10px]">
//               png, jpg, webp
//             </p>
//           </div>
//         )}
//       </div>

//       <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs font-bold text-white">
//         <Upload size={14} />

//         انتخاب پوستر

//         <input
//           type="file"
//           accept=".png,.jpg,.jpeg,.webp"
//           className="hidden"
//           onChange={handleFileInput}
//         />
//       </label>

//       {posterPreview && (
//         <button
//           type="button"
//           onClick={removePoster}
//           className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border py-2 text-xs text-red-600"
//         >
//           <Trash2 size={14} />

//           حذف پوستر
//         </button>
//       )}

//       {error && (
//         <p className="mt-2 text-xs text-red-500">
//           {String(error)}
//         </p>
//       )}
//     </div>
//   );
// }


"use client";

import { ImageIcon, Trash2, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

export default function FestivalPoster() {
  const {
    setValue,
    watch,
    clearErrors,
    formState: { errors },
  } = useFormContext();

  const poster = watch("poster");
  const error = errors.poster?.message;

  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!poster) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(poster);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [poster]);

  const handleFile = (file?: File) => {
    if (!file) return;

    setValue("poster", file, {
      shouldValidate: true,
      shouldDirty: true,
    });

    clearErrors("poster");
  };

  const removePoster = () => {
    setValue("poster", null, { shouldValidate: true });
    setPreview(null);
    clearErrors("poster");
  };

  return (
    <div className="rounded-2xl border bg-white p-5">
      <div className="mb-6 flex items-center gap-2 border-b pb-4">
        <ImageIcon size={18} className="text-primary" />
        <h2 className="font-bold">پوستر جشنواره</h2>
      </div>

      <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl border-2 border-dashed bg-gray-50">
        {preview ? (
          <img
            src={preview}
            alt="poster preview"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-center text-gray-400">
            <ImageIcon className="mx-auto mb-2" />
            <p className="text-xs">تصویر را انتخاب کنید</p>
            <p className="mt-1 text-[10px]">png, jpg, webp</p>
          </div>
        )}
      </div>

      <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs font-bold text-white">
        <Upload size={14} />
        انتخاب پوستر

        <input
          type="file"
          accept=".png,.jpg,.jpeg,.webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </label>

      {preview && (
        <button
          type="button"
          onClick={removePoster}
          className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border py-2 text-xs text-red-600"
        >
          <Trash2 size={14} />
          حذف پوستر
        </button>
      )}

      {error && (
        <p className="mt-2 text-xs text-red-500">{String(error)}</p>
      )}
    </div>
  );
}

