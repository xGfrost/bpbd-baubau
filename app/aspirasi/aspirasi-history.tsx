"use client";

import { Clock, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { aspirasiHistory } from "@/lib/dummy-data";

const statusConfig = {
  menunggu: {
    label: "Menunggu",
    icon: Clock,
    className: "bg-yellow-100 text-yellow-800 border-0",
  },
  diproses: {
    label: "Diproses",
    icon: Loader2,
    className: "bg-blue-100 text-blue-800 border-0",
  },
  selesai: {
    label: "Selesai",
    icon: CheckCircle2,
    className: "bg-green-100 text-green-800 border-0",
  },
  ditolak: {
    label: "Ditolak",
    icon: XCircle,
    className: "bg-red-100 text-red-800 border-0",
  },
} as const;

export function AspirasiHistory() {
  return (
    <section className="mt-12 pt-10 border-t border-border">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-foreground">
          Riwayat Aspirasi
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Daftar aspirasi yang pernah dikirim beserta status tindak lanjutnya.
        </p>
      </div>

      <div className="space-y-3">
        {aspirasiHistory.map((item) => {
          const status = statusConfig[item.status];
          const StatusIcon = status.icon;

          return (
            <div
              key={item.id}
              className="flex gap-4 rounded-xl border border-border bg-card p-4 sm:p-5 transition-all hover:border-border/80 hover:shadow-sm"
            >
              {/* Timeline dot */}
              <div className="flex flex-col items-center pt-1 shrink-0">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    item.status === "selesai"
                      ? "bg-green-100 text-green-600"
                      : item.status === "diproses"
                        ? "bg-blue-100 text-blue-600"
                        : item.status === "ditolak"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  <StatusIcon className={`h-4 w-4 ${item.status === "diproses" ? "animate-spin" : ""}`} />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono text-muted-foreground">
                    {item.id}
                  </span>
                  <Badge
                    variant="outline"
                    className={`text-[10px] font-semibold uppercase tracking-wider ${status.className}`}
                  >
                    {status.label}
                  </Badge>
                </div>

                <p className="text-sm text-foreground leading-relaxed mb-2">
                  {item.deskripsi}
                </p>

                <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span>Pelapor: {item.nama}</span>
                  <span className="h-1 w-1 rounded-full bg-border" />
                  <span>{item.tanggal}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
