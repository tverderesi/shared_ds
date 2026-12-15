import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "../src/Stepper";

const meta = { title: "Components/Stepper", component: Stepper } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const StepProgress: Story = {
  render: () => (
    <Stepper
      steps={["Contact", "Review", "Finish"]} currentStep="Review" label="Setup steps"
      renderStep={(step, index) => `${index + 1}. ${step}`}
    />
  ),
};
