"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, Phone, Calendar, ChevronDown } from "lucide-react";

const navItems = [
  {
    label: "Personal",
    fullLabel: "Personal & Families",
    href: "/consumer",
    children: [
      { label: "Family & Parenting", href: "/consumer/family-law" },
      { label: "Family Violence", href: "/consumer/family-violence" },
      { label: "Criminal Defence", href: "/consumer/criminal-law" },
      { label: "Wills & Estates", href: "/consumer/wills-estates" },
    ],
  },
  {
    label: "Business",
    fullLabel: "Business",
    href: "/business",
    children: [
      { label: "Commercial & Contracts", href: "/business/commercial-contracts" },
      { label: "Employment & Workplace", href: "/business/employment" },
      { label: "Disputes & Litigation", href: "/business/disputes" },
      { label: "Compliance & Risk", href: "/business/compliance" },
    ],
  },
  { label: "About Us", fullLabel: "About Us", href: "/model" },
  { label: "Legal Tech", fullLabel: "Legal Tech", href: "/ai" },
  { label: "Resources", fullLabel: "Resources", href: "/resources" },
  { label: "Our Team", fullLabel: "Our Team", href: "/team" },
  { label: "Pricing", fullLabel: "Pricing", href: "/fees" },
  { label: "Contact", fullLabel: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="container-wide section-padding">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-lg" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
              TFA
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-bold" style={{ color: "var(--color-tfa-navy)" }}>TFA Legal</div>
              <div className="text-[10px] tracking-wider uppercase text-muted-foreground -mt-0.5">Law + Wellbeing</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center" role="navigation" aria-label="Main navigation">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-medium whitespace-nowrap text-foreground/75 hover:text-foreground transition-colors rounded-md hover:bg-muted"
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3 ml-0.5 opacity-60" />}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-0 w-56 bg-white rounded-lg shadow-lg border border-border py-2 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-muted transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+61391234567" className="flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">Call Now</span>
            </a>
            <Button asChild style={{ backgroundColor: "var(--color-tfa-navy)" }} className="hover:opacity-90">
              <Link href="/contact">
                <Calendar className="w-4 h-4 mr-2" />
                Book Free Consultation
              </Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="flex lg:hidden items-center gap-2">
            <a href="tel:+61391234567" className="p-2 rounded-md hover:bg-muted transition-colors" aria-label="Call TFA Legal">
              <Phone className="w-5 h-5" />
            </a>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 overflow-y-auto">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-1 mt-8">
                  {navItems.map((item) => (
                    <div key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2.5 text-base font-medium text-foreground hover:bg-muted rounded-md transition-colors"
                      >
                        {item.fullLabel}
                      </Link>
                      {item.children && (
                        <div className="ml-4 border-l border-border pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 px-3 space-y-3">
                  <Button asChild className="w-full" style={{ backgroundColor: "var(--color-tfa-navy)" }}>
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Free Consultation
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <a href="tel:+61391234567">
                      <Phone className="w-4 h-4 mr-2" />
                      Call (03) 9123 4567
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
