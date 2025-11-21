
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "react-hot-toast";
import { z } from "zod";
import { registerSchema } from "@/features/auth/validation";
import { useRegister } from "@/hooks/useRegister"; 

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormValues, string>>>({});

  const { mutate: register, isPending } = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = registerSchema.safeParse({
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    });

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof RegisterFormValues, string>> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof RegisterFormValues | undefined;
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

 
    register({
      firstName: result.data.firstName.trim(),
      lastName: result.data.lastName.trim(),
      email: result.data.email.trim(),
      password: result.data.password,
    });
  };

  const clearFieldError = (field: keyof RegisterFormValues) => {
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
          Register
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <Label className="mb-2">First Name</Label>
            <Input
              placeholder="Enter your first name"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                clearFieldError("firstName");
              }}
              disabled={isPending}
            />
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
            )}
          </div>

          <div className="flex flex-col">
            <Label className="mb-2">Last Name</Label>
            <Input
              placeholder="Enter your last name"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                clearFieldError("lastName");
              }}
              disabled={isPending}
            />
            {errors.lastName && (
              <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
            )}
          </div>
        </div>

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

        <div className="flex flex-col">
          <Label className="mb-2">Confirm Password</Label>
          <Input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              clearFieldError("confirmPassword");
            }}
            disabled={isPending}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
          )}
        </div>

        <Button
          type="submit"
          className="mt-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
          disabled={isPending}
        >
          {isPending ? "Registering..." : "Register"}
        </Button>

        <div className="text-center mt-4">
          <span className="text-gray-600 mr-1">Already have an account?</span>
          <Link
            href="/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Login
          </Link>
        </div>
      </form>
    </div>
  );
}
