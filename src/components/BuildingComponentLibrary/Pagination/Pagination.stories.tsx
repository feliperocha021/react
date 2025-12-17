import type { Meta, StoryObj } from "@storybook/react";
import Pagination from "./Pagination"
import { useArgs } from "storybook/internal/preview-api";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Pagination>;

const Template = (args) => {
  const [{ currentPage }, updateArgs] = useArgs();

  return (
    <Pagination
      {...args}
      currentPage={currentPage}
      onPageChange={(page) => updateArgs({ currentPage: page })}
    />
  );
};
export const Default: Story = {
  render: Template,
  args: {
    currentPage: 1,
    totalPages: 5,
    size: "medium",
    variant: "default",
  },
};

export const Primary: Story = {
  render: Template,
  args: {
    currentPage: 1,
    totalPages: 5,
    size: "medium",
    variant: "primary",
  },
};

export const Small: Story = {
  render: Template,
  args: {
    currentPage: 1,
    totalPages: 5,
    size: "small",
    variant: "default",
  },
};

export const Large: Story = {
  render: Template,
  args: {
    currentPage: 1,
    totalPages: 5,
    size: "large",
    variant: "default",
  },
};

export const Disabled: Story = {
  render: Template,
  args: {
    currentPage: 1,
    totalPages: 5,
    size: "medium",
    variant: "default",
    disabled: true,
  },
};