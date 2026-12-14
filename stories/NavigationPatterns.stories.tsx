import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination } from "../src/Pagination";
import { Stepper } from "../src/Stepper";

const meta = { title: "Components/Navigation patterns", tags: ["autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function PageNavigation() {
  const [page, setPage] = useState(1);
  return (
    <Pagination
      page={page} pageCount={3} onPageChange={setPage} label="Results pages"
      previousLabel="Previous page" nextLabel="Next page" position={`Page ${page} of 3`}
    />
  );
}

export const ControlledPagination: Story = { render: () => <PageNavigation /> };
export const StepProgress: Story = {
  render: () => (
    <Stepper
      steps={["Contact", "Review", "Finish"]} currentStep="Review" label="Setup steps"
      renderStep={(step, index) => `${index + 1}. ${step}`}
    />
  ),
};
