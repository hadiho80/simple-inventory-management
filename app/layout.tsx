import type { Metadata } from "next";
import Link from "next/link";
import { PackageSearch } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inventory Barang",
  description: "Katalog dan dashboard sederhana untuk data barang."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            <PackageSearch aria-hidden="true" size={24} />
            <span>Inventory Barang</span>
          </Link>
          <nav>
            <Link href="/">Katalog</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
