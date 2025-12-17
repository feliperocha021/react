import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";
import { FaHome } from "react-icons/fa";

const meta: Meta<typeof Button> = {
  title: "Button",
  component: Button,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    label: "Primary",
    primary: true,
    icon: <FaHome />,
    iconPosition: "left",
    onClick: () => alert("Primary clicked"),
  },
};
Primary.storyName = "Primary Button";

export const Secondary: Story = {
  args: {
    label: "Secondary",
    primary: false,
    onClick: () => alert("Secondary clicked"),
  },
};
Secondary.storyName = "Secondary Button";

export const Danger: Story = {
  args: {
    label: "Danger",
    color: "red",
    onClick: () => alert("Danger clicked"),
  },
};
Danger.storyName = "Danger Button";
