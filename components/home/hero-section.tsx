"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const slides = [
  {
    image: "https://picsum.photos/seed/bpbd-hero1/1600/900",
    badge: "Siaga & Tanggap",
    heading: "Melindungi Warga Baubau",
    headingAccent: "Dari Ancaman Bencana",
    description:
      "Akses cepat informasi kebencanaan, SOP tanggap darurat, dan layanan pelaporan untuk kesiapsiagaan masyarakat Kota Baubau.",
    cta: { label: "Lihat Berita Terkini", href: "/berita" },
    ctaSecondary: { label: "Akses Dokumen & SOP", href: "/dokumen" },
  },
  {
    image: "https://picsum.photos/seed/bpbd-hero2/1600/900",
    badge: "Edukasi Masyarakat",
    heading: "Pelatihan Tanggap Darurat",
    headingAccent: "Untuk Masyarakat Siaga",
    description:
      "Program pelatihan simulasi bencana dan evakuasi yang rutin diselenggarakan di setiap kecamatan untuk membangun kesiapsiagaan.",
    cta: { label: "Lihat Program Kami", href: "/berita" },
    ctaSecondary: { label: "Arsip Bencana", href: "/arsip" },
  },
  {
    image: "https://picsum.photos/seed/bpbd-hero3/1600/900",
    badge: "Layanan Publik",
    heading: "Sampaikan Aspirasi",
    headingAccent: "Untuk Kota Lebih Tangguh",
    description:
      "Laporkan potensi bahaya di lingkungan Anda. Setiap laporan membantu kami bergerak lebih cepat dan tepat sasaran.",
    cta: { label: "Kirim Aspirasi", href: "/aspirasi" },
    ctaSecondary: { label: "Hubungi Posko", href: "tel:04022821110" },
  },
];

const AUTOPLAY_MS = 6000;

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current],
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  const imageVariants = {
    enter: { opacity: 0, scale: 1.08 },
    center: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
    exit: { opacity: 0, scale: 1.04, transition: { duration: 0.5, ease: "easeIn" } },
  };

  const textVariants = {
    enter: (d: number) => ({
      opacity: 0,
      x: d > 0 ? 40 : -40,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", damping: 30, stiffness: 200 },
    },
    exit: (d: number) => ({
      opacity: 0,
      x: d > 0 ? -30 : 30,
      transition: { duration: 0.3 },
    }),
  };

  return (
    <section className="relative h-[520px] sm:h-[560px] lg:h-[620px] overflow-hidden bg-secondary">
      {/* Background images */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={`bg-${current}`}
          variants={imageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.heading}
            fill
            sizes="100vw"
            className="object-cover"
            priority={current === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-secondary/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-xl lg:max-w-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`content-${current}`}
              custom={direction}
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-5"
            >
              {/* Badge */}
              <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/15 border border-primary/25 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
                {slide.badge}
              </span>

              {/* Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.1]">
                {slide.heading}
                <span className="block text-primary mt-1">
                  {slide.headingAccent}
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                {slide.description}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={slide.cta.href}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                >
                  {slide.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={slide.ctaSecondary.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                >
                  <FileText className="h-4 w-4" />
                  {slide.ctaSecondary.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation controls */}
      <div className="absolute bottom-6 left-0 right-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Dots / progress */}
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="relative h-1.5 rounded-full overflow-hidden transition-all duration-300"
                style={{ width: i === current ? 40 : 12 }}
                aria-label={`Slide ${i + 1}`}
              >
                <span className="absolute inset-0 bg-white/25 rounded-full" />
                {i === current && (
                  <motion.span
                    className="absolute inset-0 bg-primary rounded-full origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                    key={`progress-${current}`}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 backdrop-blur-sm transition-all hover:border-white/40 hover:text-white hover:bg-white/10"
              aria-label="Slide sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 backdrop-blur-sm transition-all hover:border-white/40 hover:text-white hover:bg-white/10"
              aria-label="Slide berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
}
