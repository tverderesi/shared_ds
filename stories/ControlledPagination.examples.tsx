import { useState } from "react";
import type { StoryObj } from "@storybook/react-vite";
import { Pagination } from "../src/Pagination";

function PageNavigation() {
  const [page, setPage] = useState(1);
  return (
    <Pagination
      page={page} pageCount={3} onPageChange={setPage} label="Results pages"
      previousLabel="Previous page" nextLabel="Next page" position={`Page ${page} of 3`}
    />
  );
}

export const ControlledPagination: StoryObj = { render: () => <PageNavigation /> };
