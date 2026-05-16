//FestivalDatesSection.tsx
// "use client";

// import React from "react";
// import { Calendar } from "lucide-react";
// import DatePicker from "react-multi-date-picker";
// import type { DateObject } from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";

// type FestivalDatesSectionProps = {
//   registerStartDate: DateObject | null;
//   registerEndDate: DateObject | null;
//   festivalStartDate: DateObject | null;
//   festivalEndDate: DateObject | null;
//   setRegisterStartDate: React.Dispatch<React.SetStateAction<DateObject | null>>;
//   setRegisterEndDate: React.Dispatch<React.SetStateAction<DateObject | null>>;
//   setFestivalStartDate: React.Dispatch<React.SetStateAction<DateObject | null>>;
//   setFestivalEndDate: React.Dispatch<React.SetStateAction<DateObject | null>>;
// };

// /*
//   Festival scheduling section
//   Includes:
//   - registration start/end dates
//   - festival start/end dates
// */

// export default function FestivalDatesSection({
//   registerStartDate,
//   registerEndDate,
//   festivalStartDate,
//   festivalEndDate,
//   setRegisterStartDate,
//   setRegisterEndDate,
//   setFestivalStartDate,
//   setFestivalEndDate,
// }: FestivalDatesSectionProps) {
//   return (
//     <div className="rounded-2xl border bg-white p-6">
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <Calendar size={18} className="text-primary" />
//         <h2 className="font-bold">زمان‌بندی جشنواره</h2>
//       </div>

//       <div className="space-y-6">
//         {/* Registration Dates */}
//         <div className="grid gap-4 md:grid-cols-2">
//           <div>
//             <label className="text-sm">شروع ثبت نام</label>

//             <DatePicker
//               value={registerStartDate}
//               onChange={(date) => setRegisterStartDate(date as DateObject)}
//               calendar={persian}
//               locale={persian_fa}
//               format="YYYY/MM/DD"
//               className="mt-1"
//               inputClass="w-full border rounded-xl px-4 py-3 text-sm"
//             />
//           </div>

//           <div>
//             <label className="text-sm">پایان ثبت نام</label>

//             <DatePicker
//               value={registerEndDate}
//               onChange={(date) => setRegisterEndDate(date as DateObject)}
//               calendar={persian}
//               locale={persian_fa}
//               format="YYYY/MM/DD"
//               inputClass="w-full border rounded-xl px-4 py-3 text-sm"
//             />
//           </div>
//         </div>

//         {/* Festival Dates */}
//         <div className="grid gap-4 md:grid-cols-2">
//           <div>
//             <label className="text-sm">شروع برگزاری</label>

//             <DatePicker
//               value={festivalStartDate}
//               onChange={(date) => setFestivalStartDate(date as DateObject)}
//               calendar={persian}
//               locale={persian_fa}
//               format="YYYY/MM/DD"
//               inputClass="w-full border rounded-xl px-4 py-3 text-sm"
//             />
//           </div>

//           <div>
//             <label className="text-sm">پایان برگزاری</label>

//             <DatePicker
//               value={festivalEndDate}
//               onChange={(date) => setFestivalEndDate(date as DateObject)}
//               calendar={persian}
//               locale={persian_fa}
//               format="YYYY/MM/DD"
//               inputClass="w-full border rounded-xl px-4 py-3 text-sm"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




///////////////
// FestivalDatesSection.tsx
// "use client";

// import React from "react";
// import { Calendar } from "lucide-react";
// import DatePicker from "react-multi-date-picker";
// import TimePicker from "react-multi-date-picker/plugins/time_picker";
// import type { DateObject } from "react-multi-date-picker";

// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";

// type FestivalDatesSectionProps = {
//   registerStartDate: DateObject | null;
//   registerEndDate: DateObject | null;
//   festivalStartDate: DateObject | null;
//   festivalEndDate: DateObject | null;

//   setRegisterStartDate: React.Dispatch<
//     React.SetStateAction<DateObject | null>
//   >;

//   setRegisterEndDate: React.Dispatch<
//     React.SetStateAction<DateObject | null>
//   >;

//   setFestivalStartDate: React.Dispatch<
//     React.SetStateAction<DateObject | null>
//   >;

//   setFestivalEndDate: React.Dispatch<
//     React.SetStateAction<DateObject | null>
//   >;

//   errors?: {
//     registerStartDate?: string;
//     registerEndDate?: string;
//     festivalStartDate?: string;
//     festivalEndDate?: string;
//   };
// };

// type DateFieldProps = {
//   label: string;
//   value: DateObject | null;
//   onChange: (date: DateObject | null) => void;
//   error?: string;
// };

