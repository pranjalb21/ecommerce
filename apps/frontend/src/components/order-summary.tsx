"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { ReactNode } from "react";

export type OrderSummaryItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

type OrderSummaryProps = {
  items: OrderSummaryItem[];
  shippingPrice: number;
  taxRate?: number;
  discount?: number;
  promoCode?: string;
  onPromoCodeChange?: (value: string) => void;
  onApplyPromo?: () => void;
  promoApplied?: boolean;
  showPromo?: boolean;
  showItems?: boolean;
  footer?: ReactNode;
};

export function OrderSummary({
  items,
  shippingPrice,
  taxRate = 0.08,
  discount = 0,
  promoCode = "",
  onPromoCodeChange,
  onApplyPromo,
  promoApplied = false,
  showPromo = false,
  showItems = false,
  footer,
}: OrderSummaryProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const taxable = subtotal - discount + shippingPrice;
  const tax = taxable * taxRate;
  const total = subtotal - discount + shippingPrice + tax;

  const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

  return (
    <Card className="h-fit lg:sticky lg:top-20">
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {showItems && (
          <>
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                {item.image && (
                  <div className="size-12 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="size-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium leading-tight">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            ))}
            <Separator />
          </>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span>{formatCurrency(shippingPrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <Separator />
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>

        {showPromo && (
          <div className="space-y-2 pt-2">
            <div className="flex gap-2">
              <Input
                placeholder="Promo code"
                value={promoCode}
                onChange={(event) => onPromoCodeChange?.(event.target.value)}
                disabled={promoApplied}
              />
              <Button
                variant="outline"
                onClick={onApplyPromo}
                disabled={promoApplied || !promoCode.trim()}
              >
                Apply
              </Button>
            </div>
            {promoApplied && (
              <p className="text-xs text-green-600">Promo code applied.</p>
            )}
          </div>
        )}
      </CardContent>
      {footer && <CardFooter className="flex flex-col gap-2">{footer}</CardFooter>}
    </Card>
  );
}