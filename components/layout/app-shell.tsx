"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";
import { Footer } from "./footer";

const BARE_ROUTES = ["/login"];
const BARE_PREFIXES = ["/dashboard"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isBare =
    BARE_ROUTES.includes(pathname) ||
    BARE_PREFIXES.some((p) => pathname.startsWith(p));

  if (isBare) return <>{children}</>;

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
