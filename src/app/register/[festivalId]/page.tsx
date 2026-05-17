"use client";
import { useState } from "react";
import StepLayout from "@/app/register/[festivalId]/components/StepLayout";
import StepperMobile from "@/components/register/festival/stepper/StepperMobile";
import StepperDesktop from "@/components/register/festival/stepper/StepperDesktop";
import RulesStep from "../../../components/register/festival/steps/RulesStep";
import VerifyStep from "../../../components/register/festival/steps/VerifyStep";
import ProfileStep, { ProfileData } from "../../../components/register/festival/steps/ProfileStep";
import AddressStep, { AddressData } from "../../../components/register/festival/steps/AddressStep";

const steps = [
  { id: 1, number: "۱", title: "قوانین" },
  { id: 2, number: "۲", title: "احراز هویت" },
  { id: 3, number: "۳", title: "اطلاعات شخصی" },
  { id: 4, number: "۴", title: " نشانی" },
  { id: 5, number: "۵", title: "اطلاعات طرح" },
  { id: 6, number: "۶", title: "بازبینی" },
];

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [addressData, setAddressData] = useState<AddressData | null>(null);

  const nextStep = () => {
    if (currentStep === 1 && !acceptedRules) return;
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const canGoNext = (() => {
  if (currentStep === 3) return !!profileData;
  if (currentStep === 4) return !!addressData;
  return true;
})();


  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 md:px-6 md:py-10">
      <div className="mx-auto w-full max-w-6xl">
        {/* MOBILE */}
        <div className="flex items-start gap-3 md:hidden">
          <StepperMobile steps={steps} currentStep={currentStep} />

          <div className="glass flex-1 rounded-2xl p-4">
            <div className="mb-6 md:mb-10">
              <h1 className="text-xl md:text-3xl font-bold text-gray-800">
                جشنواره دانش‌آموزی برسمند سخن
              </h1>

              <p className="mt-1 md:mt-2 text-sm text-gray-500">
                لطفاً مراحل را تکمیل کنید.
              </p>
            </div>
            <StepLayout
              currentStep={currentStep}
              stepsLength={steps.length}
              acceptedRules={acceptedRules}
              nextStep={nextStep}
              prevStep={prevStep}
              canGoNext={currentStep === 4 ? !!profileData : true}
            >
              {currentStep === 1 && (
                <RulesStep
                  accepted={acceptedRules}
                  setAccepted={setAcceptedRules}
                />
              )}
              {currentStep === 2 && <VerifyStep onVerified={nextStep} />}
              {currentStep === 3 && (
                <ProfileStep
                  initialValue={profileData || undefined}
                  onComplete={(data) => {
                    setProfileData(data);
                    nextStep();
                  }}
                />
              )}
              {currentStep === 4 && (
                <AddressStep
                  initialValue={addressData || undefined}
                  onComplete={(data) => {
                    setAddressData(data);
                    nextStep();
                  }}
                />
              )}
            </StepLayout>
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden md:block">
          <div className="glass rounded-3xl p-8 md:px-12 md:py-8 lg:px-15 lg:py-12">
            <div className="mb-6">
              <StepperDesktop steps={steps} currentStep={currentStep} />
            </div>

            <hr className="my-2 border-t border-gray-200" />

            <div className="mb-6 md:mb-10">
              <h1 className="text-xl md:text-3xl font-bold text-gray-800">
                جشنواره دانش‌آموزی برسمند سخن
              </h1>

              <p className="mt-1 md:mt-2 text-sm text-gray-500">
                لطفاً مراحل را تکمیل کنید.
              </p>
            </div>

            <StepLayout
              currentStep={currentStep}
              stepsLength={steps.length}
              acceptedRules={acceptedRules}
              nextStep={nextStep}
              prevStep={prevStep}
              canGoNext={canGoNext}
            >
              {currentStep === 1 && (
                <RulesStep
                  accepted={acceptedRules}
                  setAccepted={setAcceptedRules}
                />
              )}
              {currentStep === 2 && <VerifyStep onVerified={nextStep} />}
              {currentStep === 3 && (
                <ProfileStep
                  initialValue={profileData || undefined}
                  onComplete={(data) => {
                    setProfileData(data);
                    nextStep();
                  }}
                />
              )}
              {currentStep === 4 && (
                <AddressStep
                  initialValue={addressData || undefined}
                  onComplete={(data) => {
                    setAddressData(data);
                    nextStep();
                  }}
                />
              )}
            </StepLayout>
          </div>
        </div>
      </div>
    </div>
  );
}
