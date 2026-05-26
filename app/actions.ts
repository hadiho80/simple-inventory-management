"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { normalizeNumber } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return supabase;
}

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/login?error=Email atau password salah");
  }

  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function createItem(formData: FormData) {
  const supabase = await requireAdmin();
  const payload = readItemForm(formData);

  const { error } = await supabase.from("items").insert(payload);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateItem(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const payload = readItemForm(formData);

  const { error } = await supabase.from("items").update(payload).eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteItem(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");

  const { error } = await supabase.from("items").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateDefaultView(formData: FormData) {
  const supabase = await requireAdmin();
  const defaultView = String(formData.get("default_view") ?? "table");
  const nextView = defaultView === "card" ? "card" : "table";

  const { error } = await supabase
    .from("app_settings")
    .upsert({ id: 1, default_view: nextView }, { onConflict: "id" });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

function readItemForm(formData: FormData) {
  const photoUrl = String(formData.get("photo_url") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const unit = String(formData.get("unit") ?? "").trim();

  return {
    name: String(formData.get("name") ?? "").trim(),
    price: normalizeNumber(formData.get("price"), 0),
    unit: unit.length > 0 ? unit : "pcs",
    photo_url: photoUrl.length > 0 ? photoUrl : null,
    location: location.length > 0 ? location : "toko",
    stock: normalizeNumber(formData.get("stock"), 1)
  };
}
