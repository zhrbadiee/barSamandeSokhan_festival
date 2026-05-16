"use client";

import { useState } from "react";

export type AddressData = {
  province: string;
  city: string;
  addressLine: string;
  postalCode?: string;
  homePhone?: string;
  isPrimary: boolean;
};

type Props = {
  initialValue?: Partial<AddressData>;
  onComplete: (data: AddressData) => void;
};

export default function AddressStep({
  initialValue,
  onComplete,
}: Props) {
  const [province, setProvince] = useState(
    initialValue?.province || ""
  );

  const [city, setCity] = useState(
    initialValue?.city || ""
  );

  const [addressLine, setAddressLine] = useState(
    initialValue?.addressLine || ""
  );

  const [postalCode, setPostalCode] = useState(
    initialValue?.postalCode || ""
  );

  const [homePhone, setHomePhone] = useState(
    initialValue?.homePhone || ""
  );

  const [isPrimary, setIsPrimary] = useState(
    initialValue?.isPrimary || false
  );

  const handleSubmit = () => {
    if (!province || !city || !addressLine) {
      alert("لطفاً اطلاعات ضروری نشانی را تکمیل کنید.");
      return;
    }

    onComplete({
      province,
      city,
      addressLine,
      postalCode,
      homePhone,
      isPrimary,
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-2xl border border-gray-200 bg-white/70 p-5 md:p-6 space-y-6">

        {/* عنوان */}
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            اطلاعات نشانی
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            لطفاً اطلاعات محل سکونت خود را وارد کنید.
          </p>
        </div>

        {/* فرم */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* استان */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              استان *
            </label>

            <input
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              placeholder="مثلاً تهران"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
          </div>

          {/* شهر */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              شهر *
            </label>

            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="مثلاً اسلامشهر"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
          </div>

          {/* کد پستی */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              کد پستی
            </label>

            <input
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="۱۰ رقمی"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
          </div>

          {/* تلفن ثابت */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              تلفن ثابت
            </label>

            <input
              value={homePhone}
              onChange={(e) => setHomePhone(e.target.value)}
              placeholder="021xxxxxxxx"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
          </div>

          {/* آدرس کامل */}
          <div className="md:col-span-2">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              نشانی کامل *
            </label>

            <textarea
              rows={5}
              value={addressLine}
              onChange={(e) => setAddressLine(e.target.value)}
              placeholder="آدرس کامل محل سکونت..."
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition resize-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
          </div>

          {/* آدرس اصلی */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-3 cursor-pointer">

              <input
                type="checkbox"
                checked={isPrimary}
                onChange={(e) => setIsPrimary(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />

              <span className="text-sm text-gray-700">
                این نشانی، آدرس اصلی من است.
              </span>
            </label>
          </div>
        </div>

        {/* دکمه */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition"
          >
            ذخیره نشانی
          </button>
        </div>
      </div>
    </div>
  );
}
