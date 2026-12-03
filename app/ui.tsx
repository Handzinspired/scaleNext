import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function Header() {
  return <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand" aria-label="ScaleNext home"><Image src="/scalenext-logo.png" alt="ScaleNext — The Business Growth Infrastructure for Africa" width={245} height={70} priority /></Link>
    <nav><Link href="/about">About</Link><Link href="/businesses">For Businesses</Link><Link href="/consultants">For Experts</Link><a href="https://tally.so/r/xVYe8G" target="_blank" rel="noopener noreferrer">Contact</a></nav>
    <Button asChild size="sm"><a className="nav-cta" href="https://tally.so/r/Z9apAy" target="_blank" rel="noopener noreferrer">Share your interest</a></Button>
  </div></header>;
}
