import LoginForm from '@/components/LoginForm';
import React from 'react'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Iniciar Sesión</h1>
        <LoginForm />
      </div>
    </div>
  );
}