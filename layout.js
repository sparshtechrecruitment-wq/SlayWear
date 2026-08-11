import { Search, Heart, ShoppingBag, User, Menu, Smartphone, Camera, Globe } from 'lucide-react';
import Link from 'next/link';
import "./globals.css";

export const metadata = {
  title: "Slaywear | Everyday Fashion, Elevated",
  description: "Trendy clothing and accessories curated for modern style.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container header-content">
            <Link href="/" className="logo">Slay<span>wear.</span></Link>
            <nav className="nav-links">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/shop" className="nav-link">Shop</Link>
              <Link href="/shop?filter=new" className="nav-link">New Arrivals</Link>
              <Link href="/shop?filter=offers" className="nav-link">Offers</Link>
              <Link href="/about" className="nav-link">About Us</Link>
            </nav>
            <div className="header-actions">
              <button className="icon-btn" aria-label="Search"><Search size={20} /></button>
              <button className="icon-btn" aria-label="Wishlist"><Heart size={20} /></button>
              <button className="icon-btn" aria-label="Cart" style={{ position: 'relative' }}>
                <ShoppingBag size={20} />
                <span className="cart-badge">0</span>
              </button>
              <button className="icon-btn" aria-label="Account"><User size={20} /></button>
              <button className="mobile-menu-btn" aria-label="Menu"><Menu size={24} /></button>
            </div>
          </div>
        </header>

        <main style={{ minHeight: '80vh', paddingTop: '80px' }}>
          {children}
        </main>

        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-brand">
                <Link href="/" className="logo">Slay<span>wear.</span></Link>
                <p className="footer-desc">Curating affordable, premium fashion for your everyday life. A home-based business built with love.</p>
                <div className="social-links">
                  <a href="#" className="social-link" aria-label="WhatsApp"><Smartphone size={18} /></a>
                  <a href="#" className="social-link" aria-label="Instagram"><Camera size={18} /></a>
                  <a href="#" className="social-link" aria-label="Facebook"><Globe size={18} /></a>
                </div>
              </div>
              <div className="footer-col">
                <h4>Shop Categories</h4>
                <ul>
                  <li><Link href="/shop?category=womens">Women&apos;s Wear (Kurtis, Tops)</Link></li>
                  <li><Link href="/shop?category=indian">Indian &amp; Ethnic Wear</Link></li>
                  <li><Link href="/shop?category=bottom">Bottom Wear</Link></li>
                  <li><Link href="/shop?category=accessories">Accessories</Link></li>
                  <li><Link href="/shop?category=nightwear">Nightwear</Link></li>
                  <li><Link href="/shop?category=kids">Kids Wear</Link></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Support</h4>
                <ul>
                  <li><Link href="/contact">Contact Us</Link></li>
                  <li><Link href="/shipping">Shipping Info</Link></li>
                  <li><Link href="/return">Returns</Link></li>
                  <li><Link href="/faq">FAQ</Link></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                <ul>
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="/privacy">Privacy Policy</Link></li>
                  <li><Link href="/terms">Terms</Link></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} Slaywear. All rights reserved.</p>
              <p>Designed by SparshTech</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
