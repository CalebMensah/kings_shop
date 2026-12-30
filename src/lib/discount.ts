import type { SupabaseClient } from "@supabase/supabase-js";

export type ActiveDiscount = {
  percent: number;
  label: string | null;
  endsAt: string | null;
};

/** The promotion running right now, or null. Never throws, so the shop works even if this fails. */
export async function getActiveDiscount(supabase: SupabaseClient): Promise<ActiveDiscount | null> {
  const { data, error } = await supabase.rpc("active_discount");

  if (error) {
    console.error("ACTIVE DISCOUNT ERROR (is the active_discount SQL function created?):", error.message);
    return null;
  }

  const row = Array.isArray(data) ? data[0] : data;
  const percent = Number(row?.discount_percent ?? 0);
  if (!row || !(percent > 0)) return null;

  return { percent, label: row.label ?? null, endsAt: row.ends_at ?? null };
}

/** The discount in cedis, rounded to the pesewa the same way the database rounds it */
export function discountAmount(subtotal: number, percent: number): number {
  const pesewas = Math.round(subtotal * 100);
  return Math.round((pesewas * percent) / 100) / 100;
}

/** A price after the discount, rounded to the pesewa */
export function discountedPrice(price: number, percent: number): number {
  const pesewas = Math.round(price * 100);
  return (pesewas - Math.round((pesewas * percent) / 100)) / 100;
}
