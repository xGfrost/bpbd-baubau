import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  FileText,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { emergencyContacts } from "@/lib/dummy-data";
import { HeroSection } from "@/components/home/hero-section";
import { NewsSection } from "@/components/home/news-section";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GovernmentOrganization",
  name: "BPBD Kota Baubau",
  alternateName: "Badan Penanggulangan Bencana Daerah Kota Baubau",
  url: "https://bpbd.baubaukota.go.id",
  description:
    "Badan Penanggulangan Bencana Daerah (BPBD) Kota Baubau - Portal informasi bencana, kesiapsiagaan, dan layanan masyarakat.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Betoambari No. 1, Kelurahan Bataraguru",
    addressLocality: "Baubau",
    addressRegion: "Sulawesi Tenggara",
    postalCode: "93721",
    addressCountry: "ID",
  },
  telephone: "0402-2821110",
  areaServed: {
    "@type": "City",
    name: "Kota Baubau",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <HeroSection />

      {/* Quick Links */}
      <section className="relative -mt-8 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="group border-0 shadow-lg shadow-black/5 transition-all hover:shadow-xl hover:-translate-y-0.5">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-100">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Nomor Darurat
                </p>
                <p className="text-lg font-bold text-red-600 tracking-tight">
                  {emergencyContacts[0].number}
                </p>
              </div>
            </CardContent>
          </Card>

          <Link href="/aspirasi" className="block">
            <Card className="group h-full border-0 shadow-lg shadow-black/5 transition-all hover:shadow-xl hover:-translate-y-0.5">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Kirim Aspirasi
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Laporkan situasi di lingkungan Anda
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dokumen" className="block">
            <Card className="group h-full border-0 shadow-lg shadow-black/5 transition-all hover:shadow-xl hover:-translate-y-0.5">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600 transition-colors group-hover:bg-green-100">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    SOP Terbaru
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Unduh dokumen prosedur darurat
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* About Us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Tentang Kami
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl leading-snug">
            Menjaga Kota Baubau
            <span className="text-primary"> Tetap Tangguh</span>
          </h2>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            Badan Penanggulangan Bencana Daerah (BPBD) Kota Baubau hadir
            sebagai garda terdepan dalam melindungi masyarakat dari ancaman
            bencana. Kami bergerak di tiga pilar utama: pencegahan &amp;
            mitigasi, kesiapsiagaan, serta penanganan darurat dan pemulihan
            pasca bencana.
          </p>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            Melalui pelatihan rutin, edukasi masyarakat, dan koordinasi lintas
            sektor, kami membangun budaya sadar bencana yang dimulai dari
            tingkat kelurahan hingga kota.
          </p>
        </div>
      </section>

      {/* News */}
      <NewsSection />

      {/* CTA */}
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Lihat Situasi di Sekitar Anda?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Sampaikan laporan atau aspirasi Anda terkait kebencanaan di Kota
              Baubau. Setiap laporan membantu kami bertindak lebih cepat.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/aspirasi">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Kirim Aspirasi
                </Button>
              </Link>
              <Link href="tel:04022821110">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white/20 text-white bg-white/5 hover:bg-white/10 hover:text-white"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Hubungi Posko
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
