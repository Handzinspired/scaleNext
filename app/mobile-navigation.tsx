"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/about", label: "About" },
  { href: "/businesses", label: "For Businesses" },
  { href: "/consultants", label: "For Experts" },
  { href: "https://tally.so/r/xVYe8G", label: "Contact", external: true },
];

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector("a")?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return <div className="mobile-nav">
    <button ref={toggleRef} className="mobile-nav-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen(!open)}>
      {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
      <span>{open ? "Close" : "Menu"}</span>
    </button>
    {open && <>
      <button className="mobile-nav-backdrop" type="button" tabIndex={-1} aria-label="Close navigation menu" onClick={() => setOpen(false)} />
      <nav ref={panelRef} id="mobile-navigation" className="mobile-nav-panel" aria-label="Mobile navigation">
        {links.map(({ href, label, external }) => external
          ? <a key={href} href={href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{label}</a>
          : <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Button asChild className="mobile-nav-cta"><a href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Share your interest</a></Button>
      </nav>
    </>}
  </div>;
}
