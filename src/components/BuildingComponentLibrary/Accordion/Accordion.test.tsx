import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Accordion from "./Accordion";
import AccordionSection from "./AccordionSection";
import { describe, expect, it } from "vitest";


describe("Accordion Component", () => {
  it("renders Accordion correctly", () => {
    render(
      <Accordion>
        <AccordionSection title="Section 1">
          <p>Content for Section 1</p>
        </AccordionSection>
      </Accordion>
    );

    expect(screen.getByText("Section 1")).toBeInTheDocument();
    expect(screen.queryByText("Content for Section 1")).not.toBeInTheDocument();
  });

  it("toggles section content visibility", async() => {
    render(
      <Accordion>
        <AccordionSection title="Section 1">
          <p>Content for Section 1</p>
        </AccordionSection>
      </Accordion>
    );

    const sectionTitle = screen.getByText("Section 1");

    const user = userEvent.setup();

    await user.click(sectionTitle);
    expect(screen.getByText("Content for Section 1")).toBeInTheDocument();

    await user.click(sectionTitle);
    expect(screen.queryByText("Content for Section 1")).not.toBeInTheDocument();
  });
});