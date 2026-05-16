"use client";

import { useState } from "react";
import Image from "next/image";
import { Bell, Menu, Search, X, ChevronDown } from "lucide-react";

type HeaderProps = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

export default function Header({ open, setOpen }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header
      className="
        h-16 lg:h-20
        border-b border-gray-200/70
        bg-white/80
        backdrop-blur-xl
        px-4 lg:px-6
        flex items-center justify-between
        relative
      "
    >
      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3 lg:gap-4">
        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="
            flex h-10 w-10 lg:w-12 lg:h-12 items-center justify-center
            rounded-full
            border border-gray-200
            bg-primary text-white
            shadow-sm transition-all
            hover:bg-primary/90
          "
        >
          <Menu size={20} />
        </button>

        {/* mobile search icon */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="
            md:hidden
            flex h-10 w-10 items-center justify-center
            rounded-full
            border border-gray-200
            bg-white
            text-gray-700
          "
        >
          {searchOpen ? <X size={18} /> : <Search size={18} />}
        </button>

        {/* Title */}
        <div className="hidden md:block">
          <h1 className="text-sm lg:text-base font-black text-gray-800">
            پنل مدیریت
          </h1>
          <p className="text-xs text-gray-500 hidden sm:block">
            مدیریت جشنواره برسمند سخن
          </p>
        </div>
      </div>

      {/* CENTER – Desktop Search */}
      <div className="hidden md:flex items-center">
        <div
          className="
            flex items-center gap-2
            w-70 lg:w-85
            rounded-xl
            border border-gray-200
            bg-gray-50
            px-3 py-2
          "
        >
          <Search size={22} className="text-gray-400" />
          <input
            type="text"
            placeholder="جستجو..."
            className="
              w-full bg-transparent
              text-md outline-none
              placeholder:text-gray-400
            "
          />
        </div>
      </div>

      {/* LEFT SIDE */}
      <div className="flex items-center gap-3 relative">
        {/* Notification */}
        <button
          className="
            relative
            flex h-10 w-10 items-center justify-center
            rounded-xl border border-gray-200
            bg-white text-gray-700
          "
        >
          <Bell size={18} />
          <span
            className="absolute top-1 right-2 h-3 w-3 rounded-full bg-primary"
          />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-1 md:gap-2"
          >
            <ChevronDown
              size={16}
              className={`transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              } text-gray-500 `}
            />

            <div className="text-right">
              <p className="text-xs md:text-sm font-bold text-gray-800">علی رضایی</p>
              <p className="text-[10px] md:text-xs text-gray-500">مدیر سیستم</p>
            </div>
            
            <div className="relative h-8 w-8 md:w-10 md:h-10 overflow-hidden rounded-full">
              <Image
                src="/logo.webp"
                alt="Admin"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>

            
          </button>

          {/* Dropdown menu */}
          {dropdownOpen && (
            <div
              className="
                absolute left-0 sm:left-auto sm:right-0
                mt-2 w-30 lg:w-40
                bg-white rounded-xl border border-gray-200 shadow-lg
                py-2 text-right
                animate-fadeIn
              "
            >
              <button className="block w-full text-xs lg:text-sm text-gray-700 px-4 py-2 hover:shadow-[0_3px_15px_rgba(95,74,254,0.1)]">
                پروفایل
              </button>
              <button className="block w-full text-xs lg:text-sm -sm text-gray-700 px-4 py-2 hover:bg-gray-50">
                تنظیمات
              </button>
              <button className="block w-full text-xs lg:text-sm  text-gray-700 px-4 py-2 hover:bg-red-50">
                خروج
              </button>
            </div>
          )}
        </div>
      </div>

      {/* mobile search box */}
      {searchOpen && (
        <div
          className="
            absolute top-16 left-0 right-0
            bg-white border-b border-gray-200
            p-3 md:hidden
            animate-fadeIn
          "
        >
          <div
            className="
              flex items-center gap-2
              rounded-xl border border-gray-200 bg-gray-50 px-3 py-2
            "
          >
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="جستجو..."
              autoFocus
              className="
                w-full bg-transparent text-sm outline-none
              "
            />
          </div>
        </div>
      )}
    </header>
  );
}
