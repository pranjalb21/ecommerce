"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { ChangeEvent, useState } from "react";

export type AddressFormData = {
  to: string;
  contact: string;
  email: string;
  line1: string;
  line2: string;
  district: string;
  state: string;
  pin: string;
};

const emptyAddress: AddressFormData = {
  to: "",
  contact: "",
  email: "",
  line1: "",
  line2: "",
  district: "",
  state: "",
  pin: "",
};

function AddAddressDialog({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (data: AddressFormData) => void;
}) {
  const [newAddress, setNewAddress] = useState<AddressFormData>(emptyAddress);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setNewAddress((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = () => {
    onAdd(newAddress);
    setNewAddress(emptyAddress);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setNewAddress(emptyAddress);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add new address</DialogTitle>
          <DialogDescription>
            Enter the details for your new delivery address.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <Field>
            <FieldLabel htmlFor="new-to">Full name</FieldLabel>
            <Input
              id="new-to"
              name="to"
              value={newAddress.to}
              onChange={handleChange}
              autoComplete="name"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="new-contact">Phone</FieldLabel>
              <Input
                id="new-contact"
                name="contact"
                value={newAddress.contact}
                onChange={handleChange}
                autoComplete="tel"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="new-email">Email</FieldLabel>
              <Input
                id="new-email"
                name="email"
                type="email"
                value={newAddress.email}
                onChange={handleChange}
                autoComplete="email"
              />
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="new-line1">Address line 1</FieldLabel>
            <Input
              id="new-line1"
              name="line1"
              value={newAddress.line1}
              onChange={handleChange}
              autoComplete="address-line1"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="new-line2">Address line 2</FieldLabel>
            <Input
              id="new-line2"
              name="line2"
              value={newAddress.line2}
              onChange={handleChange}
              autoComplete="address-line2"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field>
              <FieldLabel htmlFor="new-district">District</FieldLabel>
              <Input
                id="new-district"
                name="district"
                value={newAddress.district}
                onChange={handleChange}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="new-state">State</FieldLabel>
              <Input
                id="new-state"
                name="state"
                value={newAddress.state}
                onChange={handleChange}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="new-pin">PIN code</FieldLabel>
              <Input
                id="new-pin"
                name="pin"
                value={newAddress.pin}
                onChange={handleChange}
                autoComplete="postal-code"
              />
            </Field>
          </div>
        </div>

        <DialogFooter className="ml-auto grid w-1/2 grid-cols-2 gap-2 sm:w-1/2">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="w-full"
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="w-full">
            Save address
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddAddressDialog;
