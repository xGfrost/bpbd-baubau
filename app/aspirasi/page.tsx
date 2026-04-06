import type { Metadata } from "next";
import { Shield, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AspirasiForm } from "./aspirasi-form";
import { AspirasiHistory } from "./aspirasi-history";
import { LoginGate } from "./login-gate";

export const metadata: Metadata = {
  title: "Aspirasi Masyarakat",
  description:
    "Sampaikan laporan, masukan, atau aspirasi terkait kebencanaan di Kota Baubau kepada BPBD.",
};

export default function AspirasiPage() {
  return (
    <LoginGate>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
            Layanan Masyarakat
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Aspirasi Masyarakat
          </h1>
          <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-2xl">
            Sampaikan laporan atau masukan Anda terkait kebencanaan di Kota
            Baubau. Setiap laporan akan ditindaklanjuti oleh tim BPBD.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
          {/* Form */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <AspirasiForm />
              </CardContent>
            </Card>

            {/* History */}
            <AspirasiHistory />
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <Card className="border-0 bg-secondary text-secondary-foreground">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold">Informasi Penting</h3>
                <ul className="space-y-3 text-sm text-secondary-foreground/80">
                  <li className="flex items-start gap-3">
                    <Shield className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>
                      Data pelapor dijamin kerahasiaannya sesuai regulasi yang
                      berlaku.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>
                      Laporan akan diproses dalam waktu maksimal 3x24 jam kerja.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>
                      Anda akan menerima konfirmasi melalui kontak yang
                      dicantumkan.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 space-y-3">
                <h3 className="font-semibold text-sm">Kontak Langsung</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    <span className="font-medium text-foreground">
                      Telepon:
                    </span>{" "}
                    0402-2821110
                  </p>
                  <p>
                    <span className="font-medium text-foreground">Email:</span>{" "}
                    bpbd@baubaukota.go.id
                  </p>
                  <p>
                    <span className="font-medium text-foreground">
                      Jam Layanan:
                    </span>{" "}
                    Senin–Jumat, 08.00–16.00 WITA
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </LoginGate>
  );
}
