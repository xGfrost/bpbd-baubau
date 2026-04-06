import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Shield, Phone, FileText, MapPin } from "lucide-react";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke portal BPBD Kota Baubau untuk mengakses layanan aspirasi dan fitur lainnya.",
};

const features = [
  { icon: Shield, text: "Kirim aspirasi & laporan bencana" },
  { icon: FileText, text: "Akses dokumen & SOP resmi" },
  { icon: MapPin, text: "Pantau arsip bencana di peta" },
  { icon: Phone, text: "Kontak darurat 24 jam" },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh">
      {/* Left — hero panel */}
      <div className="relative hidden lg:flex lg:w-[55%] xl:w-[60%] flex-col justify-between overflow-hidden bg-secondary">
        {/* Background image */}
        <Image
          src="https://picsum.photos/seed/bpbd-login/1600/1200"
          alt="BPBD Kota Baubau"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/95 via-secondary/80 to-secondary/50" />

        {/* Content over image */}
        <div className="relative z-10 flex flex-col justify-between h-full p-10 xl:p-14">
          {/* Top — Logo */}
          <Link href="/" className="flex items-center gap-3 group w-fit">
            <Image
              src="/logo-bpbd.avif"
              alt="Logo BPBD"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <div>
              <p className="text-sm font-extrabold text-white tracking-tight leading-none">
                BPBD
              </p>
              <p className="text-[10px] font-medium text-white/60 tracking-widest uppercase mt-0.5">
                Kota Baubau
              </p>
            </div>
          </Link>

          {/* Middle — Hero text */}
          <div className="max-w-lg space-y-6">
            <h2 className="text-3xl xl:text-4xl font-bold text-white leading-[1.15] tracking-tight">
              Portal Kesiapsiagaan
              <span className="block text-primary mt-1">Bencana Daerah</span>
            </h2>
            <p className="text-sm text-white/60 leading-relaxed max-w-md">
              Sistem informasi terpadu untuk pelaporan, pemantauan, dan
              kesiapsiagaan bencana di Kota Baubau, Sulawesi Tenggara.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {features.map((f) => (
                <div key={f.text} className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <f.icon className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <span className="text-xs text-white/70 leading-snug">
                    {f.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom — footer */}
          <p className="text-[11px] text-white/30">
            &copy; {new Date().getFullYear()} BPBD Kota Baubau. Seluruh hak
            dilindungi.
          </p>
        </div>
      </div>

      {/* Right — form panel */}
      <div className="flex flex-1 flex-col bg-background">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between p-4 lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo-bpbd.avif"
              alt="Logo BPBD"
              width={32}
              height={32}
            />
            <span className="text-sm font-bold text-foreground">BPBD</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda
          </Link>
        </div>

        {/* Centered form area */}
        <div className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10">
          <div className="w-full max-w-sm">
            {/* Desktop back link */}
            <Link
              href="/"
              className="hidden lg:inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mb-10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Beranda
            </Link>

            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
