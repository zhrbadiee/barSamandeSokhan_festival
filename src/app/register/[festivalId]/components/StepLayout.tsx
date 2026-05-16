type Props = {
  children: React.ReactNode;

  currentStep: number;
  stepsLength: number;
  acceptedRules: boolean;
  canGoNext?: boolean;

  nextStep: () => void;
  prevStep: () => void;
};

export default function StepLayout({
  children,
  currentStep,
  stepsLength,
  acceptedRules,
  nextStep,
  prevStep,
  canGoNext = true,
}: Props) {
  return (
    <>

      {/* content */}
      <div className="min-h-80 md:min-h-90">
        {children}
      </div>

      {/* actions */}
      <div className="mt-6 md:mt-8 border-t border-gray-200 pt-4 md:pt-6">
        <div className="flex items-center justify-between">

          {/* prev */}
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="rounded-xl border border-primary px-4 py-2 md:px-6 md:py-3 text-primary text-sm md:text-base transition hover:bg-primary hover:text-white disabled:opacity-40"
          >
            قبلی
          </button>

          {/* next */}
          <button
            type="button"
            onClick={nextStep}
            disabled={currentStep === 1 && !acceptedRules}
            className="rounded-xl bg-primary px-4 py-2 md:px-6 md:py-3 text-white text-sm md:text-base transition hover:opacity-90 disabled:opacity-40"
          >
            {currentStep === stepsLength ? "ثبت نهایی" : "بعدی"}
          </button>

        </div>
      </div>

    </>
  );
}
