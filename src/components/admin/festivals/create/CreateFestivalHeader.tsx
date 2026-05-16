"use client";

import Link from "next/link";
import { ChevronLeft, Save } from "lucide-react";

/*
  Page header for create festival page
  Includes:
  - back button
  - title + subtitle
  - desktop submit button
*/

export default function CreateFestivalHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/festivals"
          className="flex h-9 w-9 items-center justify-center rounded-full border transition hover:bg-gray-50"
        >
          <ChevronLeft size={18} />
        </Link>

        <div>
          <h1 className="text-xl font-bold">
            ایجاد جشنواره
          </h1>

          <p className="text-xs text-gray-500">
            ایجاد دوره جدید جشنواره
          </p>
        </div>
      </div>

      <button
        type="submit"
        className="hidden items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 md:flex"
      >
        <Save size={16} />

        <span>انتشار جشنواره</span>
      </button>
    </div>
  );
}
