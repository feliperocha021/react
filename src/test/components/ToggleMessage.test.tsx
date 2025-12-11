import { describe, expect, it } from "vitest";
import ToggleMessage from "../../components/ReactTesting/ToggleMessage";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("ToggleMessage Component", () => {
  it("should toggle the message visibility when button is clicked", async () => {
    render(<ToggleMessage />);
    const button = screen.getByRole("button", { name: /Toggle Message/i });
    expect(screen.queryByText(/this message is visible/i)).toBeNull();

    const user = userEvent.setup();
    await user.click(button);
    expect(screen.queryByText(/this message is visible/i)).toBeInTheDocument();

    await user.click(button);
    expect(screen.queryByText(/this message is visible/i)).toBeNull();
  })
})