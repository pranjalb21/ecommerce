import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Details | VOLTCORE",
};

export default function ProductDetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}