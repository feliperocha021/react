import MyInput from "./MyInput";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof MyInput> = {
  title: "Inputs/My Input",
  component: MyInput,
};
export default meta;

type Story = StoryObj<typeof MyInput>;

export const SmallInput: Story = {
  args: {
    size: "10rem",
    placeholder: "Enter your name",
  }
}
SmallInput.storyName = "Small Input"

export const MediumInput: Story = {
  args: {
    size: "20rem",
    placeholder: "Enter your name",
  }
}
MediumInput.storyName = "Medium Input"

export const LargeInput: Story = {
  args: {
    size: "40rem",
    placeholder: "Enter your name",
  }
}
LargeInput.storyName = "Large Input"