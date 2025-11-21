"use client";

import AuthWatcher from "@/components/auth/AuthWatcher";

export default function HomePage() {
  return (
    <>
      <AuthWatcher />
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-5xl font-extrabold">Welcome Home</h1>
      </div>
    </>
  );
}
