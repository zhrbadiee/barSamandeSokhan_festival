// src/components/register/StepRules.tsx
'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';

interface StepRulesProps {
  onNext: () => void;
  onPrev: () => void;
}

export default function StepRules({ onNext, onPrev }: StepRulesProps) {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          جشنواره ملی نوآوری
        </h2>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          لطفاً قوانین و مقررات جشنواره را با دقت مطالعه فرمایید. ثبت نام شما در جشنواره به منزله پذیرش کامل تمامی قوانین و مقررات اعلام شده می‌باشد.
        </p>
      </div>

      {/* Rules Content */}
      <div className="bg-gray-50 rounded-lg p-4 md:p-6 max-h-64 md:max-h-80 overflow-y-auto border border-gray-200">
        <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
          <div>
            <h3 className="font-bold text-gray-800 mb-2">۱. هدف جشنواره</h3>
            <p>
              جشنواره ملی نوآوری با هدف شناسایی، حمایت و رشد ایده‌ها و طرح‌های نوآورانه در حوزه‌های مختلف برگزار می‌شود.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-2">۲. شرایط شرکت در جشنواره</h3>
            <p>
              • شرکت در جشنواره برای تمامی افراد حقیقی و حقوقی ایران آزاد است.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-2">۳. قوانین ارسال آثار</h3>
            <p>
              • آثار ارسالی باید اصیل و متعلق به فرد یا تیم ثبت‌نام کننده باشد.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-2">۴. داوری و انتخاب برندگان</h3>
            <p>
              • داوری توسط هیئت داوران متخصص انجام می‌شود و نتایج غیرقابل اعتراض است.
            </p>
          </div>
        </div>
      </div>

      {/* Checkbox */}
      <label className="flex items-start gap-3 cursor-pointer group">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-1 w-5 h-5 text-[#631983] border-gray-300 rounded focus:ring-[#631983] cursor-pointer"
        />
        <span className="text-sm md:text-base text-gray-700 group-hover:text-gray-900 transition-colors">
          قوانین و مقررات را مطالعه کرده و می‌پذیرم
        </span>
      </label>

      {/* Buttons */}
      <div className="flex flex-col-reverse md:flex-row gap-3 md:gap-4 pt-4">
        <Button
          variant="secondary"
          onClick={onPrev}
          className="w-full md:w-auto md:min-w-37.5"
          icon={<span>←</span>}
        >
          قبلی
        </Button>
        <Button
          variant="primary"
          onClick={onNext}
          disabled={!accepted}
          className="w-full md:flex-1"
          icon={<span>→</span>}
        >
          بعدی
        </Button>
      </div>
    </div>
  );
}
