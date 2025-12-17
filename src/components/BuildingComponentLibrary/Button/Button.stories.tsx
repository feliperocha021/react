import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
};
export default meta

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    intent: "primary",
    size: "medium",
    children: "Primary Button"
  },
};

export const Secondary: Story = {
  args: {
    intent: "secondary",
    size: "medium",
    children: "Secondary Button",
    className: "shadow-lg border border-black"
  }
}