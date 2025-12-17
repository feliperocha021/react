import MyInput from "./MyInput";
import Button from "./Button/Button";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Combo/Input and Button",
};
export default meta;

type Story = StoryObj;

export const Combo: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <MyInput size="40rem" placeholder="Enter whatever" />
      <Button color="blue" label="Primary" onClick={() => alert("Clicked")} />
    </div>
  ),
};
