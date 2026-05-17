////////

// "use client"
// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { ChevronLeft, Plus, Edit3, Trash2, Power, CalendarDays, LayoutDashboard, ArrowLeft } from "lucide-react";
// import { getFestivals, deleteFestival, toggleFestivalStatus, FestivalListItem } from "./actions";
// import { toast } from "sonner";
// import DOMPurify from "dompurify";

// function FestivalCard({
//   festival,
//   onDelete,
//   onToggle,
// }: {
//   festival: FestivalListItem;
//   onDelete: (id: number, title: string) => Promise<void>;
//   onToggle: (id: number, currentStatus: "active" | "inactive") => Promise<void>;
// }) {

//   const cleanDescription = DOMPurify.sanitize(festival.description || "", {
//     ALLOWED_ATTR: ["style", "class"],
//   });

//   return (
//     <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
//       <div className="relative h-48 w-full overflow-hidden">

//         {/* اگر بعداً تصویر فعال کردی */}
//         {/*
//         <img
//           src={festival.image || "/placeholder-image.jpg"}
//           alt={festival.title}
//           className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
//           onError={(e) => { e.currentTarget.src = "/placeholder-image.jpg"; }}
//         />
//         */}

//         <div className="absolute right-3 top-3">
//           <span
//             className={`rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
//               festival.status === "active"
//                 ? "border border-green-200 bg-green-100/80 text-green-700"
//                 : "border border-red-200 bg-red-100/80 text-red-700"
//             }`}
//           >
//             {festival.status === "active" ? "فعال" : "غیرفعال"}
//           </span>
//         </div>
//       </div>

//       <div className="p-5">
//         <h2 className="line-clamp-2 min-h-[56px] text-base font-bold leading-7 text-gray-800 transition group-hover:text-[#5F4AFE]">
//           {festival.title}
//         </h2>

//         <div
//           className="mb-4 line-clamp-2 min-h-[48px] text-sm leading-6 text-gray-500"
//           dangerouslySetInnerHTML={{ __html: cleanDescription }}
//         />

//         <div className="space-y-3 rounded-xl bg-gray-50 p-3">
//           <div className="flex items-start gap-2 text-xs text-gray-600">
//             <CalendarDays size={15} className="mt-0.5 text-[#5F4AFE]" />
//             <div className="leading-6">
//               <span className="font-medium text-gray-700"> برگزاری : </span>
//               <span>
//                 {festival.festivalStartDate ?? "نامشخص"} تا{" "}
//                 {festival.festivalEndDate ?? "نامشخص"}
//               </span>
//             </div>
//           </div>

//           <div className="flex items-start gap-2 text-xs text-gray-600">
//             <CalendarDays size={15} className="mt-0.5 text-pink-500" />
//             <div className="leading-6">
//               <span className="font-medium text-gray-700">ثبت‌نام: </span>
//               <span>
//                 {festival.registrationStart ?? "نامشخص"} تا{" "}
//                 {festival.registrationEnd ?? "نامشخص"}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="mt-5 grid grid-cols-3 gap-2 border-t border-gray-100 pt-4">
//           <Link
//             href={`/admin/festivals/edit/${festival.id}`}
//             title="ویرایش"
//             className="flex items-center justify-center rounded-xl bg-blue-50 py-2.5 text-blue-600 transition hover:bg-blue-600 hover:text-white"
//           >
//             <Edit3 size={18} />
//           </Link>

//           <button
//             title={festival.status === "active" ? "غیرفعال کردن" : "فعال کردن"}
//             onClick={() => onToggle(festival.id, festival.status)}
//             className={`flex items-center justify-center rounded-xl py-2.5 transition ${
//               festival.status === "active"
//                 ? "bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white"
//                 : "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white"
//             }`}
//           >
//             <Power size={18} />
//           </button>

