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

export async function post<T>(url: string, data: unknown): Promise<T> {
  const token = localStorage.getItem("token");

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Error en la solicitud");
  return res.json();
}

export async function del<T>(url: string): Promise<T> {
  const token = localStorage.getItem("token");

  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) throw new Error("Error en la solicitud");
  return res.json();
}
