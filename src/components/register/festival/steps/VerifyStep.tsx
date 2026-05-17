"use client";

import { useState } from "react";

type Props = {
  onVerified: () => void;
};

export default function VerifyStep({ onVerified }: Props) {
  const [nationalCode, setNationalCode] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [sentOtp, setSentOtp] = useState(false);

  const sendOtp = () => {
    if (!nationalCode || !mobile) return;

    // اینجا بعداً API صدا می‌زنی
    console.log("send otp");

    setSentOtp(true);
  };

  const verifyOtp = () => {
    // اینجا بعداً API صدا می‌زنی
    if (otp === "1234") {
      onVerified();
    } else {
      alert("کد وارد شده صحیح نیست");
    }
  };

  return (
    <div className="space-y-6 mx-auto rounded-xl ">

      <p className="text-sm md:text-base text-gray-600">
        لطفاً کد ملی و شماره همراه خود را وارد کنید. کد تایید برای شما ارسال خواهد شد.
      </p>
      <div className="flex flex-col md:flex-row">
         {/* national code */}
      <div>
        <label className="block text-sm mb-2 text-gray-700">
          کد ملی
        </label>

        <input
          value={nationalCode}
          onChange={(e) => setNationalCode(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      {/* mobile */}
      <div>
        <label className="block text-sm mb-2 text-gray-700">
          شماره همراه
        </label>

        <input
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
        />
      </div>
      </div>

     

      {/* send otp */}
      {!sentOtp && (
        <button
          onClick={sendOtp}
          className="bg-primary text-white px-6 py-2 rounded-lg"
        >
          ارسال کد تایید
        </button>
      )}

      {/* otp input */}
      {sentOtp && (
        <div className="space-y-4">

          <div>
            <label className="block text-sm mb-2 text-gray-700">
              کد تایید
            </label>

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <button
            onClick={verifyOtp}
            className="bg-primary text-white px-6 py-2 rounded-lg"
          >
            تایید کد
          </button>

        </div>
      )}

    </div>
  );
}
