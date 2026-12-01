"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Plus, Save, X } from "lucide-react";
import { useState } from "react";
import AddAddressDialog, { AddressFormData } from "./add-address-dialog";

export type Address = {
  id: number;
  to: string;
  contact: string;
  email: string;
  line1: string;
  line2: string;
  district: string;
  state: string;
  pin: string;
  active: boolean;
};

export const initialAddresses: Address[] = [
  {
    id: 1,
    to: "Pranjal Gain",
    contact: "9800384120",
    email: "pranjalgain@gmail.com",
    line1: "C/O - Manojit Ghosh, Kancharipara",
    line2: "Basirhat, North 24 Parganas",
    district: "North 24 Parganas",
    state: "West Bengal",
    pin: "743411",
    active: true,
  },
  {
    id: 2,
    to: "Pranjal Gain",
    contact: "9800384120",
    email: "pranjalgain@gmail.com",
    line1: "C/O - Manojit Ghosh, Kancharipara",
    line2: "Basirhat, North 24 Parganas",
    district: "North 24 Parganas",
    state: "West Bengal",
    pin: "743411",
    active: false,
  },
];

function formatAddress(address: Address): string[] {
  return [
    address.line1,
    `${address.line2}, ${address.district}`.replace(/^, |, $/, ""),
    `${address.state}, ${address.pin}`.replace(/^, |, $/, ""),
    address.contact,
    address.email,
  ].filter(Boolean);
}

function toAddress(data: AddressFormData, id: number): Address {
  return { id, ...data, active: false };
}

function AddressSection() {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const activeId = addresses.find((address) => address.active)?.id ?? null;
  const displayedId = pendingId ?? activeId;
  const hasPending = pendingId !== null && pendingId !== activeId;

  const handleSelect = (value: string) => {
    const selectedId = Number(value);
    if (selectedId === activeId) {
      setPendingId(null);
    } else {
      setPendingId(selectedId);
    }
  };

  const handleSaveSelection = () => {
    if (pendingId === null) return;
    setAddresses((previous) =>
      previous.map((address) => ({
        ...address,
        active: address.id === pendingId,
      })),
    );
    setPendingId(null);
  };

  const handleCancelSelection = () => {
    setPendingId(null);
  };

  const handleAddAddress = (data: AddressFormData) => {
    const nextId = addresses.length
      ? Math.max(...addresses.map((address) => address.id)) + 1
      : 1;
    setAddresses((previous) => [...previous, toAddress(data, nextId)]);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <CardTitle>Addresses</CardTitle>
          <CardDescription>
            Choose a default delivery address for your orders.
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsDialogOpen(true)}
        >
          <Plus />
          Add address
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        <RadioGroup
          value={displayedId ? String(displayedId) : undefined}
          onValueChange={handleSelect}
          className="gap-3"
        >
          {addresses.map((address) => {
            const id = `address-${address.id}`;
            return (
              <FieldLabel htmlFor={id} key={address.id} className="cursor-pointer">
                <Field orientation="horizontal">
                  <RadioGroupItem id={id} value={String(address.id)} />
                  <FieldContent>
                    <FieldTitle>{address.to || "Untitled address"}</FieldTitle>
                    <FieldDescription>
                      {formatAddress(address).map((line, index) => (
                        <span key={index}>
                          {index > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            );
          })}
        </RadioGroup>

        {hasPending && (
          <div className="ml-auto grid w-1/2 grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancelSelection}
              className="cursor-pointer w-full"
            >
              <X />
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSaveSelection}
              className="cursor-pointer w-full"
            >
              <Save />
              Save
            </Button>
          </div>
        )}
      </CardContent>

      <AddAddressDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAdd={handleAddAddress}
      />
    </Card>
  );
}

export default AddressSection;
