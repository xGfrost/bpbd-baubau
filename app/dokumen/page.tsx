import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { documents, categoryLabels, categoryColors } from "@/lib/dummy-data";
import { DocumentFilter } from "./document-filter";

export const metadata: Metadata = {
  title: "Dokumen & SOP",
  description:
    "Unduh Standar Operasional Prosedur (SOP), regulasi, dan pedoman penanggulangan bencana BPBD Kota Baubau.",
};

const PER_PAGE = 6;

export default async function DokumenPage(props: {
  searchParams: Promise<{ kategori?: string; q?: string; hal?: string }>;
}) {
  const searchParams = await props.searchParams;
  const activeCategory = searchParams.kategori || "semua";
  const searchQuery = searchParams.q || "";
  const page = Math.max(1, Number(searchParams.hal) || 1);

  let filteredDocs = documents;

  if (activeCategory !== "semua") {
    filteredDocs = filteredDocs.filter((d) => d.category === activeCategory);
  }

  if (searchQuery) {
    filteredDocs = filteredDocs.filter((d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }

  const totalPages = Math.ceil(filteredDocs.length / PER_PAGE);
  const paginated = filteredDocs.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const buildPageUrl = (p: number) => {
    const params = new URLSearchParams();
    if (activeCategory !== "semua") params.set("kategori", activeCategory);
    if (searchQuery) params.set("q", searchQuery);
    if (p > 1) params.set("hal", String(p));
    const qs = params.toString();
    return `/dokumen${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Repository
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Dokumen & SOP
        </h1>
        <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-2xl">
          Akses dan unduh dokumen publik BPBD Kota Baubau. Semua dokumen
          tersedia tanpa perlu login.
        </p>
      </div>

      {/* Filters */}
      <DocumentFilter
        activeCategory={activeCategory}
        searchQuery={searchQuery}
      />

      {/* Results count */}
      <p className="text-xs text-muted-foreground mb-5">
        Menampilkan {paginated.length} dari {filteredDocs.length} dokumen
      </p>

      {/* Document Cards */}
      {paginated.length === 0 ? (
        <div className="py-20 text-center">
          <FileText className="mx-auto h-10 w-10 text-muted-foreground/40 mb-4" />
          <p className="text-sm font-medium text-foreground mb-1">
            Tidak ada dokumen ditemukan
          </p>
          <p className="text-sm text-muted-foreground">
            Coba ubah kata kunci atau kategori pencarian Anda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((doc) => (
            <div
              key={doc.id}
              className="group relative flex flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex items-start gap-4 mb-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-primary/10">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <Badge
                    variant="outline"
                    className={`text-[9px] font-semibold uppercase tracking-wider border-0 mb-1.5 ${categoryColors[doc.category]}`}
                  >
                    {categoryLabels[doc.category]}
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          {page > 1 ? (
            <Link
              href={buildPageUrl(page - 1)}
              className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </Link>
          ) : (
            <span className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm text-muted-foreground/40 cursor-not-allowed">
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </span>
          )}

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={buildPageUrl(p)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                p === page
                  ? "bg-primary text-white"
                  : "border text-muted-foreground hover:text-foreground hover:border-foreground/20"
              }`}
            >
              {p}
            </Link>
          ))}

          {page < totalPages ? (
            <Link
              href={buildPageUrl(page + 1)}
              className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
            >
              Berikutnya
              <ChevronRight className="h-4 w-4" />
            </Link>
          ) : (
            <span className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm text-muted-foreground/40 cursor-not-allowed">
              Berikutnya
              <ChevronRight className="h-4 w-4" />
            </span>
          )}
        </div>
      )}
    </div>
  );
}
