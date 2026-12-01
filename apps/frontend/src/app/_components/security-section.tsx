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
import { RotateCcwKey } from "lucide-react";
import { useState } from "react";
import PasswordChangeForm from "./password-change-form";

function SecuritySection() {
  const [isPasswordChanging, setIsPasswordChanging] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [pendingTwoFactor, setPendingTwoFactor] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const hasPendingChange = pendingTwoFactor !== twoFactorEnabled;

  const handleToggle = () => {
    setPendingTwoFactor((previous) => !previous);
  };

  const handleCancel = () => {
    setPendingTwoFactor(twoFactorEnabled);
  };

  const handleSave = () => {
    setIsConfirmOpen(true);
  };

  const handleConfirm = () => {
    setTwoFactorEnabled(pendingTwoFactor);
    setIsConfirmOpen(false);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="space-y-1">
            <CardTitle>Password</CardTitle>
            <CardDescription>
              Update your password to keep your account secure.
            </CardDescription>
          </div>
          {!isPasswordChanging && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsPasswordChanging(true)}
            >
              <RotateCcwKey />
              Change password
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {isPasswordChanging ? (
            <PasswordChangeForm
              isPasswordChanging={isPasswordChanging}
              setIsPasswordChanging={setIsPasswordChanging}
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              Your password was last updated recently.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Two-step verification</CardTitle>
          <CardDescription>
            Add an extra layer of security to your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-sm font-medium">
                {pendingTwoFactor ? "Enabled" : "Disabled"}
              </p>
              <p className="text-xs text-muted-foreground">
                {pendingTwoFactor
                  ? "You will be asked for a code when signing in."
                  : "Turn on to require a verification code at sign in."}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={pendingTwoFactor}
              onClick={handleToggle}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                pendingTwoFactor ? "bg-primary" : "bg-muted"
              }`}
            >
              <span
                className={`inline-block size-4 transform rounded-full bg-background shadow transition-transform ${
                  pendingTwoFactor ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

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
            <DialogTitle>Confirm change</DialogTitle>
            <DialogDescription>
              {pendingTwoFactor
                ? "Enable two-step verification for your account?"
                : "Disable two-step verification for your account?"}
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

export default SecuritySection;
