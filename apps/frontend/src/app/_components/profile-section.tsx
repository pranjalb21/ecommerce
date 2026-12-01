import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Pencil } from "lucide-react";
import { useState } from "react";
import ProfileChangeForm from "./profile-change-form";

function ProfileSection() {
  const [isProfileEditing, setIsProfileEditing] = useState(false);
  return (
    <section>
      <div className="mb-6 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground">
          View and update your personal information.
        </p>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="space-y-1">
            <CardTitle>Profile information</CardTitle>
            <CardDescription>
              Keep your name and contact details up to date.
            </CardDescription>
          </div>
          {!isProfileEditing && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsProfileEditing(true)}
              className="cursor-pointer"
            >
              <Pencil />
              Edit
            </Button>
          )}
        </CardHeader>

        <CardContent>
          <ProfileChangeForm
            isProfileEditing={isProfileEditing}
            setIsProfileEditing={setIsProfileEditing}
          />
        </CardContent>
      </Card>
    </section>
  );
}

export default ProfileSection;
