
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordSchema } from "@/features/auth/validation";
import { z } from "zod";
import { useForgotPassword } from "@/hooks/useForgotPassword"; 

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof ForgotPasswordFormValues, string>>>({});

  const { mutate: forgotPassword, isPending } = useForgotPassword(); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = forgotPasswordSchema.safeParse({ email });

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ForgotPasswordFormValues, string>> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ForgotPasswordFormValues | undefined;
        if (!field) return;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);

      if (result.error.issues[0]) {
        return; 
      }

      return;
    }

   
    forgotPassword({
      email: result.data.email.trim(),
    });

   
    setEmail("");
  };

  const clearFieldError = (field: keyof ForgotPasswordFormValues) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg flex flex-col gap-6"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">Forgot Password</h1>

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
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <Button
          type="submit"
          className="mt-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
          disabled={isPending}
        >
          {isPending ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
    </div>
  );
}
