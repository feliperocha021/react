import { describe, expect, it } from "vitest";
import FindingElementsByRole from "../../components/ReactTesting/FindingElementsByRole";
import { render, screen } from "@testing-library/react";

describe("FindingElementsByRole Component", () => {
  it("should query the link element", () => {
    render(<FindingElementsByRole />)
    expect(screen.getByRole("link", { name: /link/i })).toBeInTheDocument();
  })

  it("should query the button element", () => {
    render(<FindingElementsByRole />)
    expect(screen.getByRole("button", { name: /button/i })).toBeInTheDocument();
  })

  it("should query the h1 element", () => {
    render(<FindingElementsByRole />)
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  })

  it("should query the footer element", () => {
    render(<FindingElementsByRole />)
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  })

  it("should query the header element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
   
  });

  it("should query the img element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("should query the checkbox element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("should query the number input element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
  });

  it("should query the radio element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("radio")).toBeInTheDocument();
  });

  it("should query the text input element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("should query the list element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("should query the listitem element", () => {
    render(<FindingElementsByRole />);
    expect(screen.getByRole("listitem")).toBeInTheDocument();
  });
})