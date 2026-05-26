import { LogOut, Package } from "lucide-react";
import { redirect } from "next/navigation";
import { createItem, deleteItem, logout, updateDefaultView, updateItem } from "@/app/actions";
import { ItemForm } from "@/components/ItemForm";
import { formatRupiah } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import type { Item } from "@/lib/types";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [{ data: items }, { data: settings }] = await Promise.all([
    supabase.from("items").select("*").order("created_at", { ascending: false }),
    supabase.from("app_settings").select("default_view").eq("id", 1).maybeSingle()
  ]);
  const defaultView = settings?.default_view === "card" ? "card" : "table";

  return (
    <main className="page">
      <section className="section-head">
        <div>
          <h1>Dashboard admin</h1>
          <p className="lead">
            Kelola nama barang, harga, satuan, URL foto, lokasi, dan stok. Data yang tersimpan
            langsung muncul di katalog publik.
          </p>
        </div>
        <form action={logout}>
          <button className="button secondary" type="submit">
            <LogOut aria-hidden="true" size={18} />
            Keluar
          </button>
        </form>
      </section>

      <div className="admin-layout">
        <aside className="sidebar-stack">
          <section className="panel">
            <h2>Pengaturan katalog</h2>
            <form action={updateDefaultView} className="form-grid">
              <div className="field">
                <label htmlFor="default_view">Default tampilan guest</label>
                <select className="select" id="default_view" name="default_view" defaultValue={defaultView}>
                  <option value="table">Table/List</option>
                  <option value="card">Card</option>
                </select>
              </div>
              <button className="button" type="submit">
                Simpan pengaturan
              </button>
            </form>
          </section>
          <section className="panel">
            <h2>Tambah barang</h2>
            <ItemForm action={createItem} />
          </section>
        </aside>

        <section>
          <h2>Daftar barang</h2>
          {items?.length ? (
            <div className="admin-list">
              {(items as Item[]).map((item) => (
                <article className="admin-row" key={item.id}>
                  <div className="item-photo">
                    {item.photo_url ? (
                      <img src={item.photo_url} alt={item.name} />
                    ) : (
                      <Package aria-hidden="true" size={28} />
                    )}
                  </div>
                  <div>
                    <h3>{item.name}</h3>
                    <p className="price">
                      {formatRupiah(item.price)}
                      <span>/{item.unit}</span>
                    </p>
                    <p className="meta">
                      <span className="pill">{item.location}</span>
                      <span className="pill">Stok {item.stock}</span>
                    </p>
                    <details>
                      <summary>Edit barang</summary>
                      <div style={{ marginTop: 14 }}>
                        <ItemForm action={updateItem} item={item} submitLabel="Update barang" />
                      </div>
                    </details>
                    <form action={deleteItem} className="admin-actions">
                      <input name="id" type="hidden" value={item.id} />
                      <button className="button danger" type="submit">
                        Hapus
                      </button>
                    </form>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">Belum ada data barang.</div>
          )}
        </section>
      </div>
    </main>
  );
}
