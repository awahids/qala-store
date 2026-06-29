"use client";

import Link from "next/link";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/client";
import { CheckIcon } from "@/components/icons";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "ok"; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    const sb = getBrowserClient();
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMsg({ type: "ok", text: "Berhasil masuk! Mengalihkan…" });
        setTimeout(() => (window.location.href = "/"), 800);
      } else {
        const { error } = await sb.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } },
        });
        if (error) throw error;
        setMsg({
          type: "ok",
          text: "Akun dibuat! Cek email kamu untuk verifikasi.",
        });
      }
    } catch (err: any) {
      setMsg({ type: "error", text: err.message ?? "Terjadi kesalahan." });
    } finally {
      setLoading(false);
    }
  }

  async function google() {
    const sb = getBrowserClient();
    await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: typeof window !== "undefined" ? window.location.origin : undefined },
    });
  }

  return (
    <div className="container-px py-12">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-neutral-100 shadow-card md:grid-cols-2">
        {/* Brand panel */}
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-navy to-brand-600 p-10 text-white md:flex">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 font-display text-lg font-bold">
              Q
            </span>
            <span className="font-display text-xl font-bold">Qala Store</span>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">
              Belanja kebutuhan kafe jadi lebih mudah.
            </h2>
            <p className="mt-3 text-brand-50/90">
              Masuk untuk checkout lebih cepat, lacak pesanan, dan dapatkan harga
              khusus member.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-brand-50/90">
              <li className="flex items-center gap-2"><CheckIcon width={16} height={16} /> Riwayat &amp; lacak pesanan</li>
              <li className="flex items-center gap-2"><CheckIcon width={16} height={16} /> Voucher &amp; promo eksklusif</li>
              <li className="flex items-center gap-2"><CheckIcon width={16} height={16} /> Checkout sekali klik</li>
            </ul>
          </div>
          <p className="text-xs text-brand-50/70">© {new Date().getFullYear()} Qala Store</p>
        </div>

        {/* Form */}
        <div className="bg-white p-8 sm:p-10">
          <h1 className="font-display text-2xl font-bold text-ink">
            {mode === "login" ? "Masuk ke akun" : "Buat akun baru"}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {mode === "login" ? "Belum punya akun? " : "Sudah punya akun? "}
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="font-semibold text-brand-600 hover:underline"
            >
              {mode === "login" ? "Daftar di sini" : "Masuk di sini"}
            </button>
          </p>

          <button
            onClick={google}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-full border border-neutral-200 py-2.5 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-50"
          >
            <GoogleMark /> Lanjutkan dengan Google
          </button>

          <div className="my-5 flex items-center gap-3 text-xs text-neutral-400">
            <span className="h-px flex-1 bg-neutral-200" />
            atau gunakan email
            <span className="h-px flex-1 bg-neutral-200" />
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "register" && (
              <Field label="Nama lengkap">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="input"
                  placeholder="Nama kamu"
                />
              </Field>
            )}
            <Field label="Email">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input"
                placeholder="nama@email.com"
              />
            </Field>
            <Field label="Kata sandi">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="input"
                placeholder="••••••••"
              />
            </Field>

            {mode === "login" && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-neutral-600">
                  <input type="checkbox" className="rounded border-neutral-300" /> Ingat saya
                </label>
                <Link href="#" className="font-medium text-brand-600 hover:underline">
                  Lupa kata sandi?
                </Link>
              </div>
            )}

            {msg && (
              <p
                className={`rounded-lg px-3 py-2 text-sm ${
                  msg.type === "error"
                    ? "bg-rose-50 text-rose-600"
                    : "bg-green-50 text-green-700"
                }`}
              >
                {msg.text}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? "Memproses…" : mode === "login" ? "Masuk" : "Daftar"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-neutral-400">
            Dengan melanjutkan, kamu setuju dengan Syarat &amp; Ketentuan dan
            Kebijakan Privasi Qala Store.
          </p>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.7rem;
          border: 1px solid #e5e5e5;
          padding: 0.65rem 0.9rem;
          font-size: 0.875rem;
          outline: none;
          transition: border-color .15s;
        }
        .input:focus { border-color: #14a7a0; }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-neutral-700">{label}</span>
      {children}
    </label>
  );
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.46 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}
