"use client";

import { useState, ChangeEvent } from "react";

type Gender = "MALE" | "FEMALE" | "";

export type ProfileData = {
  avatarFile: File | null;
  firstName: string;
  lastName: string;
  fatherName: string;
  birthDate: string;
  gender: Gender;
  email: string;
  // تحصیلی
  educationLevel: string;
  grade: string;
  fieldOfStudy: string;
  institutionName: string;
  academicYear: string;
};

type Props = {
  initialValue?: Partial<ProfileData>;
  onComplete: (data: ProfileData) => void;
};

export default function ProfileStep({ initialValue, onComplete }: Props) {
  const [avatarFile, setAvatarFile] = useState<File | null>(
    initialValue?.avatarFile || null,
  );
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [firstName, setFirstName] = useState(initialValue?.firstName || "");
  const [lastName, setLastName] = useState(initialValue?.lastName || "");
  const [fatherName, setFatherName] = useState(initialValue?.fatherName || "");
  const [birthDate, setBirthDate] = useState(initialValue?.birthDate || "");
  const [gender, setGender] = useState<Gender>(
    (initialValue?.gender as Gender) || "",
  );
  const [email, setEmail] = useState(initialValue?.email || "");

  const [educationLevel, setEducationLevel] = useState(
    initialValue?.educationLevel || "",
  );
  const [grade, setGrade] = useState(initialValue?.grade || "");
  const [fieldOfStudy, setFieldOfStudy] = useState(
    initialValue?.fieldOfStudy || "",
  );
  const [institutionName, setInstitutionName] = useState(
    initialValue?.institutionName || "",
  );
  const [academicYear, setAcademicYear] = useState(
    initialValue?.academicYear || "",
  );

  const [referralSource, setReferralSource] = useState("");
  const [referralOther, setReferralOther] = useState("");

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setAvatarFile(file);

    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarPreview(url);
    } else {
      setAvatarPreview(null);
    }
  };

  const handleSubmit = () => {
    if (!firstName || !lastName || !fatherName || !birthDate || !gender) {
      alert("لطفاً فیلدهای ضروری اطلاعات شخصی را کامل کنید.");
      return;
    }

    if (!educationLevel || !academicYear) {
      alert("لطفاً سطح تحصیلی و سال تحصیلی را وارد کنید.");
      return;
    }

    onComplete({
      avatarFile,
      firstName,
      lastName,
      fatherName,
      birthDate,
      gender,
      email,
      educationLevel,
      grade,
      fieldOfStudy,
      institutionName,
      academicYear,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* ستون چپ: آواتار */}
      <div className="md:col-span-1">
        <div className="rounded-2xl border border-gray-200 bg-white/60 p-4 flex flex-col items-center">
          <div className="w-32 h-32 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center mb-4">
            {avatarPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarPreview}
                alt="avatar preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gray-400 text-sm">بدون تصویر</span>
            )}
          </div>

          <label className="cursor-pointer text-sm font-medium text-primary-700">
            انتخاب تصویر
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </label>

          <p className="mt-2 text-xs text-gray-400 text-center">
            فرمت‌های مجاز: JPG, PNG — حداکثر ۲ مگابایت
          </p>
        </div>
      </div>

      {/* ستون راست: اطلاعات شخصی + تحصیلی */}
      <div className="md:col-span-2 space-y-6">
        {/* سکشن اطلاعات شخصی */}
        <section className="rounded-2xl border border-gray-200 bg-white/60 p-4 md:p-5 space-y-4">
          <h2 className="text-sm md:text-base font-semibold text-gray-800 mb-2">
            اطلاعات شخصی
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-xs text-gray-600">نام*</label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-600">
                نام خانوادگی*
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-600">
                نام پدر*
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-600">
                تاریخ تولد*
              </label>
              <input
                type="date"
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-600">جنسیت*</label>
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
              >
                <option value="">انتخاب کنید</option>
                <option value="MALE">مرد</option>
                <option value="FEMALE">زن</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-600">
                ایمیل (اختیاری)
              </label>
              <input
                type="email"
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* سکشن اطلاعات تحصیلی */}
        <section className="rounded-2xl border border-gray-200 bg-white/60 p-4 md:p-5 space-y-4">
          <h2 className="text-sm md:text-base font-semibold text-gray-800 mb-2">
            اطلاعات تحصیلی
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-xs text-gray-600">
                سطح تحصیلات*
              </label>
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
              >
                <option value="">انتخاب کنید</option>
                <option value="PRIMARY">ابتدایی</option>
                <option value="MIDDLE_SCHOOL_1">دوره اول متوسطه</option>
                <option value="MIDDLE_SCHOOL_2">دوره دوم متوسطه</option>
                <option value="ASSOCIATE">کاردانی</option>
                <option value="BACHELOR">کارشناسی</option>
                <option value="MASTER">کارشناسی ارشد</option>
                <option value="PHD">دکتری</option>
              </select>
            </div>

            {/* <div>
              <label className="block mb-1 text-xs text-gray-600">
                سال تحصیلی*
              </label>
              <input
                type="number"
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="مثلاً ۱۴۰۳"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
              />
            </div> */}

            <div>
              <label className="block mb-1 text-xs text-gray-600">
                پایه / مقطع
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="مثلاً دوازدهم"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-600">
                رشته تحصیلی
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="مثلاً ریاضی فیزیک"
                value={fieldOfStudy}
                onChange={(e) => setFieldOfStudy(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1 text-xs text-gray-600">
                نام مدرسه / دانشگاه
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                value={institutionName}
                onChange={(e) => setInstitutionName(e.target.value)}
              />
            </div>
          </div>
        </section>
        <section className="rounded-2xl border border-gray-200 bg-white/60 p-4 md:p-5 space-y-4">
          <div>
            <label className="block mb-2 text-sm text-gray-700">
              نحوه آشنایی با جشنواره
            </label>

            <select
              value={referralSource}
              onChange={(e) => setReferralSource(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="">انتخاب کنید</option>
              <option value="website">سایت جشنواره</option>
              <option value="social">شبکه‌های اجتماعی</option>
              <option value="school">مدرسه / دانشگاه</option>
              <option value="friends">دوستان</option>
              <option value="poster">پوستر / تبلیغات</option>
              <option value="other">سایر</option>
            </select>
          </div>

          {referralSource === "other" && (
            <input
              placeholder="لطفاً توضیح دهید"
              value={referralOther}
              onChange={(e) => setReferralOther(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mt-2"
            />
          )}
        </section>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2 rounded-xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition"
          >
            ذخیره اطلاعات
          </button>
        </div>
      </div>
    </div>
  );
}
