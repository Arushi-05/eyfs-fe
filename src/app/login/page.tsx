"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLogin, useAuth } from "@/src/hooks/useLogin";

function getLoginErrorMessage(error: unknown): string {
  const err = error as { response?: { status?: number; data?: { message?: string } }; message?: string };
  if (err?.response?.status === 401) return "Invalid email or password";
  if (err?.response?.status === 404) return "Login endpoint not found – check backend routes";
  if (err?.message?.includes("Network") || err?.message?.includes("ERR_")) return "Cannot reach server – is the backend running at localhost:4000?";
  return err?.response?.data?.message || err?.message || "Invalid credentials";
}

export default function LoginPage() {
  const router = useRouter();
  const { isLoggedIn, isLoading } = useAuth();
  const { mutate, isPending, error } = useLogin();

  useEffect(() => {
    if (!isLoading && isLoggedIn) {
      router.replace("/");
    }
  }, [isLoading, isLoggedIn, router]);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    mutate(
      { email, password },
      {
        onSuccess: () => {
          router.push("/"); 
        },
      }
    );
  }

  if (isLoading || isLoggedIn) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        <span className="text-gray-500">Loading...</span>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-neutral-900 p-6 rounded-xl space-y-4"
      >
        <h1 className="text-xl font-semibold text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 rounded bg-neutral-800"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 rounded bg-neutral-800"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-green-600 hover:bg-green-700 p-2 rounded"
        >
          {isPending ? "Logging in..." : "Login"}
        </button>

        {error && (
          <p className="text-red-400 text-sm text-center">
            {getLoginErrorMessage(error)}
          </p>
        )}
      </form>
    </main>
  );
}
