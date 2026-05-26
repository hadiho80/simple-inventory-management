import { Package } from "lucide-react";
import { formatRupiah } from "@/lib/format";
import type { Item } from "@/lib/types";

export function ItemTable({ items }: { items: Item[] }) {
  return (
    <div className="table-shell">
      <table className="item-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Foto</th>
            <th>Nama barang</th>
            <th>Harga</th>
            <th>Satuan</th>
            <th>Lokasi</th>
            <th>Stok</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={item.id}>
              <td data-label="No">{index + 1}</td>
              <td data-label="Foto">
                <div className="table-photo">
                  {item.photo_url ? (
                    <img src={item.photo_url} alt={item.name} />
                  ) : (
                    <Package aria-hidden="true" size={22} />
                  )}
                </div>
              </td>
              <td data-label="Nama barang" className="table-name">
                {item.name}
              </td>
              <td data-label="Harga">{formatRupiah(item.price)}</td>
              <td data-label="Satuan">{item.unit}</td>
              <td data-label="Lokasi">{item.location}</td>
              <td data-label="Stok">{item.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