// function DateField({
//   label,
//   value,
//   onChange,
//   error,
// }: DateFieldProps) {
//   return (
//     <div>
//       <label className="text-sm">{label}</label>

//       <DatePicker
//         value={value}
//         onChange={(date) => onChange(date as DateObject)}
//         calendar={persian}
//         locale={persian_fa}
//         format="YYYY/MM/DD HH:mm"
//         plugins={[<TimePicker position="bottom" />]}
//         className="mt-1"
//         inputClass={`w-full rounded-xl border px-4 py-3 text-sm ${
//           error ? "border-red-500" : ""
//         }`}
//       />

//       {error && (
//         <p className="mt-1 text-sm text-red-500">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// export default function FestivalDatesSection({
//   registerStartDate,
//   registerEndDate,
//   festivalStartDate,
//   festivalEndDate,
//   setRegisterStartDate,
//   setRegisterEndDate,
//   setFestivalStartDate,
//   setFestivalEndDate,
//   errors = {},
// }: FestivalDatesSectionProps) {
//   return (
//     <div className="rounded-2xl border bg-white p-6">
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <Calendar size={18} className="text-primary" />

//         <h2 className="font-bold">
//           زمان‌بندی جشنواره
//         </h2>
//       </div>

//       <div className="space-y-6">
//         {/* Registration Dates */}
//         <div className="grid gap-4 md:grid-cols-2">
//           <DateField
//             label="شروع ثبت نام"
//             value={registerStartDate}
//             onChange={setRegisterStartDate}
//             error={errors.registerStartDate}
//           />

//           <DateField
//             label="پایان ثبت نام"
//             value={registerEndDate}
//             onChange={setRegisterEndDate}
//             error={errors.registerEndDate}
//           />
//         </div>

//         {/* Festival Dates */}
//         <div className="grid gap-4 md:grid-cols-2">
//           <DateField
//             label="شروع برگزاری"
//             value={festivalStartDate}
//             onChange={setFestivalStartDate}
//             error={errors.festivalStartDate}
//           />

//           <DateField
//             label="پایان برگزاری"
//             value={festivalEndDate}
//             onChange={setFestivalEndDate}
//             error={errors.festivalEndDate}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }




/////newwwww
// "use client";
// import { Calendar } from "lucide-react";
// import { useFormContext } from "react-hook-form";
// import { DateField } from "@/components/ui/form/date-field";
// import { FestivalInput } from "@/schemas/festival/festival.schema";


// export function FestivalDatesSection() {
//   const {
//     register,
//     formState: { errors },
//   } = useFormContext<FestivalInput>();

//     return (
//     <div className="rounded-2xl border bg-white p-6">
//       <div className="mb-6 flex items-center gap-2 border-b pb-4">
//         <Calendar size={18} className="text-primary" />

//         <h2 className="font-bold">
//           زمان‌بندی جشنواره
//         </h2>
//       </div>

//       <div className="space-y-6">
//         {/* Registration Dates */}
//         <div className="grid gap-4 md:grid-cols-2">
//           <DateField
//             name="registrationStart"
//             label="شروع ثبت نام"
//             error={errors.registrationStart?.message}
//           />

//           <DateField
//             name="registrationEnd"
//             label="پایان ثبت نام"
//             error={errors.registrationEnd?.message}
//           />
//         </div>

//         {/* Festival Dates */}
//         <div className="grid gap-4 md:grid-cols-2">
//           <DateField
//             name="startDate"
//             label="شروع برگزاری"
//             error={errors.startDate?.message}
//           />

//           <DateField
//             name="endDate"
//             label="پایان برگزاری"
//             error={errors.endDate?.message}
//           />
//         </div>
//       </div>
//     </div>
//   );

// }


// (((())))
"use client";
import { useEffect } from "react";
import { Calendar } from "lucide-react";
import { useFormContext } from "react-hook-form";
import DateObject from "react-date-object";
import { DateField } from "@/components/ui/form/date-field";
import { TimeField } from "@/components/ui/form/time-field";
import persian from "react-date-object/calendars/persian";

import { FestivalInput } from "@/schemas/festival/festival.schema";

