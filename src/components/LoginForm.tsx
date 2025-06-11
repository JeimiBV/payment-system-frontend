"use client";

import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type LoginData = {
  username: string;
  password: string;
};

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>();
  const navigate = useRouter().push;

  const onSubmit = async (data: LoginData) => {
    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Error al iniciar sesión");
      }

      const result = await res.json();
      localStorage.setItem("token", result.token);

      const decodedToken = jwtDecode<{ role: string }>(result.token);

      if (decodedToken.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      console.error(err);
      navigate("/login")
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="username" className="block text-sm font-medium">
          Usuario
        </label>
        <input
          id="username"
          {...register("username", { required: "El usuario es requerido" })}
          className="w-full px-3 py-2 border rounded-md"
        />
        {errors.username && (
          <p className="text-sm text-red-600">{errors.username.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Contraseña
        </label>
        <input
          id="password"
          type="password"
          {...register("password", { required: "La contraseña es requerida" })}
          className="w-full px-3 py-2 border rounded-md"
        />
        {errors.password && (
          <p className="text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
      >
        Iniciar sesión
      </button>
    </form>
  );
}
