import type { Meta, StoryObj } from "@storybook/react";
import Card from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags:["autodocs"]
}
export default meta;

type Story = StoryObj<typeof Card>

export const Small: Story = {
  args: {
    size: "small",
    shadow: "sm",
    border: "solid",
    children: <div>Small Card Content</div>
  }
}

export const Medium: Story = {
  args: {
    size: "medium",
    shadow: "md",
    border: "rounded",
    children: 
      <div>
        <h2 className="font-semibold text-lg">Card Title</h2>
        <p className="text-sm">Some content inside the card</p>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Distinctio architecto perspiciatis molestias eaque, tenetur dolorum ad ut blanditiis dolores tempora inventore facilis ea dicta repellendus ullam minima dignissimos deleniti nihil!</p>
      </div>
  }
}