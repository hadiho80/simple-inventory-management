export type Item = {
  id: string;
  name: string;
  price: number;
  unit: string;
  photo_url: string | null;
  location: string;
  stock: number;
  created_at: string;
  updated_at: string;
};

export type ItemInput = {
  name: string;
  price: number;
  unit?: string;
  photo_url?: string | null;
  location?: string;
  stock?: number;
};

export type DefaultView = "table" | "card";

export type AppSettings = {
  id: number;
  default_view: DefaultView;
  updated_at: string;
};
