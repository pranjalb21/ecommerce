import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { EyeIcon, EyeOffIcon, Save, X } from "lucide-react";
import {
  ChangeEvent,
  Dispatch,
  FormEvent,
  SetStateAction,
  useState,
} from "react";

const initialPasswordDetails = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

function PasswordChangeForm({
  isPasswordChanging,
  setIsPasswordChanging,
}: {
  isPasswordChanging: boolean;
  setIsPasswordChanging: Dispatch<SetStateAction<boolean>>;
}) {
  const [passwordDetails, setPasswordDetails] = useState(
    initialPasswordDetails,
  );
  const [currentPasswordShow, setCurrentPasswordShow] = useState(false);
  const [newPasswordShow, setNewPasswordShow] = useState(false);
  const [confirmPasswordShow, setConfirmPasswordShow] = useState(false);

  const handlePasswordDetailsChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    setPasswordDetails((previous) => ({ ...previous, [name]: value }));
  };

  const handlePasswordSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPasswordChanging(false);
    setPasswordDetails(initialPasswordDetails);
  };

  const handlePasswordChangeCancel = () => {
    setPasswordDetails(initialPasswordDetails);
    setIsPasswordChanging(false);
  };

  return (
    <form onSubmit={handlePasswordSave} className="space-y-6  md:col-span-2">
      <FieldSet>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="currentPassword"
                name="currentPassword"
                type={currentPasswordShow ? "text" : "password"}
                onChange={handlePasswordDetailsChange}
                value={passwordDetails.currentPassword}
                autoComplete="current-password"
                placeholder="Enter your current passsword"
              />
              <InputGroupAddon align="inline-end">
                {currentPasswordShow ? (
                  <EyeOffIcon
                    className="cursor-pointer"
                    onClick={() => setCurrentPasswordShow((prev) => !prev)}
                  />
                ) : (
                  <EyeIcon
                    className="cursor-pointer"
                    onClick={() => setCurrentPasswordShow((prev) => !prev)}
                  />
                )}
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="newPassword"
                name="newPassword"
                type={newPasswordShow ? "text" : "password"}
                onChange={handlePasswordDetailsChange}
                value={passwordDetails.newPassword}
              />
              <InputGroupAddon align="inline-end">
                {newPasswordShow ? (
                  <EyeOffIcon
                    className="cursor-pointer"
                    onClick={() => setNewPasswordShow((prev) => !prev)}
                  />
                ) : (
                  <EyeIcon
                    className="cursor-pointer"
                    onClick={() => setNewPasswordShow((prev) => !prev)}
                  />
                )}
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="confirmPassword"
                name="confirmPassword"
                type={confirmPasswordShow ? "text" : "password"}
                onChange={handlePasswordDetailsChange}
                value={passwordDetails.confirmPassword}
              />
              <InputGroupAddon align="inline-end">
                {confirmPasswordShow ? (
                  <EyeOffIcon
                    className="cursor-pointer"
                    onClick={() => setConfirmPasswordShow((prev) => !prev)}
                  />
                ) : (
                  <EyeIcon
                    className="cursor-pointer"
                    onClick={() => setConfirmPasswordShow((prev) => !prev)}
                  />
                )}
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </FieldGroup>
      </FieldSet>
      {isPasswordChanging && (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={handlePasswordChangeCancel}
            className="cursor-pointer"
          >
            <X />
            Cancel
          </Button>
          <Button variant="default" className="cursor-pointer">
            <Save />
            Save
          </Button>
        </div>
      )}
    </form>
  );
}

export default PasswordChangeForm;
