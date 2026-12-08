"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AddressSection from "./address-section";
import NotificationSection from "./notification-section";
import ProfileSection from "./profile-section";
import SecuritySection from "./security-section";

const tabs = [
  { id: "profile", label: "Profile" },
  { id: "address", label: "Address" },
  { id: "security", label: "Security" },
  { id: "notifications", label: "Notifications" },
  { id: "cards", label: "Saved cards" },
];

function AccountTab() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 space-y-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Account</h1>
        <p className="text-sm text-muted-foreground">
          Manage your profile, addresses, and preferences.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {activeTab === "profile" && <ProfileSection />}
      {activeTab === "address" && <AddressSection />}
      {activeTab === "security" && <SecuritySection />}
      {activeTab === "notifications" && <NotificationSection />}
      {activeTab === "cards" && (
        <Card>
          <CardHeader>
            <CardTitle>Saved cards</CardTitle>
            <CardDescription>
              Manage your saved payment methods.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">No saved cards yet.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default AccountTab;
