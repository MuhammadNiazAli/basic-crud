
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema } from "@/features/auth/validation";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { useLogin } from "@/hooks/useLogin"; 

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginFormValues, string>>
  >({});

  const { mutate: login, isPending } = useLogin(); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrors({});

    const result = loginSchema.safeParse({
      email,
      password,
    });

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof LoginFormValues, string>> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof LoginFormValues | undefined;
        if (!field) return;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);

      if (result.error.issues[0]) {
        toast.error(result.error.issues[0].message);
      }

      return;
    }

   
    login({
      email: result.data.email.trim(),
      password: result.data.password,
    });
  };

  const clearFieldError = (field: keyof LoginFormValues) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg flex flex-col gap-6"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Login
        </h1>

        <div className="flex flex-col">
          <Label className="mb-2">Email</Label>
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            disabled={isPending}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div className="flex flex-col">
          <Label className="mb-2">Password</Label>
          <Input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearFieldError("password");
            }}
            disabled={isPending}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        <Button
          type="submit"
          className="mt-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
          disabled={isPending}
        >
          {isPending ? "Logging in..." : "Login"}
        </Button>

        <div className="text-center mt-4">
          <Link
            href="/forgot-password"
            className="text-blue-600 hover:underline font-medium text-sm"
          >
            Forgot Password?
          </Link>
        </div>
      </form>
    </div>
  );
}