export function FestivalDatesSection() {
  const {
    formState: { errors },
  } = useFormContext<FestivalInput>();


//   const {
//   watch,
//   setError,
//   clearErrors,
// } = useFormContext();
// const registrationEndDate = watch("registrationEndDate");
// const registrationEndTime = watch("registrationEndTime");

// const festivalStartDate = watch("festivalStartDate");
// const festivalStartTime = watch("festivalStartTime");

// useEffect(() => {
//   if (
//     !registrationEndDate ||
//     !registrationEndTime ||
//     !festivalStartDate ||
//     !festivalStartTime
//   ) {
//     return;
//   }

//   // مقایسه رشته‌ای
//   const registrationEnd =
//     `${registrationEndDate} ${registrationEndTime}`;

//   const festivalStart =
//     `${festivalStartDate} ${festivalStartTime}`;

//   if (festivalStart < registrationEnd) {
//     setError("festivalStartDate", {
//       type: "manual",
//       message:
//         "تاریخ شروع جشنواره باید بعد از پایان ثبت‌نام باشد",
//     });
//   } else {
//     clearErrors("festivalStartDate");
//   }
// }, [
//   registrationEndDate,
//   registrationEndTime,
//   festivalStartDate,
//   festivalStartTime,
//   setError,
//   clearErrors,
// ]);


 const {
    watch,
    setError,
    clearErrors,
  } = useFormContext();

  const registrationStartDate = watch(
    "registrationStartDate"
  );

  const registrationEndDate = watch(
    "registrationEndDate"
  );

  const festivalStartDate = watch(
    "festivalStartDate"
  );

  const festivalEndDate = watch(
    "festivalEndDate"
  );

  const festivalStartTime = watch(
    "festivalStartTime"
  );

  const festivalEndTime = watch(
    "festivalEndTime"
  );

useEffect(() => {
  const today = new DateObject({
    calendar: persian,
  }).format("YYYY-MM-DD");

  // شروع ثبت‌نام
  if (registrationStartDate) {
    if (registrationStartDate < today) {
      setError("registrationStartDate", {
        type: "manual",
        message:
          "تاریخ شروع ثبت‌نام نمی‌تواند قبل از امروز باشد",
      });
    } else {
      clearErrors("registrationStartDate");
    }
  }

  // شروع جشنواره
  if (
    registrationEndDate &&
    festivalStartDate
  ) {
    if (
      festivalStartDate < registrationEndDate
    ) {
      setError("festivalStartDate", {
        type: "manual",
        message:
          "تاریخ شروع جشنواره باید بعد یا همان روز پایان ثبت‌نام باشد",
      });
    } else {
      clearErrors("festivalStartDate");
    }
  }

  // پایان جشنواره
  if (
    festivalStartDate &&
    festivalEndDate &&
    festivalStartTime &&
    festivalEndTime
  ) {
    const start =
      `${festivalStartDate} ${festivalStartTime}`;

    const end =
      `${festivalEndDate} ${festivalEndTime}`;

    if (end < start) {
      setError("festivalEndDate", {
        type: "manual",
        message:
          "پایان جشنواره باید بعد از شروع جشنواره باشد",
      });
    } else {
      clearErrors("festivalEndDate");
    }
  }
}, [
  registrationStartDate,
  registrationEndDate,
  festivalStartDate,
  festivalEndDate,
  festivalStartTime,
  festivalEndTime,
]);


  return (
    <div className="rounded-2xl border bg-white p-6">
      <div className="mb-6 flex items-center gap-2 border-b pb-4">
        <Calendar size={18} className="text-primary" />

        <h2 className="font-bold">
          زمان‌بندی جشنواره
        </h2>
      </div>

      <div className="space-y-8">
        {/* registration */}
        <div className="space-y-4 border">
          <h3 className="font-semibold">
            ثبت نام
          </h3>

          <div className="grid gap-4 md:grid-cols-4">
            <DateField
              name="registrationStartDate"
              label="تاریخ شروع ثبت نام"
              error={errors.registrationStartDate?.message}
            />

            <TimeField
              name="registrationStartTime"
              label="ساعت شروع ثبت نام"
              error={errors.registrationStartTime?.message}
            />

            <DateField
              name="registrationEndDate"
              label="تاریخ پایان ثبت نام"
              error={errors.registrationEndDate?.message}
            />

            <TimeField
              name="registrationEndTime"
              label="ساعت پایان ثبت نام"
              error={errors.registrationEndTime?.message}
            />
          </div>
        </div>

        {/* festival */}
        <div className="space-y-4">
          <h3 className="font-semibold">
            برگزاری جشنواره
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <DateField
              name="festivalStartDate"
              label="تاریخ شروع جشنواره"
              error={errors.festivalStartDate?.message}
            />

            <TimeField
              name="festivalStartTime"
              label="ساعت شروع جشنواره"
              error={errors.festivalStartTime?.message}
            />

            <DateField
              name="festivalEndDate"
              label="تاریخ پایان جشنواره"
              error={errors.festivalEndDate?.message}
            />

            <TimeField
              name="festivalEndTime"
              label="ساعت پایان جشنواره"
              error={errors.festivalEndTime?.message}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
