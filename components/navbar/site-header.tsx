"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar/navbar";
import { SearchBar } from "@/components/navbar/search-bar";
import { company } from "@/data/company";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-md">
      <div className="border-b border-border/80 bg-primary text-primary-foreground">
        <Container className="flex h-8 items-center justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.18em]">
          <p className="truncate">Complimentary shipping on orders over $75</p>
          <p className="hidden truncate sm:block">
            {company.address.city}, {company.address.state}
          </p>
          <a
            href={`mailto:${company.email}`}
            className="hidden truncate underline-offset-4 hover:underline md:block"
          >
            {company.email}
          </a>
        </Container>
      </div>
      <Navbar searchOpen={searchOpen} onToggleSearch={() => setSearchOpen((open) => !open)} />
      {searchOpen && <SearchBar onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
