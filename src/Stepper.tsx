import type { ReactNode } from "react";

export type StepperProps<Step extends string> = {
  /** Unique, stable IDs in display order. */
  steps: readonly Step[];
  currentStep: Step;
  label: string;
  className?: string;
  stepClassName?: string;
  renderStep: (step: Step, index: number) => ReactNode;
};

/** Displays progress through a sequence. Navigation and state belong to the caller. */
export function Stepper<Step extends string>({
  steps, currentStep, label, className, stepClassName, renderStep,
}: StepperProps<Step>) {
  return (
    <ol aria-label={label} className={className}>
      {steps.map((step, index) => (
        <li key={step} aria-current={step === currentStep ? "step" : undefined} className={stepClassName}>
          {renderStep(step, index)}
        </li>
      ))}
    </ol>
  );
}
