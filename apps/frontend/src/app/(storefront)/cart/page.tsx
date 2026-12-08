import type { Metadata } from "next";
import CartSection from "../../_components/cart-section";

export const metadata: Metadata = {
  title: "Cart | VOLTCORE",
};

export default function CartLayout() {
  return (
    <>
      <CartSection />
    </>
  );
}
