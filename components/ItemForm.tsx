import { Save } from "lucide-react";
import type { Item } from "@/lib/types";

type ItemFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  item?: Item;
  submitLabel?: string;
};

export function ItemForm({ action, item, submitLabel = "Simpan barang" }: ItemFormProps) {
  return (
    <form action={action} className="form-grid">
      {item ? <input name="id" type="hidden" value={item.id} /> : null}
      <div className="field">
        <label htmlFor={item ? `name-${item.id}` : "name"}>Nama barang</label>
        <input
          className="input"
          id={item ? `name-${item.id}` : "name"}
          name="name"
          placeholder="Contoh: Kabel HDMI"
          required
          defaultValue={item?.name}
        />
      </div>
      <div className="field">
        <label htmlFor={item ? `price-${item.id}` : "price"}>Harga</label>
        <input
          className="input"
          id={item ? `price-${item.id}` : "price"}
          min="0"
          name="price"
          placeholder="150000"
          required
          type="number"
          defaultValue={item?.price}
        />
      </div>
      <div className="field">
        <label htmlFor={item ? `unit-${item.id}` : "unit"}>Satuan</label>
        <input
          className="input"
          id={item ? `unit-${item.id}` : "unit"}
          name="unit"
          placeholder="pcs"
          required
          defaultValue={item?.unit ?? "pcs"}
        />
      </div>
      <div className="field">
        <label htmlFor={item ? `photo-${item.id}` : "photo"}>URL foto</label>
        <input
          className="input"
          id={item ? `photo-${item.id}` : "photo"}
          name="photo_url"
          placeholder="https://..."
          type="url"
          defaultValue={item?.photo_url ?? ""}
        />
      </div>
      <div className="field">
        <label htmlFor={item ? `location-${item.id}` : "location"}>Lokasi</label>
        <input
          className="input"
          id={item ? `location-${item.id}` : "location"}
          name="location"
          placeholder="toko"
          defaultValue={item?.location ?? "toko"}
        />
      </div>
      <div className="field">
        <label htmlFor={item ? `stock-${item.id}` : "stock"}>Stok</label>
        <input
          className="input"
          id={item ? `stock-${item.id}` : "stock"}
          min="0"
          name="stock"
          type="number"
          defaultValue={item?.stock ?? 1}
        />
      </div>
      <button className="button" type="submit">
        <Save aria-hidden="true" size={18} />
        {submitLabel}
      </button>
    </form>
  );
}
