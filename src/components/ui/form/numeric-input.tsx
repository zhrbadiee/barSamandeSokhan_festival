// components/form/numeric-input.tsx

"use client";

import {
  InputHTMLAttributes,
} from "react";
import {
  useFormContext,
} from "react-hook-form";

type NumericInputProps =
  InputHTMLAttributes<HTMLInputElement> & {
    name: string;
    error?: boolean;
  };

const normalizeDigits = (value: string) => {
  return value
    .replace(/[۰-۹]/g, (d) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    )
    .replace(/[٠-٩]/g, (d) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(d))
    );
};

export function NumericInput({
  name,
  error,
  className = "",
  onChange,
  ...props
}: NumericInputProps) {
  const { setValue, watch } = useFormContext();

  const value = watch(name, "");

  return (
    <input
      {...props}
      type="text"
      inputMode="numeric"
      dir="ltr"
      value={value}
      onChange={(e) => {
        const normalized = normalizeDigits(
          e.target.value
        );

        const cleaned =
          normalized.replace(/[^\d]/g, "");

        setValue(name, cleaned, {
          shouldDirty: true,
          shouldValidate: true,
        });

        onChange?.(e);
      }}
      className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm ${
        error
          ? "border-red-500"
          : "border-gray-300"
      } ${className}`}
    />
  );
}
