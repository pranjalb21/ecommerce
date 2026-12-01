import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart | VOLTCORE",
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return children;
}