import { describe, expect, it } from "vitest";
import GetByQueries from "../../components/ReactTesting/GetByQueries";
import { render, screen } from "@testing-library/react";

describe("GetByQueries", () => {
  it("should render the component with the correct heading", () => {
    render(<GetByQueries />);
    expect(screen.getByText("MyComponent")).toBeInTheDocument();
  })

  it("should find an input with placeholder", () => {
    render(<GetByQueries />);
    expect(screen.getByPlaceholderText(/enter text/i));
  })

  it("should find an input with placeholder text", () => {
    render(<GetByQueries />);
    expect(screen.getByRole('link', { name: /Visit example/i }))
  })

  it("should find an anchor tag with a specific href", () => {
    render(<GetByQueries />);
    const link = screen.getByRole("link", { name: /Visit Example/i });
    expect(link).toHaveAttribute("href", "https://example.com");
  })

  it("should find a div using data-testid", () => {
    render(<GetByQueries />);
    const customElement = screen.getByTestId("custom-element");
    expect(customElement).toBeInTheDocument();
  })

  it("should find an element by its role", () => {
    render(<GetByQueries />);
    const button = screen.getByRole("button", { name: "submit" });
    expect(button).toBeInTheDocument();
  })
})