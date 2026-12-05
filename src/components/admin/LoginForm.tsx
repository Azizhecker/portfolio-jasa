
"use client";

import { useActionState, useState } from "react";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import { login } from "@/app/admin/login/actions";

export default function LoginForm() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [state, formAction, pending] =
    useActionState(login, {
      error: "",
    });

  return (
    <form
      action={formAction}
      className="space-y-6"
    >
      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
        >
          <AlertCircle
            size={20}
            className="shrink-0"
          />
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="mb-3 block text-sm font-medium"
        >
          Email Administrator
        </label>

        <div className="relative">
          <Mail
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="username"
            placeholder="Masukkan email admin"
            className="w-full rounded-xl border border-white/10 bg-[#080b12] py-4 pl-12 pr-4 text-sm outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-3 block text-sm font-medium"
        >
          Password
        </label>

        <div className="relative">
          <LockKeyhole
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            id="password"
            name="password"
            type={
              showPassword
                ? "text"
                : "password"
            }
            required
            autoComplete="current-password"
            placeholder="Masukkan password"
            className="w-full rounded-xl border border-white/10 bg-[#080b12] py-4 pl-12 pr-12 text-sm outline-none focus:border-indigo-500"
          />

          <button
            type="button"
            aria-label={
              showPassword
                ? "Sembunyikan password"
                : "Tampilkan password"
            }
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-semibold transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <>
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Memproses...
          </>
        ) : (
          <>
            Masuk ke Dashboard
            <ArrowRight size={20} />
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
        <ShieldCheck
          size={16}
          className="text-emerald-400"
        />
        Secure Administrator Access
      </div>
    </form>
  );
}
