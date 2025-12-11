import axios from "axios";
import React from "react";
import { useEffect, useState } from "react";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface TodoListComponentProps {
  children: React.ReactNode;
  todoId: number
}

interface ChildComponentProps {
  todos: Todo | null;
}

const TodoListComponent = ({ children , todoId}: TodoListComponentProps) => {
  const [todos, setTodos] = useState<Todo | null>(null);

  useEffect(() => {
    try {
      const fetchData = async () => {
        const response = await axios.get<Todo>(
          `https://jsonplaceholder.typicode.com/todos/${todoId}`
        );
        setTodos(response.data);
      }
      fetchData();
    } catch (error) {
      console.error("ERROR:", error)
    }
  }, [todoId])

  return (
    <div>{
      React.Children.map(children, (child) => {
        if (React.isValidElement<ChildComponentProps>(child)) {
          return React.cloneElement(child, { todos });
        }
        return child;
      })
    }</div>
  )
}

export default TodoListComponent