"use client";

import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { kecamatanList } from "@/lib/dummy-data";

const tahunList = ["semua", "2026", "2025", "2024", "2023"];

export function ArsipFilter({
  activeKecamatan,
  activeTahun,
}: {
  activeKecamatan: string;
  activeTahun: string;
}) {
  const router = useRouter();

  const buildUrl = (kecamatan: string, tahun: string) => {
    const params = new URLSearchParams();
    if (kecamatan !== "Semua Kecamatan") params.set("kecamatan", kecamatan);
    if (tahun !== "semua") params.set("tahun", tahun);
    const qs = params.toString();
    return `/arsip${qs ? `?${qs}` : ""}`;
  };

  const handleKecamatan = (value: string) => {
    router.push(buildUrl(value, activeTahun));
  };

  const handleTahun = (value: string) => {
    router.push(buildUrl(activeKecamatan, value));
  };

  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row">
      <Select value={activeKecamatan} onValueChange={handleKecamatan}>
        <SelectTrigger className="w-full sm:w-56">
          <SelectValue placeholder="Pilih Kecamatan" />
        </SelectTrigger>
        <SelectContent>
          {kecamatanList.map((kec) => (
            <SelectItem key={kec} value={kec}>
              {kec}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={activeTahun} onValueChange={handleTahun}>
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue placeholder="Pilih Tahun" />
        </SelectTrigger>
        <SelectContent>
          {tahunList.map((tahun) => (
            <SelectItem key={tahun} value={tahun}>
              {tahun === "semua" ? "Semua Tahun" : tahun}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
