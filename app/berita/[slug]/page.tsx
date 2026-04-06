import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  FileText,
  MessageSquareText,
  Archive,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  newsItems,
  categoryLabels,
  categoryColors,
} from "@/lib/dummy-data";
import { CommentWrapper } from "./comment-wrapper";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const news = newsItems.find((n) => n.slug === slug);
  if (!news) return { title: "Berita Tidak Ditemukan" };

  return {
    title: news.title,
    description: news.excerpt,
    openGraph: {
      title: news.title,
      description: news.excerpt,
      type: "article",
      publishedTime: news.date,
    },
  };
}

export function generateStaticParams() {
  return newsItems.map((news) => ({ slug: news.slug }));
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const news = newsItems.find((n) => n.slug === slug);

  if (!news) {
    notFound();
  }

  const relatedNews = newsItems
    .filter((n) => n.slug !== slug && n.category === news.category)
    .slice(0, 3);

  const quickActions = [
    {
      href: "/aspirasi",
      label: "Kirim Aspirasi",
      description: "Sampaikan masukan Anda",
      icon: MessageSquareText,
    },
    {
      href: "/dokumen",
      label: "Dokumen & SOP",
      description: "Unduh dokumen resmi",
      icon: FileText,
    },
    {
      href: "/arsip",
      label: "Arsip Bencana",
      description: "Data historis kejadian",
      icon: Archive,
    },
  ];

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Back Link */}
      <Link
        href="/berita"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Berita
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px]">
        {/* Main Content */}
        <div>
          {/* Category & Date */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge
              className={`text-[10px] font-semibold uppercase tracking-wider border-0 ${categoryColors[news.category]}`}
            >
              {categoryLabels[news.category]}
            </Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {news.date}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl leading-tight mb-6">
            {news.title}
          </h1>

          {/* Excerpt */}
          <p className="text-base text-muted-foreground leading-relaxed mb-8 border-l-4 border-primary pl-4 italic">
            {news.excerpt}
          </p>

          {/* Article Image */}
          <div className="aspect-[16/9] rounded-xl bg-muted mb-8 relative overflow-hidden">
            <Image
              src={news.image}
              alt={news.title}
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover"
              priority
            />
          </div>

          {/* Article Content */}
          <div
            className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: news.content }}
          />

          {/* Comments */}
          <CommentWrapper />
        </div>

        {/* Sidebar */}
        <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
          {/* Related News */}
          {relatedNews.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-5">
                <div className="h-4 w-1 rounded-full bg-primary" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">
                  Berita Terkait
                </h3>
              </div>
              <div className="space-y-4">
                {relatedNews.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/berita/${related.slug}`}
                    className="group flex gap-3.5 items-start"
                  >
                    <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                      <Image
                        src={related.image}
                        alt={related.title}
                        fill
                        sizes="80px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[10px] text-muted-foreground">
                        {related.date}
                      </span>
                      <h4 className="text-[13px] font-semibold leading-snug text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2">
                        {related.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                href="/berita"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline underline-offset-2"
              >
                Lihat semua berita
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          )}

          {/* Quick Actions */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="h-4 w-1 rounded-full bg-primary" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">
                Aksi Cepat
              </h3>
            </div>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="group flex items-center gap-3.5 rounded-xl border border-border bg-background p-3.5 transition-all duration-200 hover:border-primary/30 hover:shadow-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/5 text-primary transition-colors duration-200 group-hover:bg-primary/10">
                    <action.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground leading-none mb-0.5">
                      {action.label}
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-tight">
                      {action.description}
                    </p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
