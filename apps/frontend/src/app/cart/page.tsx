"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CartItem } from "@/components/cart-item";
import { EmptyState } from "@/components/empty-state";
import { OrderSummary } from "@/components/order-summary";
import { initialAddresses, type Address } from "../_components/address-section";
import AddAddressDialog, {
  type AddressFormData,
} from "../_components/add-address-dialog";
import SelectAddressDialog from "../_components/select-address-dialog";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";

type CartItem = {
  id: number;
  name: string;
  partNumber: string;
  specs: string;
  price: number;
  quantity: number;
  image: string;
};

const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: "Arduino Uno R3 Microcontroller",
    partNumber: "A000066",
    specs: "ATmega328P, 16MHz, 32KB Flash",
    price: 24.99,
    quantity: 2,
    image: "/51KuwK+TZVL_.jpg",
  },
  {
    id: 2,
    name: "10kΩ Resistor (Pack of 100)",
    partNumber: "RES-10K-100",
    specs: "1/4W, 5% tolerance, carbon film",
    price: 4.5,
    quantity: 5,
    image: "/51KuwK+TZVL_.jpg",
  },
  {
    id: 3,
    name: "USB-C to USB-A Cable 1m",
    partNumber: "CAB-USBC-1M",
    specs: "USB 2.0, 480 Mbps, 60W PD",
    price: 6.99,
    quantity: 1,
    image: "/51KuwK+TZVL_.jpg",
  },
];

const SHIPPING = 5.99;

function CartPage() {
  const [items, setItems] = useState<CartItem[]>(initialCartItems);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const defaultAddressId =
    addresses.find((address) => address.active)?.id ?? addresses[0]?.id ?? null;
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    defaultAddressId,
  );
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const [isAddAddressDialogOpen, setIsAddAddressDialogOpen] = useState(false);

  const selectedAddress = addresses.find(
    (address) => address.id === selectedAddressId,
  );

  const openAddressDialog = () => {
    setIsAddressDialogOpen(true);
  };

  const handleAddNewAddress = (data: AddressFormData) => {
    const nextId = addresses.length
      ? Math.max(...addresses.map((address) => address.id)) + 1
      : 1;
    const newAddress: Address = { id: nextId, ...data, active: false };
    setAddresses((previous) => [...previous, newAddress]);
  };

  const handleSelectAddressSave = (
    selectedId: number,
    updateDefaultFlag: boolean,
  ) => {
    setSelectedAddressId(selectedId);
    if (updateDefaultFlag) {
      setAddresses((previous) =>
        previous.map((address) => ({
          ...address,
          active: address.id === selectedId,
        })),
      );
    }
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const discount = promoApplied ? subtotal * 0.1 : 0;

  const updateQuantity = (id: number, delta: number) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setItems((previous) => previous.filter((item) => item.id !== id));
  };

  const applyPromo = () => {
    if (promoCode.trim().toLowerCase() === "save10") {
      setPromoApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Looks like you haven't added any parts yet."
        actionLabel="Continue shopping"
        actionHref="/products"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-6 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Cart</h1>
        <p className="text-sm text-muted-foreground">
          Review your items before checkout.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card size="sm">
            <CardContent className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium">Shipping to</p>
                <p className="text-sm text-muted-foreground">
                  {selectedAddress
                    ? `${selectedAddress.to}, ${selectedAddress.line1}`
                    : "No address selected"}
                  <br />
                  {selectedAddress
                    ? `${selectedAddress.line2}, ${selectedAddress.state} ${selectedAddress.pin}`
                    : ""}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={openAddressDialog}>
                Change
              </Button>
            </CardContent>
          </Card>

          <SelectAddressDialog
            open={isAddressDialogOpen}
            onOpenChange={setIsAddressDialogOpen}
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            onSave={handleSelectAddressSave}
            onAddNew={() => setIsAddAddressDialogOpen(true)}
          />

          <AddAddressDialog
            open={isAddAddressDialogOpen}
            onOpenChange={setIsAddAddressDialogOpen}
            onAdd={handleAddNewAddress}
          />

          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={updateQuantity}
              onRemove={removeItem}
            />
          ))}
        </div>

        <OrderSummary
          items={items}
          shippingPrice={SHIPPING}
          discount={discount}
          promoCode={promoCode}
          onPromoCodeChange={setPromoCode}
          onApplyPromo={applyPromo}
          promoApplied={promoApplied}
          showPromo
          footer={
            <Link
              href="/checkout"
              className={cn(buttonVariants({ size: "lg" }), "w-full")}
            >
              Proceed to checkout
            </Link>
          }
        />
      </div>
    </div>
  );
}

export default CartPage;
