// time-field.tsx
"use client";

import { Controller, useFormContext } from "react-hook-form";

type TimeFieldProps = {
  name: string;
  label: string;
  error?: string;
};

export function TimeField({
  name,
  label,
  error,
}: TimeFieldProps) {
  const { control } = useFormContext();

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">
        {label}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            type="time"
            value={field.value || ""}
            onChange={field.onChange}
            className={`
              w-full rounded-xl border px-3 py-2 outline-none transition
              focus:border-primary
              ${error ? "border-red-500" : "border-gray-300"}
            `}
          />
        )}
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
