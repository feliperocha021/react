import { useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const fetchTodos = async (page: number): Promise<Todo[]> => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=10`
  );
  if (!response.ok) throw new Error("Network response was not ok");
  return response.json();
};

const InfiniteQueries = () => {
  const {
    data,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery<Todo[], Error, Todo[], ["todos"], number>({
    queryKey: ["todos"],
    // Define o tipo do pageParam como number e o valor inicial
    initialPageParam: 1,
    // O queryFn agora recebe o contexto e passa o pageParam (number) para o fetch
    queryFn: ({ pageParam }) => fetchTodos(pageParam),
    getNextPageParam: (lastPage, pages) => {
      // Se vieram 10 itens, há próxima página; senão, chegou ao fim
      return lastPage.length === 10 ? pages.length + 1 : undefined;
    },
  });

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 1.0,
      }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => {
      if (loadMoreRef.current) {
        observer.unobserve(loadMoreRef.current);
      }
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>An error occurred: {error.message}</div>;

  return (
    <div>
      <h1>Todos</h1>
      <div>
        {data?.pages.map((page, index) => (
          <div key={index}>
            {page.map((todo: Todo) => (
              <pre key={todo.id}>{JSON.stringify(todo, null, 2)}</pre>
            ))}
          </div>
        ))}
      </div>
      <div ref={loadMoreRef} style={{ height: "1px" }}>
        {isFetchingNextPage && <div>Loading more...</div>}
      </div>
    </div>
  );
};

export default InfiniteQueries;
