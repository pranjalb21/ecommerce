import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Camera, Save, X } from "lucide-react";
import Image from "next/image";
import React, {
  ChangeEvent,
  Dispatch,
  FormEvent,
  SetStateAction,
  useRef,
  useState,
} from "react";

const initialProfileDetails = {
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "+1 (555) 000-0000",
};

function ProfileChangeForm({
  isProfileEditing,
  setIsProfileEditing,
}: {
  isProfileEditing: boolean;
  setIsProfileEditing: Dispatch<SetStateAction<boolean>>;
}) {
  const [profileDetails, setProfileDetails] = useState(initialProfileDetails);
  const [photoSrc, setPhotoSrc] = useState("/51KuwK+TZVL_.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleProfileDetailsChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setProfileDetails((previous) => ({ ...previous, [name]: value }));
  };

  const handleProfileDetailsSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsProfileEditing(false);
  };

  const handleProfileDetailsChangeCancel = () => {
    setProfileDetails(initialProfileDetails);
    setIsProfileEditing(false);
  };

  const handlePhotoButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setPhotoSrc(previewUrl);
  };

  return (
    <div className="grid gap-6 md:grid-cols-[120px_1fr]">
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          <Image
            src={photoSrc}
            alt="Profile photo"
            width={96}
            height={96}
            className="rounded-full object-cover ring-1 ring-border"
          />
          {isProfileEditing && (
            <>
              <Button
                type="button"
                size="icon-xs"
                variant="secondary"
                className="absolute bottom-0 right-0 rounded-full"
                aria-label="Change profile photo"
                onClick={handlePhotoButtonClick}
              >
                <Camera />
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
            </>
          )}
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Profile photo
        </p>
      </div>

      <Separator className="md:hidden" />
      <form onSubmit={handleProfileDetailsSave} className="space-y-6">
        <FieldSet>
          <FieldLegend className="sr-only">Profile details</FieldLegend>
          <FieldGroup>
            <Field data-disabled={!isProfileEditing}>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                value={profileDetails.name}
                onChange={handleProfileDetailsChange}
                disabled={!isProfileEditing}
                autoComplete="name"
              />
            </Field>
            <Field data-disabled={!isProfileEditing}>
              <FieldLabel htmlFor="email">Email Address</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                value={profileDetails.email}
                onChange={handleProfileDetailsChange}
                disabled={!isProfileEditing}
                autoComplete="email"
              />
            </Field>
            <Field data-disabled={!isProfileEditing}>
              <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={profileDetails.phone}
                onChange={handleProfileDetailsChange}
                disabled={!isProfileEditing}
                autoComplete="tel"
                pattern="[0-9+() -]{7,20}"
              />
            </Field>
          </FieldGroup>
        </FieldSet>

        {isProfileEditing && (
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleProfileDetailsChangeCancel}
              className="cursor-pointer"
            >
              <X />
              Cancel
            </Button>
            <Button type="submit" className="cursor-pointer">
              <Save />
              Save
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}

export default ProfileChangeForm;
