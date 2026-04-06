import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { newsItems, categoryLabels, categoryColors } from "@/lib/dummy-data";
import { NewsToolbar } from "./news-filter";

export const metadata: Metadata = {
  title: "Berita & Kegiatan",
  description:
    "Berita terkini, siaran pers, dan kegiatan edukasi kebencanaan dari BPBD Kota Baubau.",
};

const PER_PAGE = 4;

export default async function BeritaPage(props: {
  searchParams: Promise<{ kategori?: string; q?: string; hal?: string }>;
}) {
  const searchParams = await props.searchParams;
  const activeCategory = searchParams.kategori || "semua";
  const searchQuery = searchParams.q || "";
  const currentPage = Math.max(1, parseInt(searchParams.hal || "1", 10));

  let filtered = newsItems;

  if (activeCategory !== "semua") {
    filtered = filtered.filter((n) => n.category === activeCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q)
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(currentPage, totalPages);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const buildPageUrl = (p: number) => {
    const params = new URLSearchParams();
    if (activeCategory !== "semua") params.set("kategori", activeCategory);
    if (searchQuery) params.set("q", searchQuery);
    if (p > 1) params.set("hal", String(p));
    const qs = params.toString();
    return `/berita${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Newsroom
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Berita &amp; Kegiatan
        </h1>
        <p className="mt-2 text-muted-foreground text-sm max-w-xl">
          Informasi terkini seputar kegiatan, edukasi, dan siaran pers dari BPBD
          Kota Baubau.
        </p>
      </div>

      {/* Toolbar */}
      <NewsToolbar
        activeCategory={activeCategory}
        searchQuery={searchQuery}
      />

      {/* Results count */}
      <p className="text-xs text-muted-foreground mb-6">
        Menampilkan {paginated.length} dari {filtered.length} berita
      </p>

      {/* Articles */}
      {paginated.length === 0 ? (
        <div className="py-24 text-center space-y-2">
          <p className="text-lg font-semibold text-foreground">
            Tidak ada hasil
          </p>
          <p className="text-sm text-muted-foreground">
            Coba ubah kata kunci atau kategori pencarian Anda.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {paginated.map((news, i) => {
            const globalIndex = (page - 1) * PER_PAGE + i + 1;
            return (
              <Link
                key={news.slug}
                href={`/berita/${news.slug}`}
                className="group block"
              >
                <article className="flex gap-5 py-7 sm:gap-6 items-start">
                  {/* Thumbnail */}
                  <div className="relative w-28 h-20 sm:w-44 sm:h-28 rounded-lg overflow-hidden bg-muted shrink-0">
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      sizes="(max-width: 640px) 112px, 176px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`text-[9px] font-semibold uppercase tracking-wider border-0 shrink-0 ${categoryColors[news.category]}`}
                      >
                        {categoryLabels[news.category]}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground">
                        {news.date}
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold leading-snug tracking-tight text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2">
                      {news.title}
                    </h2>

                    <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2 hidden sm:block">
                      {news.excerpt}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:border-primary/40 group-hover:text-primary transition-all duration-200 shrink-0 mt-2">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-between border-t pt-6">
          {page > 1 ? (
            <Link
              href={buildPageUrl(page - 1)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:text-primary transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground/40 cursor-not-allowed">
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </span>
          )}

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={buildPageUrl(p)}
                className={
                  p === page
                    ? "flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-[13px] font-semibold text-secondary-foreground"
                    : "flex h-8 w-8 items-center justify-center rounded-md text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                }
              >
                {p}
              </Link>
            ))}
          </div>

          {page < totalPages ? (
            <Link
              href={buildPageUrl(page + 1)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:text-primary transition-colors"
            >
              Selanjutnya
              <ChevronRight className="h-4 w-4" />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground/40 cursor-not-allowed">
              Selanjutnya
              <ChevronRight className="h-4 w-4" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
