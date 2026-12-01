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
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { type Address } from "./address-section";

function SelectAddressDialog({
  open,
  onOpenChange,
  addresses,
  selectedAddressId,
  onSave,
  onAddNew,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addresses: Address[];
  selectedAddressId: number | null;
  onSave: (selectedId: number, updateDefault: boolean) => void;
  onAddNew: () => void;
}) {
  const [pendingId, setPendingId] = useState<number | null>(selectedAddressId);
  const [updateDefault, setUpdateDefault] = useState(false);

  useEffect(() => {
    if (open) {
      setPendingId(selectedAddressId);
      setUpdateDefault(false);
    }
  }, [open, selectedAddressId]);

  const handleSave = () => {
    if (pendingId === null) return;
    onSave(pendingId, updateDefault);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Select delivery address</DialogTitle>
          <DialogDescription>
            Choose an address for this order.
          </DialogDescription>
        </DialogHeader>

        <RadioGroup
          value={pendingId ? String(pendingId) : undefined}
          onValueChange={(value) => setPendingId(Number(value))}
          className="gap-3"
        >
          {addresses.map((address) => {
            const id = `select-address-${address.id}`;
            return (
              <FieldLabel htmlFor={id} key={address.id} className="cursor-pointer">
                <Field orientation="horizontal">
                  <RadioGroupItem id={id} value={String(address.id)} />
                  <FieldContent>
                    <FieldTitle>{address.to || "Untitled address"}</FieldTitle>
                    <FieldDescription>
                      {address.line1}
                      <br />
                      {address.line2}, {address.state} {address.pin}
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            );
          })}
        </RadioGroup>

        <Button
          variant="outline"
          size="sm"
          onClick={onAddNew}
          className="w-full"
        >
          <Plus />
          Add new address
        </Button>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={updateDefault}
            onChange={(event) => setUpdateDefault(event.target.checked)}
          />
          Set as default delivery address
        </label>

        <DialogFooter className="ml-auto grid w-1/2 grid-cols-2 gap-2 sm:w-1/2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full"
          >
            Cancel
          </Button>
          <Button onClick={handleSave} className="w-full">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default SelectAddressDialog;
