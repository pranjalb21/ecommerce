import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Image from "next/image";

function ProfilePage() {
  return (
    <section className="profile bg-red-300 grid grid-cols-2 p-4">
      <Image
        src="/51KuwK+TZVL_.jpg"
        alt="Profile Image"
        height={200}
        width={200}
        className="rounded-full self-end"
      />
      <form action="">
        <FieldSet>
          <FieldLegend>Profile</FieldLegend>
          <FieldDescription>
            Profile Information{" "}
            <div className="grid grid-cols-2">
              <Button>Edit</Button>
              <Button>Cancel</Button>
            </div>
          </FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel>Full Name</FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                // area-invalid={Boolean(emailError)}
              />
            </Field>
            <Field>
              <FieldLabel>Email Address</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
              />
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </section>
  );
}

export default ProfilePage;
