"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { SheetClose } from "@/components/ui/sheet";

function MobileNavIcon({
  item,
}: {
  item: {
    name: string;
    href: string;
    component: ReactNode;
  };
}) {
  const pathName = usePathname();
  return (
    <li key={item.name}>
      <SheetClose
        render={
          <Link
            href={item.href}
            className={`hover:bg-muted hover:text-primary flex gap-4 p-2 px-5 items-center ${pathName === item.href ? "bg-muted text-primary" : ""}`}
          />
        }
      >
        <span>{item.component}</span>
        <span>{item.name}</span>
      </SheetClose>
    </li>
  );
}

export default MobileNavIcon;
