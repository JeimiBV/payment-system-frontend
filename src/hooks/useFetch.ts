import { useEffect, useState, useCallback } from "react";

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: <T>(data: T) => T;
  headers?: HeadersInit;
  skip?: boolean;
}

interface ApiError {
  message?: string;
}

export function useFetch<T>(url: string, options: ApiOptions = {}) {
  const { method = "GET", body, headers, skip = false } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (skip) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
          ...headers,
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
      });

      if (!res.ok) throw new Error("Error en la solicitud");

      const json = await res.json();
      setData(json);
    } catch (err: unknown) {
      const error = err as ApiError;
      setError(error.message ?? "Error desconocido");
    } finally {
      setLoading(false);
    }
  }, [url, method, JSON.stringify(body), JSON.stringify(headers), skip]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
