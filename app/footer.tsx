import Image from "next/image";
import Link from "next/link";
export default function Footer() {
 return <footer className="footer"><div className="footer-inner">
  <div className="footer-brand"><Image src="/scalenext-logo-white.png" alt="ScaleNext" width={245} height={70} className="footer-logo"/><p>The Business Growth Infrastructure for Africa.</p></div>
  <div className="footer-links"><Link href="/about">About</Link><Link href="/businesses">For Businesses</Link><Link href="/consultants">For Experts</Link><a href="https://tally.so/r/xVYe8G" target="_blank" rel="noopener noreferrer">Contact</a><a href="https://www.instagram.com/scalenext.africa/" target="_blank" rel="noopener noreferrer">Instagram</a></div>
  <small>© {new Date().getFullYear()} ScaleNext. All rights reserved.</small>
 </div></footer>;
}
