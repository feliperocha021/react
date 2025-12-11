import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Button from "../../components/ReactTesting/Button";

describe("Button component", () => {
  it("Render the text correctly", () => {
    render(<Button label="Clique aqui" />);
    expect(screen.getByText("Clique aqui")).toBeInTheDocument();
  })
})