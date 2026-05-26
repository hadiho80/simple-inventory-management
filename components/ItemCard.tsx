import { MapPin, Package } from "lucide-react";
import { formatRupiah } from "@/lib/format";
import type { Item } from "@/lib/types";

export function ItemCard({ item }: { item: Item }) {
  return (
    <article className="card">
      <div className="item-photo">
        {item.photo_url ? (
          <img src={item.photo_url} alt={item.name} />
        ) : (
          <Package aria-hidden="true" size={42} />
        )}
      </div>
      <div className="item-body">
        <div>
          <div className="item-title">{item.name}</div>
          <div className="price">
            {formatRupiah(item.price)}
            <span>/{item.unit}</span>
          </div>
        </div>
        <div className="meta">
          <span className="pill">
            <MapPin aria-hidden="true" size={14} /> {item.location}
          </span>
          <span className="pill">Stok {item.stock}</span>
        </div>
      </div>
    </article>
  );
}
