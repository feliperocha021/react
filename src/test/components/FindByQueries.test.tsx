import { describe, expect, it } from "vitest";
import FindByQueries from "../../components/ReactTesting/findByQueries";
import { render, screen } from "@testing-library/react";

describe("FindByQueries Component", () => {
  it("Finds an element by it's text content", async () => {
    render(<FindByQueries />);
    const headingElement = await screen.findByText(/findBy Queries Test/i);
    expect(headingElement).toBeInTheDocument();
  });

  it("Finds an element by its arial-label", async () =>  {
    render(<FindByQueries />);
    const buttonElement = await screen.findByLabelText(/click-me/i);
    expect(buttonElement).toBeInTheDocument();
  });

  it("Finds an element by its placeholder text", async () => {
    render(<FindByQueries />);
    const inputsElement = await screen.findByPlaceholderText(/Enter text here/i);
    expect(inputsElement).toBeInTheDocument();
  });

  it("Finds an element by its alt text", async () => {
    render(<FindByQueries />);
    const imageElement = await screen.findByAltText(/test-image/i);
    expect(imageElement).toBeInTheDocument();
  });

  it("Finds an element by its defaultValue", async () => {
    render(<FindByQueries />);
    const inputElment = await screen.findByDisplayValue(/This is a test input/i);
    expect(inputElment).toBeInTheDocument();
  });

  it("Finds an element by its data-testid", async () => {
    render(<FindByQueries />);
    const testElement = await screen.findByTestId(/test-element/i);
    expect(testElement).toBeInTheDocument();
  });

  it("Finds an element by its htmlFor", async () => {
    render(<FindByQueries />);
    const labelElement = await screen.findByLabelText(/test input label/i);
    expect(labelElement).toBeInTheDocument();
  });  
});