"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ShippingMethodSelector } from "@/components/shipping-method-selector";
import { OrderSummary } from "@/components/order-summary";
import { Lock } from "lucide-react";
import { useState } from "react";

type CartItem = {
  id: number;
  name: string;
  partNumber: string;
  price: number;
  quantity: number;
  image: string;
};

const cartItems: CartItem[] = [
  {
    id: 1,
    name: "Arduino Uno R3 Microcontroller",
    partNumber: "A000066",
    price: 24.99,
    quantity: 2,
    image: "/51KuwK+TZVL_.jpg",
  },
  {
    id: 2,
    name: "10kΩ Resistor (Pack of 100)",
    partNumber: "RES-10K-100",
    price: 4.5,
    quantity: 5,
    image: "/51KuwK+TZVL_.jpg",
  },
];

const shippingMethods = [
  { id: "standard", label: "Standard shipping", price: 5.99, eta: "3-5 business days" },
  { id: "express", label: "Express shipping", price: 12.99, eta: "1-2 business days" },
];

const deliveryAddress = {
  to: "Pranjal Gain",
  line1: "C/O - Manojit Ghosh, Kancharipara",
  line2: "Basirhat, North 24 Parganas",
  state: "West Bengal",
  pin: "743411",
};

function CheckoutPage() {
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [terms, setTerms] = useState(false);

  const shippingPrice =
    shippingMethods.find((method) => method.id === shippingMethod)?.price ?? 0;

  const handlePlaceOrder = () => {
    window.open("https://payment-portal.example.com", "_blank");
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-6 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>
        <p className="text-sm text-muted-foreground">
          Review your delivery details and place your order.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card size="sm">
            <CardHeader>
              <CardTitle>Delivery address</CardTitle>
              <CardDescription>
                Selected from your saved addresses.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{deliveryAddress.to}</p>
              <p className="text-sm text-muted-foreground">
                {deliveryAddress.line1}
                <br />
                {deliveryAddress.line2}, {deliveryAddress.state}{" "}
                {deliveryAddress.pin}
              </p>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardHeader>
              <CardTitle>Shipping method</CardTitle>
            </CardHeader>
            <CardContent>
              <ShippingMethodSelector
                methods={shippingMethods}
                value={shippingMethod}
                onChange={setShippingMethod}
              />
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent>
              <label className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={terms}
                  onChange={(event) => setTerms(event.target.checked)}
                />
                <span>
                  I agree to the terms and conditions and privacy policy.
                </span>
              </label>
            </CardContent>
          </Card>
        </div>

        <OrderSummary
          items={cartItems}
          shippingPrice={shippingPrice}
          footer={
            <>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock className="size-3.5" />
                You will be redirected to a secure payment portal.
              </div>
              <Button
                className="w-full"
                size="lg"
                disabled={!terms}
                onClick={handlePlaceOrder}
              >
                Place order
              </Button>
            </>
          }
        />
      </div>
    </div>
  );
}

export default CheckoutPage;
