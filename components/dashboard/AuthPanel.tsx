"use client";

import { FormEvent, useState } from "react";
import { LogOut, User, Lock, Mail } from "lucide-react";
import { apiPost } from "@/lib/firebase/client";

interface AuthUser {
  id: string;
  email: string;
}

interface AuthPanelProps {
  user: AuthUser | null;
  onAuthChange: (user: AuthUser | null, token: string | null) => void;
}

export default function AuthPanel({ user, onAuthChange }: AuthPanelProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setBusy(true);

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const result = await apiPost(endpoint, { email, password });
      onAuthChange(result.user, result.token);
      localStorage.setItem("auth_token", result.token);
      setEmail("");
      setPassword("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Authentication failed";
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem("auth_token");
    onAuthChange(null, null);
  };

  if (user) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 ring-2 ring-neutral-200">
            <User size={16} className="text-neutral-600" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-widest text-emerald-600">● Authenticated</p>
            <p className="mt-0.5 truncate text-xs text-neutral-600">{user.email}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 px-3 py-2 text-[11px] font-medium text-neutral-500 transition hover:border-red-300 hover:text-red-600"
        >
          <LogOut size={12} />
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
          Operator Login
        </p>
        <button
          onClick={() => setIsRegister((value) => !value)}
          className="text-[10px] text-neutral-500 transition hover:text-neutral-900"
        >
          {isRegister ? "Sign In" : "Create Account"}
        </button>
      </div>
      <form className="space-y-2" onSubmit={handleSubmit}>
        <div className="relative">
          <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-300" />
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            required
            placeholder="Email"
            className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-3 text-xs text-neutral-700 outline-none placeholder:text-neutral-300 transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-100"
          />
        </div>
        <div className="relative">
          <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-300" />
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            minLength={6}
            required
            placeholder="Password"
            className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-3 text-xs text-neutral-700 outline-none placeholder:text-neutral-300 transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-100"
          />
        </div>
        {error ? (
          <p className="rounded-md bg-red-50 px-2 py-1 text-[10px] text-red-600">{error}</p>
        ) : null}
        <button
          disabled={busy}
          type="submit"
          className="w-full rounded-full bg-neutral-900 px-3 py-2.5 text-[11px] font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? "Processing…" : isRegister ? "Create Account" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
