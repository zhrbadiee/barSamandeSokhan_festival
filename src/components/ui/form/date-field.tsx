// "use client";

// import DatePicker from "react-multi-date-picker";
// import type { DateObject } from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";
// import { Controller, useFormContext } from "react-hook-form";

// type DateFieldProps = {
//   name: string;
//   label: string;
//   error?: string;
// };

// export function DateField({
//   name,
//   label,
//   error,
// }: DateFieldProps) {
//   const { control } = useFormContext();

//   return (
//     <div className="flex flex-col gap-2">
//       <label className="text-sm font-medium">
//         {label}
//       </label>

//       <Controller
//         name={name}
//         control={control}
//         render={({ field }) => (
//           <DatePicker
//             value={field.value || ""}
//             onChange={(date: DateObject | null) => {
//               field.onChange(
//                 date
//                   ? date.format("YYYY-MM-DD")
//                   : ""
//               );
//             }}
//             format="YYYY/MM/DD"
//             calendar={persian}
//             locale={persian_fa}
//             calendarPosition="bottom-right"
//             inputClass={`
//               w-full rounded-xl border px-3 py-2 outline-none transition
//               focus:border-primary
//               ${error ? "border-red-500" : "border-gray-300"}
//             `}
//           />
//         )}
//       />

//       {error && (
//         <p className="text-sm text-red-500">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

"use client";

import DatePicker from "react-multi-date-picker";
import type { DateObject } from "react-multi-date-picker";

import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import { Controller, useFormContext } from "react-hook-form";

type DateFieldProps = {
  name: string;
  label: string;
  error?: string;
};

export function DateField({ name, label, error }: DateFieldProps) {
  const { control } = useFormContext();

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">{label}</label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <DatePicker
            value={field.value || ""}
            onChange={(date: DateObject | null) => {
              field.onChange(
                date
                  ? date
                      .format("YYYY-MM-DD")
                      .replace(/[۰-۹]/g, (d) =>
                        "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString(),
                      )
                  : "",
              );
            }}
            format="YYYY-MM-DD"
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            inputClass={`
              w-full rounded-xl border px-3 py-2 outline-none transition
              focus:border-primary
              ${error ? "border-red-500" : "border-gray-300"}
            `}
          />
        )}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
