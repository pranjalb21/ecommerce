import AccountTab from "@/app/_components/account-tabs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account | VOLTCORE",
};

export default function AccountPage() {
  return (
    <>
      <AccountTab />
    </>
  );
}
