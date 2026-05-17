// 

// "use client";

// import { useEffect, useState } from "react";
// import { AlertTriangle } from "lucide-react";

// interface ConfirmModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onConfirm: () => void;
//   title: string;
//   description: string;
//   confirmText?: string;
//   cancelText?: string;
//   variant?: "danger" | "warning" | "info";
// }

// export default function ConfirmModal({
//   isOpen,
//   onClose,
//   onConfirm,
//   title,
//   description,
//   confirmText = "بله، حذف شود",
//   cancelText = "انصراف",
//   variant = "danger",
// }: ConfirmModalProps) {
//   const [isRendered, setIsRendered] = useState(false);

//   useEffect(() => {
//     if (isOpen) setIsRendered(true);
//   }, [isOpen]);

//   if (!isRendered) return null;

//   return (
//     <div
//       // در تیلویند 4 برای مقادیر عددی خاص حتما از [ ] استفاده کنید
//       className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${
//         isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//       }`}
//       onTransitionEnd={() => {
//         if (!isOpen) setIsRendered(false);
//       }}
//     >
//       {/* Overlay */}
//       <div
//         className="absolute inset-0 bg-black/60 backdrop-blur-sm"
//         onClick={onClose}
//       />

//       {/* Modal Card */}
//       <div
//         className={`relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-8 text-center shadow-2xl transition-all duration-300 transform border border-gray-200 ${
//           isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
//         }`}
//       >
//         {/* Icon - اصلاح شده برای تیلویند 4 */}
//         <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-orange-100 bg-orange-50 text-orange-600">
//           <AlertTriangle
//             className="h-10 w-10 animate-bounce" // animate-bounce-short اگر در CSS تعریف نشده باشد کار نمیکند
//             strokeWidth={2.5}
//           />
//         </div>

//         {/* Content */}
//         <h3 className="mb-2 text-xl font-bold text-gray-900">{title}</h3>
//         <p className="mb-8 text-gray-500 leading-relaxed font-medium">{description}</p>

//         {/* Action Buttons */}
//         <div className="flex flex-row-reverse gap-3">
//           <button
//             onClick={() => {
//               onConfirm();
//               onClose();
//             }}
//             // در v4 سایه‌های رنگی را به این شکل بنویسید تا حتما اعمال شوند
//             className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold text-white transition-all active:scale-95 shadow-[0_10px_15px_-3px_rgba(239,68,68,0.3)] ${
//               variant === "danger"
//                 ? "bg-red-600 hover:bg-red-700"
//                 : "bg-blue-600 hover:bg-blue-700 shadow-[0_10px_15px_-3px_rgba(37,99,235,0.3)]"
//             }`}
//           >
//             {confirmText}
//           </button>
          
//           <button
//             onClick={onClose}
//             className="flex-1 rounded-xl bg-gray-100 px-4 py-3 text-sm font-bold text-gray-600 transition-all hover:bg-gray-200 active:scale-95"
//           >
//             {cancelText}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "warning" | "info";
}

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "بله، حذف شود",
  cancelText = "انصراف",
  variant = "danger",
}: ConfirmModalProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (isOpen) setIsMounted(true);
  }, [isOpen]);

  const handleTransitionEnd = () => {
    if (!isOpen) setIsMounted(false);
  };

  if (!isMounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[1000] flex items-center justify-center p-4 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onTransitionEnd={handleTransitionEnd}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-md rounded-3xl bg-white p-8 pb-10 shadow-2xl transition-all duration-300 ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-orange-600">
          <AlertTriangle size={36} strokeWidth={2.5} />
        </div>

        {/* Title */}
        <h3 className="text-center text-lg font-bold text-gray-900 mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-center text-sm text-gray-500 mb-8 leading-relaxed">
          {description}
        </p>

        {/* Buttons */}
        <div className="flex gap-3 w-full">
          <button
            onClick={onConfirm}
            className={`flex-1  text-white bg-red-600 rounded-xl py-3 text-sm font-bold text-white transition active:scale-95
            ${
              variant === "danger"
                ? "bg-red-600 hover:bg-red-700 shadow-lg shadow-red-200"
                : variant === "warning"
                ? "bg-yellow-500 hover:bg-yellow-600 shadow-lg shadow-yellow-200"
                : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
            }`}
          >
            {confirmText}
          </button>

          {/* <button
  onClick={onConfirm}
  className="flex-1 rounded-xl py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700"
>
  {confirmText}
</button> */}

          <button
            onClick={onClose}
            className="flex-1 rounded-xl py-3 text-sm font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition active:scale-95"
          >
            {cancelText}
          </button>
        </div>
      </div>
    </div>
  );
}




