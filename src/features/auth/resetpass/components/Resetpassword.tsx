/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ZodError } from "zod";
import { toast } from "react-hot-toast";
import {
  useResetPassword,
  resetPasswordSchema,
} from "@/hooks/useResetPassword";

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  type ResetPasswordFormValues = (typeof resetPasswordSchema)["_input"];
  const [errors, setErrors] = useState<
    Partial<Record<keyof ResetPasswordFormValues, string>>
  >({});

  const { mutate: resetPassword, isPending } = useResetPassword();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      resetPasswordSchema.parse({ password, confirmPassword });

      if (!token) {
        toast.error("Invalid or missing token");
        return;
      }

      resetPassword({ password, token });
    } catch (err) {
      if (err instanceof ZodError) {
        const fieldErrors: Partial<
          Record<keyof ResetPasswordFormValues, string>
        > = {};
        err.issues.forEach((issue) => {
          const field = issue.path[0] as
            | keyof ResetPasswordFormValues
            | undefined;
          if (field) fieldErrors[field] = issue.message;
        });
        setErrors(fieldErrors);

        if (err.issues[0]) toast.error(err.issues[0].message);
      } else {
        console.error(err);
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg flex flex-col gap-6"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Reset Password
        </h1>

        <div className="flex flex-col">
          <Label className="mb-2">New Password</Label>
          <Input
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isPending}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="mt-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
          disabled={isPending}
        >
          {isPending ? "Resetting..." : "Reset Password"}
        </Button>
      </form>
    </div>
  );
}
