"use client";

import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { InputField } from "./ui/Input";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { post } from "@/lib/api";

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

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/admin/invitation-letters");
    }
  }, []);

  const onSubmit = async (data: LoginData) => {
    setLoading(true);
    try {
      const result = await post<{ token: string }>(
        "http://localhost:8080/auth/login",
        data,
        false
      );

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
    } finally {
      setLoading(false);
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
        disabled={loading}
        className={`w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-md transition-all ${
          loading ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
        }`}
      >
        {loading && <Loader2 className="animate-spin h-5 w-5" />}
        {loading ? "Iniciando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}
