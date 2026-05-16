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

export default function StepperDesktop({ steps, currentStep }: Props) {
  return (
    <div className="hidden md:flex flex-col items-center justify-center w-full">
      <div className="flex items-center w-full justify-between px-6">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isReached = currentStep >= step.id;

          return (
            <div
              key={step.id}
              className={`flex items-center ${
                index !== steps.length - 1 ? "flex-1" : ""
              }`}
            >
              {/* دایره */}
              <div
                className={`w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-full flex items-center justify-center text-md font-bold transition-all duration-300 ${
                  isReached
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-gray-400"
                }`}
              >
                {isCompleted ? <Check size={20} /> : step.number}
              </div>

              {/* خط رابط */}
              {index !== steps.length - 1 && (
                <div className="flex-1 px-2">
                  <div
                    className={`h-0.5 w-full transition-all duration-300 ${
                      currentStep > step.id ? "bg-primary" : "bg-gray-200"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex w-full justify-between mt-2 px-2">
        {steps.map((step) => {
          const isReached = currentStep >= step.id;
          return (
            <span
              key={step.id}
              className={`text-xs lg:text-sm font-medium whitespace-nowrap text-center w-20 transition-colors duration-300 ${
                isReached ? "text-primary" : "text-gray-400"
              }`}
            >
              {step.title}
            </span>
          );
        })}
      </div>
    </div>
  );
}
