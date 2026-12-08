"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, X } from "lucide-react";
import { FormEvent, useState } from "react";


function NavSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = new URLSearchParams(
    pathName === "/products" ? searchParams.toString() : "",
  );

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = searchQuery.trim();
    if (term && term.length > 2) {
      params.set("search", term);
      params.delete("page");
      router.push(
        `/products${params.toString() ? `?${params.toString()}` : ""}`,
      );
    }
  };
  return (
    <>
      {/* Desktop / tablet inline search */}
      <div className="group/search hidden items-center relative min-w-0 w-full max-w-xl flex-1 sm:flex">
        <form className="flex items-center w-full" onSubmit={handleSearch}>
          <label htmlFor="search" className="hidden">
            Search Products
          </label>
          <Input
            id="search"
            name="search"
            placeholder="Search..."
            className="w-full pr-10 transition-[border-color,box-shadow] duration-300 ease-in-out"
            onChange={(event) => setSearchQuery(event.target.value)}
            value={searchQuery}
          />
          <Button
            type="submit"
            variant="ghost"
            size="sm"
            aria-label="Search"
            className="invisible absolute right-0 border-0 opacity-0 transition-opacity duration-300 group-focus-within/search:visible group-focus-within/search:opacity-100 cursor-pointer"
          >
            <Search className="transition-transform duration-200 group-hover/search:scale-105" />
          </Button>
        </form>
      </div>

      {/* Mobile search toggle */}
      <div className="sm:hidden">
        <Button
          variant="ghost"
          size="icon"
          aria-label={mobileOpen ? "Close search" : "Open search"}
          onClick={() => setMobileOpen((previous) => !previous)}
        >
          {mobileOpen ? <X /> : <Search />}
        </Button>
      </div>

      {/* Mobile search bar */}
      {mobileOpen && (
        <div className="absolute left-0 right-0 top-full z-50 border-b border-border bg-background p-3 shadow-md sm:hidden">
          <form className="flex items-center w-full" onSubmit={handleSearch}>
            <label htmlFor="mobile-search" className="hidden">
              Search Products
            </label>
            <Input
              id="mobile-search"
              name="search"
              placeholder="Search products..."
              className="w-full"
              onChange={(event) => setSearchQuery(event.target.value)}
              value={searchQuery}
              autoFocus
            />
          </form>
        </div>
      )}
    </>
  );
}

export default NavSearch;
