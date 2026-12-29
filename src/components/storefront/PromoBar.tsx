import { HiOutlineTag } from "react-icons/hi";
import type { ActiveDiscount } from "@/lib/discount";

function lastDay(endsAt: string | null) {
  if (!endsAt) return null;
  // ends_at is the first moment after the offer, so the last day is a minute earlier
  const end = new Date(new Date(endsAt).getTime() - 60_000);
  if (Number.isNaN(end.getTime())) return null;
  return end.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
}

export function PromoBar({ discount }: { discount: ActiveDiscount | null }) {
  if (!discount) return null;

  const until = lastDay(discount.endsAt);
  const headline = discount.label ?? `${discount.percent}% off all orders`;

  return (
    <div role="status" className="bg-turquoise-dark px-4 py-2 text-center text-xs text-white sm:text-sm">
      <HiOutlineTag className="mr-1.5 inline h-4 w-4 align-text-bottom" />
      <strong>{headline}</strong>
      <span className="opacity-90">
        {" "}
        · applied automatically at checkout{until ? ` · ends ${until}` : ""}
      </span>
    </div>
  );
}
