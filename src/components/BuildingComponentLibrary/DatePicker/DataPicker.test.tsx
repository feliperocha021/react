import { render, screen } from "@testing-library/react";
import { expect, vi, describe, it } from "vitest";
import DatePicker from "./DatePicker";
import userEvent from "@testing-library/user-event";

describe("DatePicker", () => {
  it("should render correctly with initial date", () => {
    const handleChange = vi.fn();
    render(<DatePicker selectedDate="2025-01-01" onChange={handleChange} />);

    const input = screen.getByDisplayValue("2025-01-01");
    expect(input).toBeInTheDocument();
  });

  it("should call onChange when date is selected", async () => {
    const handleChange = vi.fn();
    render(<DatePicker selectedDate="2025-01-01" onChange={handleChange} />);

    const input = screen.getByDisplayValue("2025-01-01");
    
    const user = userEvent.setup();
    await user.clear(input);
    await user.type(input, "2025-01-02");

    expect(handleChange).toHaveBeenCalledWith("2025-01-02");
  });
});