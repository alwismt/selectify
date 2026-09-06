"use client";

const STEPS = [
  { number: 1, label: "Product Info" },
  { number: 2, label: "Options" },
  { number: 3, label: "Variants" },
  { number: 4, label: "Media" },
  { number: 5, label: "Review" },
] as const;

type AddProductStepperProps = {
  currentStep: number;
};

export default function AddProductStepper({
  currentStep,
}: AddProductStepperProps) {
  return (
    <nav aria-label="Add product steps" className="mb-8 overflow-x-auto">
      <ol className="flex min-w-[640px] items-start justify-between gap-1 sm:min-w-0">
        {STEPS.map((step, index) => {
          const isCurrent = step.number === currentStep;
          const isCompleted = step.number < currentStep;
          const isUpcoming = step.number > currentStep;

          return (
            <li
              key={step.number}
              className="relative flex flex-1 flex-col items-center text-center"
            >
              {index < STEPS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={`absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-4 h-0.5 ${
                    isCompleted ? "bg-blue" : "bg-gray-3"
                  }`}
                />
              ) : null}

              <span
                className={`relative z-[1] inline-flex h-8 w-8 items-center justify-center rounded-full text-custom-sm font-medium ${
                  isCurrent
                    ? "bg-blue text-white"
                    : isCompleted
                      ? "border-2 border-blue bg-white text-blue"
                      : "border border-gray-3 bg-white text-dark-4"
                }`}
              >
                {step.number}
              </span>
              <span
                className={`mt-2 text-custom-sm font-medium ${
                  isCurrent
                    ? "text-dark"
                    : isCompleted
                      ? "text-blue"
                      : isUpcoming
                        ? "text-dark-4"
                        : "text-dark-4"
                }`}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
