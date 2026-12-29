import { CartProvider } from "@/lib/cart-context";
import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { WhatsAppButton } from "@/components/storefront/WhatsAppButton";
import { PromoBar } from "@/components/storefront/PromoBar";
import { DiscountProvider } from "@/components/storefront/DiscountProvider";
import { createClient } from "@/lib/supabase/server";
import { getActiveDiscount } from "@/lib/discount";

export default async function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const discount = await getActiveDiscount(supabase);

  return (
    <DiscountProvider discount={discount}>
      <CartProvider>
        <PromoBar discount={discount} />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </CartProvider>
    </DiscountProvider>
  );
}
