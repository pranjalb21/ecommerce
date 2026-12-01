"use client";

import { Suspense } from "react";
import AddressSection from "../_components/address-section";
import ProfileSection from "../_components/profile-section";

function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 space-y-4">
      <ProfileSection />
      <Suspense fallback={null}>
        <AddressSection />
      </Suspense>
    </div>
  );
}

export default ProfilePage;
