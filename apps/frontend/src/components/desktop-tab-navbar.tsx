import { Suspense } from "react";
import NavbarIcons from "./navbar-icons";
import Link from "next/link";
import NavSearch from "./nav-search";

function DesktopTabNavbar({
  optionItems,
}: {
  optionItems: { name: string; href: string; component: React.ReactNode }[];
}) {
  return (
    <>
      <div className="logo">
        <h1 className="text-2xl font-bold">
          <Link href="/">My App</Link>
        </h1>
      </div>
      <Suspense fallback={null}>
        <NavSearch />
      </Suspense>
      <div>
        <ul className="flex gap-6">
          {optionItems.map((item) => (
            <li key={item.name}>
              <Suspense fallback={null}>
                <NavbarIcons item={item} />
              </Suspense>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default DesktopTabNavbar;
