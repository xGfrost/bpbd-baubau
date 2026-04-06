import type { Metadata } from "next";
import { FileText, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { arsipDocuments } from "@/lib/dummy-data";
import { DisasterMap } from "./disaster-map";

export const metadata: Metadata = {
  title: "Arsip Bencana",
  description:
    "Data historis dan kronologis kejadian bencana di Kota Baubau. Transparansi informasi untuk masyarakat dan peneliti.",
};

export default async function ArsipPage(props: {
  searchParams: Promise<{ tahun?: string }>;
}) {
  const searchParams = await props.searchParams;
  const activeTahun = searchParams.tahun || "semua";

  const filteredDocs =
    activeTahun !== "semua"
      ? arsipDocuments.filter((d) => d.tahun === activeTahun)
      : arsipDocuments;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Data Historis
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Arsip Bencana
        </h1>
        <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-2xl">
          Kronologis kejadian bencana di Kota Baubau. Transparansi data untuk
          masyarakat, akademisi, dan pengambil kebijakan.
        </p>
      </div>

      {/* Map Visualization */}
      <section className="mb-14">
        <div className="flex items-center gap-2 mb-5">
          <div className="h-4 w-1 rounded-full bg-primary" />
          <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
            Peta Sebaran Bencana
          </h2>
        </div>
        <DisasterMap />
      </section>

      {/* Arsip PDF Documents */}
      <section>
        <div className="flex items-center gap-2 mb-5">
          <div className="h-4 w-1 rounded-full bg-primary" />
          <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
            Dokumen Laporan Bencana
          </h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
          Laporan lengkap setiap kejadian bencana dalam format PDF. Tersedia
          untuk diunduh oleh publik.
        </p>

        {filteredDocs.length === 0 ? (
          <div className="py-12 text-center">
            <FileText className="mx-auto h-8 w-8 text-muted-foreground/40 mb-3" />
            <p className="text-sm text-muted-foreground">
              Tidak ada dokumen untuk tahun yang dipilih.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-start gap-4 mb-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-100">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Badge
                      variant="outline"
                      className="text-[9px] font-semibold uppercase tracking-wider border-0 bg-red-100 text-red-800 mb-1.5"
                    >
                      PDF
                    </Badge>
                    <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                      {doc.name}
                    </h3>
                  </div>
                </div>

                <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2 mb-4 flex-1">
                  {doc.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-border/60">
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span>{doc.date}</span>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span>{doc.fileSize}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 text-xs text-primary hover:text-primary hover:bg-primary/10"
                  >
                    <Download className="h-3.5 w-3.5 mr-1.5" />
                    Unduh
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
