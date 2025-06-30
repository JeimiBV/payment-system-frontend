"use client";

import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { InputField } from "./ui/Input";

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
        navigate("/admin/invitation-letters");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      console.error(err);
      navigate("/login");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <InputField
        label="Usuario"
        name="username"
        register={register}
        error={errors.username?.message}
        placeholder="Ingresa tu usuario"
      />

      <InputField
        label="Contraseña"
        name="password"
        type="password"
        register={register}
        error={errors.password?.message}
        placeholder="••••••"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
      >
        Iniciar sesión
      </button>
    </form>
  );
}