//           <button
//             title="حذف"
//             onClick={() => onDelete(festival.id, festival.title)}
//             className="flex items-center justify-center rounded-xl bg-red-50 py-2.5 text-red-600 transition hover:bg-red-600 hover:text-white"
//           >
//             <Trash2 size={18} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function FestivalsPage() {
//   const [festivals, setFestivals] = useState<FestivalListItem[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     async function loadFestivals() {
//       setLoading(true);
//       setError(null);

//       try {
//         const data = await getFestivals();

//         console.log("Festivals data:", data);

//         if (Array.isArray(data)) {
//           setFestivals(data);
//         } else {
//           setFestivals([]);
//         }

//       } catch (err) {
//         console.error("Failed to load festivals:", err);
//         setError("امکان بارگذاری لیست جشنواره‌ها وجود ندارد.");
//         toast.error("خطا در بارگذاری جشنواره‌ها");
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadFestivals();
//   }, []);

//   const handleDelete = async (id: number, title: string) => {
//     if (confirm(`آیا مطمئنید می‌خواهید جشنواره "${title}" را حذف کنید؟`)) {
//       try {
//         await deleteFestival(id);

//         setFestivals((prev) => prev.filter((f) => f.id !== id));

//         toast.success("جشنواره حذف شد.");
//       } catch {
//         toast.error("خطا در حذف جشنواره.");
//       }
//     }
//   };

//   const handleToggleStatus = async (
//     id: number,
//     currentStatus: "active" | "inactive"
//   ) => {
//     try {
//       await toggleFestivalStatus(id, currentStatus);

//       setFestivals((prev) =>
//         prev.map((f) =>
//           f.id === id
//             ? {
//                 ...f,
//                 status: currentStatus === "active" ? "inactive" : "active",
//               }
//             : f
//         )
//       );

//       toast.success("وضعیت جشنواره تغییر کرد.");
//     } catch {
//       toast.error("خطا در تغییر وضعیت.");
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <nav className="bg-white rounded-lg p-6 flex items-center gap-2 text-sm text-gray-500">
//         <Link href="/admin" className="hover:text-[#5F4AFE] flex items-center gap-1 transition">
//           <LayoutDashboard size={20} />
//           داشبورد
//         </Link>

//         <ChevronLeft size={20} />

//         <span className="text-gray-900 font-medium">جشنواره‌ها</span>
//       </nav>

//       <div className="bg-white rounded-lg border border-gray-100 shadow p-6 lg:p-8 min-h-[80vh]">
//         <div className="mb-8 flex flex-col gap-4 lg:flex-row md:items-center md:justify-between">

//           <div className="flex items-center gap-3">
//             <Link
//               href="/admin/festivals/create"
//               className="inline-flex items-center gap-2 rounded-xl bg-[#5F4AFE] px-5 py-2.5 text-sm font-medium text-white shadow-lg transition hover:bg-[#4f3be6]"
//             >
//               <Plus size={18} />
//               ایجاد جشنواره جدید
//             </Link>
//           </div>

//           <Link
//             href="/admin"
//             className="inline-flex items-center gap-2 self-start rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-600 transition hover:bg-gray-50"
//           >
//             <ArrowLeft size={16} />
//             بازگشت به داشبورد
//           </Link>
//         </div>

//         <h1 className="mb-4 text-2xl font-bold text-gray-800">
//           لیست جشنواره‌ها
//         </h1>

//         {loading ? (
//           <div className="flex justify-center items-center h-64">
//             <p>در حال بارگذاری...</p>
//           </div>

//         ) : error ? (
//           <div className="flex justify-center items-center h-64 text-red-500">
//             <p>{error}</p>
//           </div>

//         ) : festivals.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-24 text-center text-gray-400">
//             <div className="mb-4 rounded-full bg-gray-50 p-6">
//               <LayoutDashboard size={42} />
//             </div>
//             <p className="text-sm">هنوز هیچ جشنواره‌ای ثبت نشده است.</p>
//           </div>

//         ) : (
//           <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4">
//             {festivals.map((festival) => (
//               <FestivalCard
//                 key={festival.id}
//                 festival={festival}
//                 onDelete={handleDelete}
//                 onToggle={handleToggleStatus}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

//

