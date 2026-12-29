"use client";

import { useMemo } from "react";
import { useCart } from "@/lib/cart-context";
import { groupCartItems } from "@/lib/cart-groups";
import { discountAmount } from "@/lib/discount";
import { useDiscount } from "@/components/storefront/DiscountProvider";

export function OrderSummary() {
  const { items, subtotal } = useCart();
  const discount = useDiscount();
  const groups = useMemo(() => groupCartItems(items), [items]);

  const off = discount ? discountAmount(subtotal, discount.percent) : 0;
  const payable = subtotal - off;

  return (
    <div className="bg-white border border-navy-100 rounded p-5 h-fit order-1 md:order-2">
      <h3 className="text-sm font-medium text-navy-700 mb-3">Order summary</h3>

      <ul className="space-y-4">
        {groups.map((group) => (
          <li key={group.productId}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-navy-800">{group.name}</span>
              <span className="text-navy-900 shrink-0">GH₵{group.total.toFixed(2)}</span>
            </div>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {group.lines.map((line) => (
                <li
                  key={`${line.productId}-${line.variantId ?? ""}`}
                  className="inline-flex min-w-0 max-w-full items-center rounded-full bg-navy-50 px-2.5 py-1 text-xs text-navy-700"
                >
                  <span className="min-w-0 truncate sm:whitespace-normal sm:break-words" title={line.variantLabel}>
                    {line.variantLabel ?? "Quantity"}
                  </span>
                  <span className="ml-1 shrink-0">× {line.quantity}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="border-t border-navy-100 mt-4 pt-3 space-y-1.5">
        <div className="flex justify-between text-sm text-navy-700">
          <span>Subtotal</span>
          <span>GH₵{subtotal.toFixed(2)}</span>
        </div>

        {discount && off > 0 && (
          <div className="flex justify-between text-sm text-emerald-700">
            <span>Discount ({discount.percent}%)</span>
            <span>−GH₵{off.toFixed(2)}</span>
          </div>
        )}

        <div className="flex justify-between font-medium">
          <span className="text-navy-700">{discount && off > 0 ? "Total" : "Subtotal"}</span>
          <span className="text-navy-900">GH₵{payable.toFixed(2)}</span>
        </div>

        {discount && off > 0 && (
          <p className="text-xs text-navy-400">Delivery, if any, is added after this and isn&apos;t discounted.</p>
        )}
      </div>
    </div>
  );
}
