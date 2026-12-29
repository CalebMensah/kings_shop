"use client";

import { createContext, useContext } from "react";
import type { ActiveDiscount } from "@/lib/discount";

const DiscountContext = createContext<ActiveDiscount | null>(null);

export function DiscountProvider({
  discount,
  children,
}: {
  discount: ActiveDiscount | null;
  children: React.ReactNode;
}) {
  return <DiscountContext.Provider value={discount}>{children}</DiscountContext.Provider>;
}

export function useDiscount() {
  return useContext(DiscountContext);
}
