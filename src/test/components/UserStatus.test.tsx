import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import UserStatus from "../../components/ReactTesting/UserStatus";

describe("UserStatus Component", () => {
  it("display a welcome message when an email is provided", () => {
    const email = "test@gmail.com"
    render(<UserStatus email={email} />);

    const welcomeMessage = screen.getByText(/Welcome/i);
    expect(welcomeMessage).toBeInTheDocument();
  });

  it("display the sign up button when no email is provider", () => {
    render(<UserStatus email=""/>)

    const signUpButton = screen.getByText(/Sign Up/i);
    expect(signUpButton).toBeInTheDocument();
  });
});