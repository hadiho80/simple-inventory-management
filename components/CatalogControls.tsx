"use client";

import { Filter, Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import type { DefaultView } from "@/lib/types";

type CatalogControlsProps = {
  locations: string[];
  defaultView: DefaultView;
};

export function CatalogControls({ locations, defaultView }: CatalogControlsProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const searchTimeoutRef = useRef<number | null>(null);

  const activeView = getView(searchParams.get("view"), defaultView);
  const activeFilterCount = useMemo(() => {
    return ["location", "stock", "min", "max"].reduce((count, key) => {
      return searchParams.get(key) ? count + 1 : count;
    }, 0);
  }, [searchParams]);

  useEffect(() => {
    setQ(searchParams.get("q") ?? "");
  }, [searchParams]);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) window.clearTimeout(searchTimeoutRef.current);
    };
  }, []);

  function updateSearch(value: string) {
    setQ(value);
    if (searchTimeoutRef.current) window.clearTimeout(searchTimeoutRef.current);

    searchTimeoutRef.current = window.setTimeout(() => {
      const nextParams = new URLSearchParams(searchParams.toString());
      const trimmed = value.trim();

      if (trimmed) {
        nextParams.set("q", trimmed);
      } else {
        nextParams.delete("q");
      }

      const queryString = nextParams.toString();
      const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;
      const currentQueryString = searchParams.toString();
      const currentUrl = currentQueryString ? `${pathname}?${currentQueryString}` : pathname;

      if (nextUrl !== currentUrl) {
        startTransition(() => router.replace(nextUrl, { scroll: false }));
      }
    }, 350);
  }

  function applyFilters(formData: FormData) {
    const nextParams = new URLSearchParams(searchParams.toString());

    ["location", "stock", "min", "max"].forEach((key) => {
      const value = String(formData.get(key) ?? "").trim();
      if (value) {
        nextParams.set(key, value);
      } else {
        nextParams.delete(key);
      }
    });

    startTransition(() => router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false }));
    setIsFilterOpen(false);
  }

  function clearFilters() {
    const nextParams = new URLSearchParams(searchParams.toString());
    ["location", "stock", "min", "max"].forEach((key) => nextParams.delete(key));
    startTransition(() => router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false }));
    setIsFilterOpen(false);
  }

  function setView(view: DefaultView) {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("view", view);
    startTransition(() => router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false }));
  }

  return (
    <section className="catalog-controls" aria-label="Kontrol katalog">
      <div className="control-row">
        <div className="search-field">
          <Search aria-hidden="true" size={18} />
          <input
            aria-label="Cari nama barang"
            disabled={isPending}
            onChange={(event) => updateSearch(event.target.value)}
            onInput={(event) => updateSearch(event.currentTarget.value)}
            placeholder="Cari nama barang"
            value={q}
          />
        </div>
        <button
          className="button secondary"
          onClick={() => setIsFilterOpen((value) => !value)}
          type="button"
        >
          <Filter aria-hidden="true" size={18} />
          Filter{activeFilterCount ? ` (${activeFilterCount})` : ""}
        </button>
        <div className="view-switch" aria-label="Pilih tampilan katalog">
          <button
            className={activeView === "table" ? "active" : ""}
            onClick={() => setView("table")}
            type="button"
          >
            Table
          </button>
          <button
            className={activeView === "card" ? "active" : ""}
            onClick={() => setView("card")}
            type="button"
          >
            Card
          </button>
        </div>
      </div>

      {isFilterOpen ? (
        <form action={applyFilters} className="filter-panel">
          <div className="field">
            <label htmlFor="location">Lokasi</label>
            <select
              className="select"
              defaultValue={searchParams.get("location") ?? ""}
              id="location"
              name="location"
            >
              <option value="">Semua lokasi</option>
              {locations.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="stock">Stok</label>
            <select
              className="select"
              defaultValue={searchParams.get("stock") ?? ""}
              id="stock"
              name="stock"
            >
              <option value="">Semua stok</option>
              <option value="available">Stok tersedia</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="min">Harga min</label>
            <input
              className="input"
              defaultValue={searchParams.get("min") ?? ""}
              id="min"
              min="0"
              name="min"
              type="number"
            />
          </div>
          <div className="field">
            <label htmlFor="max">Harga max</label>
            <input
              className="input"
              defaultValue={searchParams.get("max") ?? ""}
              id="max"
              min="0"
              name="max"
              type="number"
            />
          </div>
          <button className="button" type="submit">
            Terapkan
          </button>
          <button className="button secondary" onClick={clearFilters} type="button">
            <X aria-hidden="true" size={18} />
            Reset
          </button>
        </form>
      ) : null}
    </section>
  );
}

function getView(value: string | null, fallback: DefaultView): DefaultView {
  return value === "card" || value === "table" ? value : fallback;
}
