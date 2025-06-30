export async function get<T>(url: string): Promise<T> {
  const token = localStorage.getItem("token");

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) throw new Error("Error en la solicitud");
  return res.json();
}

export async function post<T>(
  url: string,
  data: unknown,
  useAuth: boolean = true
): Promise<T> {
  const token = localStorage.getItem("token");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(useAuth && token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Error en la solicitud");
  return res.json();
}

export async function del<T>(url: string): Promise<T | null> {
  const token = localStorage.getItem("token");

  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Error en la solicitud");
  }

  if (res.status === 204) {
    return null;
  }

  const text = await res.text();
  return text ? (JSON.parse(text) as T) : null;
}
