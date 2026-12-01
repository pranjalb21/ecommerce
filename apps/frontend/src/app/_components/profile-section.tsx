import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Pencil, RotateCcwKey } from "lucide-react";
import { useState } from "react";
import PasswordChangeForm from "./password-change-form";
import ProfileChangeForm from "./profile-change-form";

function ProfileSection() {
  const [isProfileEditing, setIsProfileEditing] = useState(false);
  const [isPasswordChanging, setIsPasswordChanging] = useState(false);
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
            {isPasswordChanging ? (
              <>
                <CardTitle>Update Password</CardTitle>
                <CardDescription>
                  Use your current password for password reset.
                </CardDescription>
              </>
            ) : (
              <>
                <CardTitle>Profile information</CardTitle>
                <CardDescription>
                  Keep your name and contact details up to date.
                </CardDescription>
              </>
            )}
          </div>
          <div className="space-x-3 grid md:grid-cols-2 gap-2">
            {!isProfileEditing && !isPasswordChanging && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsProfileEditing(true)}
                className="cursor-pointer w-full"
              >
                <Pencil />
                Edit
              </Button>
            )}
            {!isPasswordChanging && !isProfileEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPasswordChanging(true)}
                className="cursor-pointer"
              >
                <RotateCcwKey />
                Change Password
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {isPasswordChanging ? (
            <PasswordChangeForm
              isPasswordChanging={isPasswordChanging}
              setIsPasswordChanging={setIsPasswordChanging}
            />
          ) : (
            <ProfileChangeForm
              isProfileEditing={isProfileEditing}
              setIsProfileEditing={setIsProfileEditing}
            />
          )}
        </CardContent>
      </Card>
    </section>
  );
}

export default ProfileSection;
