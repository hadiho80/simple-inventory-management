import { CatalogControls } from "@/components/CatalogControls";
import { ItemCard } from "@/components/ItemCard";
import { ItemTable } from "@/components/ItemTable";
import { createClient } from "@/lib/supabase/server";
import type { DefaultView, Item } from "@/lib/types";

type SearchParams = {
  q?: string;
  location?: string;
  stock?: string;
  min?: string;
  max?: string;
  view?: string;
};

export default async function Home({
  searchParams
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const q = params.q?.trim() ?? "";
  const location = params.location?.trim() ?? "";
  const stock = params.stock ?? "";
  const min = Number(params.min);
  const max = Number(params.max);

  let query = supabase.from("items").select("*").order("created_at", { ascending: false });

  if (q) query = query.ilike("name", `%${q}%`);
  if (location) query = query.eq("location", location);
  if (stock === "available") query = query.gt("stock", 0);
  if (Number.isFinite(min)) query = query.gte("price", min);
  if (Number.isFinite(max)) query = query.lte("price", max);

  const [{ data: items }, { data: locations }, { data: settings }] = await Promise.all([
    query,
    supabase.from("items").select("location").order("location"),
    supabase.from("app_settings").select("default_view").eq("id", 1).maybeSingle()
  ]);

  const defaultView = (settings?.default_view === "card" ? "card" : "table") as DefaultView;
  const activeView = (params.view === "card" || params.view === "table" ? params.view : defaultView) as DefaultView;
  const uniqueLocations = Array.from(
    new Set((locations ?? []).map((item) => item.location).filter(Boolean))
  );

  return (
    <main className="page">
      <section className="section-head">
        <div>
          <h1>Katalog barang sederhana untuk toko dan gudang kecil.</h1>
          <p className="lead">
            Guest bisa melihat barang, mencari nama, dan memfilter berdasarkan harga, lokasi,
            atau stok. Admin punya dashboard terpisah untuk kelola data.
          </p>
        </div>
      </section>

      <CatalogControls defaultView={defaultView} locations={uniqueLocations} />

      {items?.length ? (
        <>
          {activeView === "table" ? (
            <ItemTable items={items as Item[]} />
          ) : (
            <div className="grid">
              {(items as Item[]).map((item) => (
                <ItemCard item={item} key={item.id} />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="empty">Belum ada barang yang cocok.</div>
      )}
    </main>
  );
}
