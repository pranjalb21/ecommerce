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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

type NotificationPrefs = {
  orderUpdates: boolean;
  promotional: boolean;
  sms: boolean;
};

const defaultPrefs: NotificationPrefs = {
  orderUpdates: true,
  promotional: true,
  sms: false,
};

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="space-y-0.5">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-primary" : "bg-muted"
        }`}
      >
        <span
          className={`inline-block size-4 transform rounded-full bg-background shadow transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

function NotificationSection() {
  const [committed, setCommitted] = useState<NotificationPrefs>(defaultPrefs);
  const [pending, setPending] = useState<NotificationPrefs>(defaultPrefs);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const hasPendingChange =
    pending.orderUpdates !== committed.orderUpdates ||
    pending.promotional !== committed.promotional ||
    pending.sms !== committed.sms;

  const updatePending = (key: keyof NotificationPrefs) => {
    setPending((previous) => ({ ...previous, [key]: !previous[key] }));
  };

  const handleCancel = () => {
    setPending(committed);
  };

  const handleSave = () => {
    setIsConfirmOpen(true);
  };

  const handleConfirm = () => {
    setCommitted(pending);
    setIsConfirmOpen(false);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Manage how you receive updates.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Toggle
            checked={pending.orderUpdates}
            onChange={() => updatePending("orderUpdates")}
            label="Order updates"
            description="Receive updates about your orders."
          />
          <Toggle
            checked={pending.promotional}
            onChange={() => updatePending("promotional")}
            label="Promotional emails"
            description="Receive offers and promotions."
          />
          <Toggle
            checked={pending.sms}
            onChange={() => updatePending("sms")}
            label="SMS alerts"
            description="Receive text message alerts."
          />

          {hasPendingChange && (
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={handleCancel}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleSave}>
                Save
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm changes</DialogTitle>
            <DialogDescription>
              Save your notification preferences?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="ml-auto grid w-1/2 grid-cols-2 gap-2 sm:w-1/2">
            <Button
              variant="outline"
              onClick={() => setIsConfirmOpen(false)}
              className="w-full"
            >
              Cancel
            </Button>
            <Button onClick={handleConfirm} className="w-full">
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default NotificationSection;
