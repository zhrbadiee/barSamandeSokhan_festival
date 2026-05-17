import { Check } from "lucide-react";

interface Step {
  id: number;
  number: string;
  title: string;
}

interface Props {
  steps: Step[];
  currentStep: number;
}

export default function StepperMobile({ steps, currentStep }: Props) {
  return (
    <div className="md:hidden shrink-0 flex justify-center">
      <div className="glass flex flex-col items-center rounded-2xl bg-white/70 border border-white/40 backdrop-blur-md py-4 px-2 shadow-sm h-fit">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center">
            {/* دایره */}
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition ${
                currentStep >= step.id
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {currentStep > step.id ? <Check size={14} /> : step.number}
            </div>

            {/* خط عمودی با فاصله */}
            {index < steps.length - 1 && (
              <div className="mt-2 mb-2 flex flex-col items-center">
                <div className="w-0.5 h-10 bg-gray-200 relative overflow-hidden">
                  <div
                    className={`w-full transition-all duration-300 ${
                      currentStep > step.id ? "h-full bg-primary" : "h-0"
                    }`}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
