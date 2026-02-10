"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLogin } from "@/src/hooks/useLogin";

export default function LoginPage() {
  const router = useRouter();
  const { mutate, isPending, error } = useLogin();
  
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
            Invalid credentials
          </p>
        )}
      </form>
    </main>
  );
}
