import { useEffect, useState } from "react";

interface DataFetcherProps<T> {
  url: string;
  render: (
    data: T | null,
    isLoading: boolean,
    error: string | null
  ) => React.ReactNode
}

const DataFetcher = <T,>({ url, render }: DataFetcherProps<T>) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        const result = await response.json();
        setData(result);
        setIsLoading(false);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
          setIsLoading(false);
        }
      }
    }
    fetchData();
    return () => controller.abort();
  }, [url]);

  return render(data, isLoading, error)
}

export default DataFetcher