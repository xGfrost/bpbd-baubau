"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { Shield, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";

interface LoginGateProps {
  children: ReactNode;
}

export function LoginGate({ children }: LoginGateProps) {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-lg py-16 flex justify-center">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </div>
    );
  }

  if (session) {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg py-16 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Shield className="h-8 w-8" />
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Login Diperlukan
        </h1>

        <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
          Anda perlu masuk terlebih dahulu untuk mengirim aspirasi dan melihat
          riwayat laporan Anda.
        </p>

        <Link href="/login">
          <Button className="mt-8 bg-primary text-white hover:bg-primary/90 px-8">
            <LogIn className="h-4 w-4 mr-2" />
            Masuk
          </Button>
        </Link>

        <p className="mt-4 text-xs text-muted-foreground">
          Belum punya akun?{" "}
          <Link
            href="/login"
            className="text-primary font-medium hover:underline"
          >
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
