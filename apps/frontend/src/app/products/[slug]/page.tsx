"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { QuantityStepper } from "@/components/quantity-stepper";

import {
  CheckCircle2,
  ChevronRight,
  FileText,
  ShoppingCart,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useParams } from "next/navigation";

const product = {
  name: "Arduino Uno R3 Microcontroller",
  partNumber: "A000066",
  brand: "Arduino",
  price: 24.99,
  stock: "In stock",
  stockCount: 142,
  leadTime: "Ships in 1-2 business days",
  description:
    "The Arduino Uno R3 is a microcontroller board based on the ATmega328P. It has 14 digital input/output pins, 6 analog inputs, a 16 MHz ceramic resonator, a USB connection, a power jack, an ICSP header, and a reset button.",
  specs: [
    { label: "Microcontroller", value: "ATmega328P" },
    { label: "Operating voltage", value: "5V" },
    { label: "Input voltage", value: "7-12V" },
    { label: "Digital I/O pins", value: "14 (6 PWM)" },
    { label: "Analog input pins", value: "6" },
    { label: "Flash memory", value: "32 KB" },
    { label: "SRAM", value: "2 KB" },
    { label: "EEPROM", value: "1 KB" },
    { label: "Clock speed", value: "16 MHz" },
  ],
  tiers: [
    { qty: "1-9", price: 24.99 },
    { qty: "10-49", price: 22.49 },
    { qty: "50-99", price: 19.99 },
    { qty: "100+", price: 17.49 },
  ],
  compatibility: ["Arduino Uno R3", "Arduino Uno R2", "Arduino Uno (SMD)", "Genuino Uno"],
  images: ["/51KuwK+TZVL_.jpg", "/51KuwK+TZVL_.jpg", "/51KuwK+TZVL_.jpg", "/51KuwK+TZVL_.jpg"],
};

function ProductDetailsContent() {
  useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-4" />
        <Link href="/products" className="hover:text-foreground">
          Products
        </Link>
        <ChevronRight className="size-4" />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-md bg-muted">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              width={600}
              height={600}
              className="size-full object-cover"
            />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`aspect-square overflow-hidden rounded-md border ${
                  activeImage === index ? "border-primary" : "border-border"
                }`}
              >
                <Image
                  src={image}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  width={150}
                  height={150}
                  className="size-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="font-mono text-sm text-muted-foreground">
              {product.partNumber}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">
              {product.name}
            </h1>
            <p className="text-sm text-muted-foreground">{product.brand}</p>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold">
              {formatCurrency(product.price)}
            </span>
            <span className="text-sm text-muted-foreground">/ unit</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-green-600">{product.stock}</span>
            <span className="text-muted-foreground">
              · {product.stockCount} available
            </span>
          </div>

          <p className="text-sm text-muted-foreground">{product.description}</p>

          <div className="flex items-center gap-3">
            <QuantityStepper
              value={quantity}
              onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              onIncrease={() => setQuantity((q) => q + 1)}
            />
            <Button className="flex-1">
              <ShoppingCart />
              Add to cart
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Truck className="size-4" />
            {product.leadTime}
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <FileText />
              Datasheet
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Card size="sm">
          <CardHeader>
            <CardTitle>Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <tbody>
                {product.specs.map((spec) => (
                  <tr key={spec.label} className="border-b border-border last:border-0">
                    <td className="py-2 pr-4 text-muted-foreground">{spec.label}</td>
                    <td className="py-2 font-medium">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardTitle>Bulk pricing</CardTitle>
            <CardDescription>Tiered pricing by quantity.</CardDescription>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-2 text-left font-medium text-muted-foreground">
                    Quantity
                  </th>
                  <th className="py-2 text-right font-medium text-muted-foreground">
                    Unit price
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.tiers.map((tier) => (
                  <tr key={tier.qty} className="border-b border-border last:border-0">
                    <td className="py-2">{tier.qty}</td>
                    <td className="py-2 text-right font-medium">
                      {formatCurrency(tier.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>

      <Card size="sm" className="mt-8">
        <CardHeader>
          <CardTitle>Compatibility</CardTitle>
          <CardDescription>Compatible with the following boards.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-wrap gap-2">
            {product.compatibility.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1 rounded-md border border-border px-3 py-1 text-sm"
              >
                <CheckCircle2 className="size-4 text-green-600" />
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function ProductDetails() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductDetailsContent />
    </Suspense>
  );
}

export default ProductDetails;
