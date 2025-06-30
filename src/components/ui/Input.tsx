import { Eye, EyeOff } from "lucide-react";
import React, { InputHTMLAttributes, useState } from "react";
import { UseFormRegister } from "react-hook-form";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  register?: UseFormRegister<any>;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, className = "", register, name, type, ...rest }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const baseClasses =
      "px-4 py-2 rounded-xl border shadow-sm focus:outline-none transition-all w-full pr-10 text-gray-800";
    const normalBorder =
      "border-gray-300 focus:ring-2 focus:ring-gray-300 focus:border-gray-300";
    const errorBorder =
      "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500";

    const inputProps = {
      ...rest,
      ...(register && name ? register(name) : {}),
    };

    const isPassword = type === "password";
    const inputType = isPassword ? (showPassword ? "text" : "password") : type;

    return (
      <div className="flex flex-col gap-1 w-full relative">
        {label && (
          <label className="text-sm font-medium text-gray-700" htmlFor={name}>
            {label}
          </label>
        )}

        <div className="relative">
          <input
            id={name}
            name={name}
            ref={ref}
            type={inputType}
            className={`${baseClasses} ${error ? errorBorder : normalBorder} ${className}`}
            {...inputProps}
          />

          {isPassword && (
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <Eye width={20} height={20}/>
              ) : (
                <EyeOff width={20} height={20}/>
              )}
            </span>
          )}
        </div>

        {error && <span className="text-xs text-red-500">{error}</span>}
      </div>
    );
  }
);

InputField.displayName = "InputField";