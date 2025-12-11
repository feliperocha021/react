import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import TodoList from "../../components/ReactTesting/TodoList";

describe("TodoList Component", () => {
  beforeEach(() => {
    render(<TodoList />);
  })

  it("renders TodoList with an input and a button", () => {
    expect(screen.getByPlaceholderText("Enter new todo")).toBeInTheDocument();
    expect(screen.getByText(/add todo/i)).toBeInTheDocument();
  });

  it("should add a todo item", async () => {
    const input = screen.getByPlaceholderText("Enter new todo");
    const button = screen.getByText("Add Todo");

    const user = userEvent.setup();
    await user.type(input, "New Todo")
    await user.click(button);
    
    expect(screen.getByText("New Todo")).toBeInTheDocument();
  });

  it("should mark a todo as completed", async () => {
    const input = screen.getByPlaceholderText("Enter new todo");
    const button = screen.getByText("Add Todo");

    const user = userEvent.setup();
    await user.type(input, "New Todo");
    await user.click(button);

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();
    
    await user.click(checkbox);

    expect(checkbox).toBeChecked(); 
  });

  it("should deletes a todo item", async () => {
    const input = screen.getByPlaceholderText("Enter new todo");
    const addButton = screen.getByText("Add Todo");

    const user = userEvent.setup();
    await user.type(input, "My Todo");
    await user.click(addButton);

    const todoItem = screen.getByText("My Todo");
    const deleteButton = screen.getByText("Delete");

    expect(todoItem).toBeInTheDocument();
    await user.click(deleteButton);

    await waitFor(() => {
      expect(screen.queryByText("My Todo")).toBeNull();
    })
  })
});