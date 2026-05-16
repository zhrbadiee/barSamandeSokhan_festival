"use client";
import Link from "next/link";
import {
  Plus,
  ChevronLeft,
  Edit3,
  Trash2,
  Power,
  CalendarDays,
  LayoutDashboard,
  ArrowLeft,
} from "lucide-react";

// دیتای تستی
const festivals = [
  {
    id: 1,
    title: "جشنواره ملی سخنوران جوان",
    description:
      "این جشنواره با هدف شناسایی استعدادهای برتر در حوزه سخنوری، فن بیان و اجرای صحنه‌ای برگزار می‌شود و شرکت‌کنندگان می‌توانند آثار خود را در بخش‌های مختلف ارسال کنند.",
    image:
      "https://s3.eseminar.tv/c453019/upload/webinar/1777884411_41.webp",
    festivalStartDate: "1403/02/15",
    festivalEndDate: "1403/03/20",
    registerStartDate: "1403/01/10",
    registerEndDate: "1403/02/10",
    status: "active",
  },
  {
    id: 2,
    title: "مسابقات کشوری فن بیان و اجرا",
    description:
      "رویدادی ویژه برای علاقه‌مندان به اجرا، گویندگی و سخنرانی که در سطح کشوری برگزار شده و بستری مناسب برای رقابت و رشد مهارت‌های فردی فراهم می‌کند.",
    image:
      "https://s3.eseminar.tv/c453019/upload/webinar/1777884411_41.webp",
    festivalStartDate: "1403/05/10",
    festivalEndDate: "1403/06/10",
    registerStartDate: "1403/04/01",
    registerEndDate: "1403/05/01",
    status: "inactive",
  },
  {
    id: 3,
    title: "جشنواره بین‌المللی شعر و روایت",
    description:
      "جشنواره‌ای فرهنگی و هنری با محوریت شعر، داستان‌خوانی و روایتگری که با حضور شرکت‌کنندگانی از سراسر کشور و مهمانان بین‌المللی برگزار خواهد شد.",
    image:
      "https://s3.eseminar.tv/c453019/upload/webinar/1777884411_41.webp",
    festivalStartDate: "1403/07/01",
    festivalEndDate: "1403/08/01",
    registerStartDate: "1403/06/01",
    registerEndDate: "1403/06/25",
    status: "active",
  },
];

export default function FestivalsPage() {
  return (
    <div className="space-y-4">
      {/* Breadcrumb */}
      <nav className="bg-white rounded-lg p-6  flex items-center gap-2 text-sm text-gray-500">
        <Link
          href="/admin"
          className="hover:text-[#5F4AFE] flex items-center gap-1 transition"
        >
          <LayoutDashboard size={20} />
          داشبورد
        </Link>
        <ChevronLeft size={20} />
        <span className="text-gray-900 font-medium">جشنواره‌ها</span>
      </nav>

      {/* Main Container */}
      <div className="bg-white rounded-lg border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 lg:p-8 min-h-[80vh]">
        {/* Top Bar */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* right side */}
          <div className="flex items-center gap-3">
            <Link
              href="/admin/festivals/create"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5F4AFE] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#5F4AFE]/20 transition hover:bg-[#4f3be6]"
            >
              <Plus size={18} />
              ایجاد جشنواره جدید
            </Link>

            
          </div>

          {/* left side */}
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-600 transition hover:bg-gray-50"
          >
            <ArrowLeft size={16} />
            بازگشت به داشبورد
          </Link>
        </div>

        {/* Cards */}
        <h1 className="mb-4 text-2xl font-bold text-gray-800">لیست جشنواره‌ها</h1>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {festivals.map((festival) => (
            <div
              key={festival.id}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* image */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={festival.image}
                  alt={festival.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute right-3 top-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                      festival.status === "active"
                        ? "border border-green-200 bg-green-100/80 text-green-700"
                        : "border border-red-200 bg-red-100/80 text-red-700"
                    }`}
                  >
                    {festival.status === "active" ? "فعال" : "غیرفعال"}
                  </span>
                </div>
              </div>

              {/* content */}
              <div className="p-5">
                {/* title */}
                <h2 className="line-clamp-2 min-h-[56px] text-base font-bold leading-7 text-gray-800 transition group-hover:text-[#5F4AFE]">
                  {festival.title}
                </h2>

                {/* description */}
                <p className="mb-4 line-clamp-2 min-h-[48px] text-sm leading-6 text-gray-500">
                  {festival.description}
                </p>

                {/* dates */}
                <div className="space-y-3 rounded-xl bg-gray-50 p-3">
                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <CalendarDays size={15} className="mt-0.5 text-[#5F4AFE]" />
                    <div className="leading-6">
                      <span className="font-medium text-gray-700"> برگزاری : </span>
                      <span>
                        {festival.festivalStartDate} تا {festival.festivalEndDate}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-gray-600">
                    <CalendarDays size={15} className="mt-0.5 text-pink-500" />
                    <div className="leading-6">
                      <span className="font-medium text-gray-700">ثبت‌نام: </span>
                      <span>
                        {festival.registerStartDate} تا {festival.registerEndDate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* actions */}
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-gray-100 pt-4">
                  <button
                    title="ویرایش"
                    className="flex items-center justify-center rounded-xl bg-blue-50 py-2.5 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                  >
                    <Edit3 size={18} />
                  </button>

                  <button
                    title="تغییر وضعیت"
                    className={`flex items-center justify-center rounded-xl py-2.5 transition ${
                      festival.status === "active"
                        ? "bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white"
                        : "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white"
                    }`}
                  >
                    <Power size={18} />
                  </button>

                  <button
                    title="حذف"
                    className="flex items-center justify-center rounded-xl bg-red-50 py-2.5 text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {festivals.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center text-gray-400">
            <div className="mb-4 rounded-full bg-gray-50 p-6">
              <LayoutDashboard size={42} />
            </div>
            <p className="text-sm">هنوز هیچ جشنواره‌ای ثبت نشده است.</p>
          </div>
        )}
      </div>
    </div>
  );
}