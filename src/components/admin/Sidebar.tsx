"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const menu = [
  { name: "داشبورد", href: "/admin" },
  { name: "جشنواره‌ها", href: "/admin/festivals" },
  { name: "دسته‌بندی‌ها", href: "/admin/categories" },
];

export default function Sidebar({ open, setOpen }: any) {
  const pathname = usePathname();

  return (
    <>
      {/* 🔹 overlay موبایل */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* 🔹 خود سایدبار */}
      <aside
        className={`
    fixed top-0 right-0 z-50
    h-full w-60 lg:w-72
    bg-white/90 backdrop-blur-xl
    shadow-[0_8px_30px_rgba(0,0,0,0.08)]
    transition-all duration-300

    ${open ? "translate-x-0" : "translate-x-full"}
  `}
      >
        <div className="py-8 px-6">
          {/* LOGO */}
          <div className="mb-6 flex justify-center">
            <div className="relative w-35 h-35 lg:w-50 lg:h-50">
              <Image
                src="/logo.webp"
                alt="Logo"
                fill
                sizes="140px"
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* برند و عنوان */}
          <div className="mb-6 text-center">
            <h1 className="text-lg font-black text-primary-700">
              جشنواره ملی برسمند سخن
            </h1>
            <p className="text-xs text-gray-600 mt-1">پنل مدیریت</p>
          </div>

          {/* MENU */}
          <nav className="space-y-2">
            {menu.map((item) => {
              const active = pathname === item.href;

              return (
                <Link key={item.href} href={item.href}>
                  <div
                    className={`rounded-xl px-5 py-3 text-sm font-medium cursor-pointer
                    transition-all duration-300
                    ${
                      active
                        ? "bg-primary-500 text-white shadow-lg shadow-primary-700/25 scale-[1.02]"
                        : "text-primary-700 hover:bg-primary-50 hover:shadow-[0_3px_15px_rgba(95,74,254,0.1)]"
                    }`}
                  >
                    {item.name}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
