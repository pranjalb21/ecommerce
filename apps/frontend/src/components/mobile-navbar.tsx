import React, { Suspense } from "react";
import NavSearch from "./nav-search";
import { Menu } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { getCopyrightYear } from "./copyright-year";
import MobileNavIcon from "./mobile-nav-icon";

async function MobileNavbar({
  optionItems,
}: {
  optionItems: { name: string; href: string; component: React.ReactNode }[];
}) {
  const year = await getCopyrightYear();
  return (
    <div className="relative flex w-full items-center gap-2">
      <h1 className="shrink-0 sm:text-xl font-bold">
        <Link href="/">My App</Link>
      </h1>
      <div className="flex flex-1 items-center justify-end gap-2">
        <Suspense fallback={null}>
          <NavSearch />
        </Suspense>
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className=""
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            }
          />
          <SheetContent>
            <SheetHeader>
              <SheetTitle className="text-lg font-semibold">
                <Link href="/">My App</Link>
              </SheetTitle>
            </SheetHeader>

            <ul className="flex flex-col justify-between gap-1">
              {optionItems.map((item) => (
                <MobileNavIcon item={item} key={item.name} />
              ))}
            </ul>
            <SheetFooter>
              <p className="italic text-sm">My App &copy; {year}</p>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}

export default MobileNavbar;
