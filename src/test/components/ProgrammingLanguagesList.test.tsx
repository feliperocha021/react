import { describe, expect, it } from "vitest";
import ProgrammingLanguagesList from "../../components/ReactTesting/ProgrammingLanguagesList";
import { render, screen } from "@testing-library/react";

describe("ProgrammingLanguagesList Component", () => {
  it("should render a list of programing languages", () => {
    const languages = ["Javascript", "Typescript", "Python", "C"];
    render(<ProgrammingLanguagesList languages={languages} />);

    languages.forEach((language) => {
      expect(screen.getByText(language)).toBeInTheDocument();
    })
  })

  it("should render a message when list is empty", () => {
    render(<ProgrammingLanguagesList languages={[]} />);

    expect(screen.getByText(/No Programming/i)).toBeInTheDocument();
  })
})