//page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ChevronLeft,
  Plus,
  Edit3,
  Trash2,
  Power,
  CalendarDays,
  LayoutDashboard,
  ArrowLeft,
  Archive,
} from "lucide-react";
import {
  getFestivals,
  deleteFestival,
  toggleFestivalStatus,
  FestivalListItem,
  toggleFestivalArchive
} from "./actions";
import DOMPurify from "dompurify";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { useToast } from "@/components/ui/toast/ToastProvider";

// ---------- FestivalCard Component ----------
function FestivalCard({
  festival,
  onDelete,
  onToggle,
  onArchive,
}: {
  festival: FestivalListItem;
  onDelete: (id: string, title: string) => void;
  onToggle: (id: string, currentStatus: "ACTIVE" | "DRAFT") => Promise<void>;
  onArchive: (id: string, current: boolean) => Promise<void>;
}) {
  const cleanDescription = DOMPurify.sanitize(festival.description || "", {
    ALLOWED_ATTR: ["style", "class"],
  });

  const [imgSrc, setImgSrc] = useState(
    festival.poster || "/images/placeholders/festival-poster.png",
  );

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-40 w-full bg-gray-50 overflow-hidden">
        <Image
          src={imgSrc}
          alt={festival.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 25vw"
          onError={() => setImgSrc("/images/placeholders/festival-poster.png")}
        />
      </div>

      <div className="p-5">
        <div className="mb-3 flex justify-between items-center">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
              festival.status === "ACTIVE"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {festival.status === "ACTIVE" ? "فعال" : "پیش‌نویس"}
          </span>
        </div>

        <h2 className="line-clamp-2 min-h-[56px] text-base font-bold leading-7 text-gray-800 transition group-hover:text-[#5F4AFE]">
          {festival.title}
        </h2>
        {/* <div
          className="mb-4 line-clamp-2 min-h-[48px] text-sm leading-6 text-gray-500"
          dangerouslySetInnerHTML={{ __html: cleanDescription }}
        /> */}

        <div className="space-y-3 rounded-xl bg-gray-50 p-3">
          <div className="flex items-start gap-2 text-xs text-gray-600">
            <CalendarDays size={15} className="mt-0.5 text-[#5F4AFE]" />
            <div className="leading-6">
              <span className="font-medium text-gray-700"> برگزاری : </span>
              <span>
                {festival.festivalStartDate ?? "نامشخص"} تا{" "}
                {festival.festivalEndDate ?? "نامشخص"}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-gray-600">
            <CalendarDays size={15} className="mt-0.5 text-pink-500" />
            <div className="leading-6">
              <span className="font-medium text-gray-700">ثبت‌نام: </span>
              <span>
                {festival.registrationStart ?? "نامشخص"} تا{" "}
                {festival.registrationEnd ?? "نامشخص"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2 border-t border-gray-100 pt-4">
          <Link
            href={`/admin/festivals/edit/${festival.id}`}
            className="flex items-center justify-center rounded-xl bg-blue-50 py-2.5 text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            <Edit3 size={18} />
          </Link>

          <button
            onClick={() => onToggle(festival.id, festival.status)}
            className={`flex items-center justify-center rounded-xl py-2.5 transition ${
              festival.status === "ACTIVE"
                ? "bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white"
                : "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white"
            }`}
          >
            <Power size={18} />
          </button>

          <button
            onClick={() => onDelete(festival.id, festival.title)}
            className="flex items-center justify-center rounded-xl bg-red-50 py-2.5 text-red-600 transition hover:bg-red-600 hover:text-white"
          >
            <Trash2 size={18} />
          </button>

          <button
            onClick={() => onArchive(festival.id, festival.isArchived)}
            className={`flex items-center justify-center rounded-xl py-2.5 transition ${
              festival.isArchived
                ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                : "bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white"
            }`}
          >
            <Archive size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- FestivalsPage Component ----------
export default function FestivalsPage() {
  const [festivals, setFestivals] = useState<FestivalListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast(); // استفاده از هوک سفارشی

  // State مودال
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [festivalToDelete, setFestivalToDelete] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const loadFestivals = async () => {
    setLoading(true);
    try {
      const data = await getFestivals();
      setFestivals(Array.isArray(data) ? data : []);
    } catch (err) {
      showToast("خطا در بارگذاری لیست جشنواره‌ها", "error");
      setError("بارگذاری انجام نشد.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFestivals();
  }, []);

  const handleToggleArchive = async (id: string, current: boolean) => {
  try {
   await toggleFestivalArchive(id, current);


    setFestivals((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              isArchived: !current,
            }
          : f
      )
    );

    showToast("وضعیت آرشیو تغییر کرد", "success");
  } catch {
    showToast("خطا در تغییر آرشیو", "error");
  }
};


  const handleDeleteClick = useCallback((id: string, title: string) => {
    setFestivalToDelete({ id, title });
    setIsDeleteModalOpen(true);
  }, []);

  const confirmDelete = async () => {
    if (!festivalToDelete) return;
    try {
      const res = await deleteFestival(festivalToDelete.id);
      if (res.success) {
        setFestivals((prev) =>
          prev.filter((f) => f.id !== festivalToDelete.id),
        );
        showToast(`جشنواره "${festivalToDelete.title}" حذف شد.`, "success");
      }
    } catch (err) {
      showToast("خطا در عملیات حذف", "error");
    } finally {
      setIsDeleteModalOpen(false);
      // توجه: آیدی را اینجا null نمی‌کنیم تا انیمیشن بسته شدن مودال با نام درست تمام شود
    }
  };

  const cancelDelete = useCallback(() => {
    setIsDeleteModalOpen(false);
  }, []);

  const handleToggleStatus = async (
    id: string,
    currentStatus: "ACTIVE" | "DRAFT",
  ) => {
    try {
      await toggleFestivalStatus(id, currentStatus);

      setFestivals((prev) =>
        prev.map((f) =>
          f.id === id
            ? {
                ...f,
                status: currentStatus === "ACTIVE" ? "DRAFT" : "ACTIVE",
              }
            : f,
        ),
      );

      showToast("وضعیت تغییر کرد", "success");
    } catch {
      showToast("خطا در تغییر وضعیت", "error");
    }
  };

  return (
    <div className="space-y-4">
      <nav className="bg-white rounded-lg p-6 flex items-center gap-2 text-sm text-gray-500 shadow-sm">
        <Link
          href="/admin"
          className="hover:text-[#5F4AFE] flex items-center gap-1"
        >
          <LayoutDashboard size={20} /> داشبورد
        </Link>
        <ChevronLeft size={20} />
        <span className="text-gray-900 font-medium">جشنواره‌ها</span>
      </nav>

      <div className="bg-white rounded-lg border border-gray-100 shadow p-6 min-h-[80vh]">
        <div className="mb-8 flex justify-between items-center">
          <Link
            href="/admin/festivals/create"
            className="bg-[#5F4AFE] px-5 py-2.5 rounded-xl text-white text-sm font-medium flex items-center gap-2 shadow-lg shadow-indigo-200"
          >
            <Plus size={18} /> ایجاد جشنواره جدید
          </Link>
          <Link
            href="/admin"
            className="border border-gray-200 px-4 py-2 rounded-xl text-sm text-gray-600 flex items-center gap-2"
          >
            <ArrowLeft size={16} /> بازگشت
          </Link>
        </div>

        {loading ? (
          <div className="py-20 text-center">در حال بارگذاری...</div>
        ) : festivals.length === 0 ? (
          <div className="py-20 text-center text-gray-400">
            جشنواره‌ای یافت نشد.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4">
            {festivals.map((f) => (
              <FestivalCard
                key={f.id}
                festival={f}
                onDelete={handleDeleteClick}
                onToggle={handleToggleStatus}
                onArchive={handleToggleArchive}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title={`حذف جشنواره "${festivalToDelete?.title || ""}"`}
        description="آیا مطمئن هستید؟ این عملیات غیرقابل بازگشت است."
      />
    </div>
  );
}
