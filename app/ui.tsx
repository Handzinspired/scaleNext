import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function Header() {
  return <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand" aria-label="ScaleNext home"><Image src="/scalenext-logo.png" alt="ScaleNext — The Business Growth Infrastructure for Africa" width={245} height={70} priority /></Link>
    <nav><Link href="/about">About</Link><Link href="/businesses">For Businesses</Link><Link href="/consultants">For Experts</Link><Link href="/contact">Contact</Link></nav>
    <Button asChild size="sm"><Link className="nav-cta" href="/businesses">Share your interest</Link></Button>
  </div></header>;
}
