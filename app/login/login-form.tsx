"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, UserPlus, Mail, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn, signUp } from "@/lib/auth-client";

type Mode = "login" | "register";

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "register") {
        const { error: err } = await signUp.email({
          name: form.name,
          email: form.email,
          password: form.password,
        });
        if (err) {
          setError(err.message || "Gagal mendaftar. Coba lagi.");
          setLoading(false);
          return;
        }
      } else {
        const { error: err } = await signIn.email({
          email: form.email,
          password: form.password,
        });
        if (err) {
          setError(err.message || "Email atau password salah.");
          setLoading(false);
          return;
        }
      }
      router.push("/aspirasi");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setMode((m) => (m === "login" ? "register" : "login"));
    setError("");
    setShowPassword(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-1 w-6 rounded-full bg-primary" />
          <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
            {mode === "login" ? "Portal BPBD" : "Registrasi"}
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {mode === "login" ? "Masuk ke Akun" : "Buat Akun Baru"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {mode === "login"
            ? "Gunakan akun Anda untuk mengakses seluruh layanan."
            : "Lengkapi data berikut untuk mendaftar."}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {mode === "register" && (
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-medium">
              Nama Lengkap
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
              <Input
                id="name"
                placeholder="Masukkan nama lengkap"
                className="pl-10 h-11"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                required
              />
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="email" className="text-xs font-medium">
            Email
          </Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="email"
              type="email"
              placeholder="nama@email.com"
              className="pl-10 h-11"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-xs font-medium">
              Password
            </Label>
            {mode === "login" && (
              <button
                type="button"
                className="text-[11px] text-primary hover:underline underline-offset-2"
              >
                Lupa password?
              </button>
            )}
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Minimal 8 karakter"
              className="pl-10 pr-10 h-11"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              required
              minLength={8}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground transition-colors"
              aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200/60 px-4 py-3">
            <p className="text-xs text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          className="w-full h-11 bg-primary text-white hover:bg-primary/90 font-semibold shadow-sm shadow-primary/20"
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              {mode === "login" ? "Memproses..." : "Mendaftar..."}
            </span>
          ) : mode === "login" ? (
            <span className="flex items-center gap-2">
              <LogIn className="h-4 w-4" />
              Masuk
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Daftar
            </span>
          )}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="flex-1 h-px bg-border" />
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
          atau
        </span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Toggle mode */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          {mode === "login" ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
          <button
            onClick={toggleMode}
            className="text-primary font-semibold hover:underline underline-offset-2"
          >
            {mode === "login" ? "Daftar sekarang" : "Masuk di sini"}
          </button>
        </p>
      </div>
    </div>
  );
}
