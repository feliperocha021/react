import type { Meta, StoryObj } from "@storybook/react";
import Accordion from "./Accordion";
import AccordionSection from "./AccordionSection";

const meta: Meta<typeof Accordion> = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
}
export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  args: {
    children: (
      <>
        <AccordionSection title="Section 1">
          <p>Content for Section 1</p>
        </AccordionSection>
        <AccordionSection title="Section 2">
          <p>Content for Section 2</p>
        </AccordionSection>
        <AccordionSection title="Section 3">
          <p>Content for Section 3</p>
        </AccordionSection>
      </>
    )
  }
}

export const Bordered: Story = {
  args: {
    variant: "bordered",
    children: (
      <>
        <AccordionSection title="Section 1">
          <p>Content for Section 1</p>
        </AccordionSection>
        <AccordionSection title="Section 2">
          <p>Content for Section 2</p>
        </AccordionSection>
        <AccordionSection title="Section 3">
          <p>Content for Section 3</p>
        </AccordionSection>
      </>
    )
  }
}