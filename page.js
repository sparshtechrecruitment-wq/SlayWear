import { Heart, ShieldCheck, Gem, Package, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg-blob"></div>
        <div className="container hero-grid">
          <div className="hero-content">
            <h1>Everyday Fashion, <i>Elevated</i></h1>
            <p>Discover a curated collection of trendy clothing and accessories designed for modern comfort and timeless style.</p>
            <div className="hero-buttons">
              <Link href="/shop" className="btn btn-primary">Shop Collection</Link>
              <Link href="/shop?filter=new" className="btn btn-outline">Explore New Arrivals</Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" alt="Premium Fashion Collection" />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Curated Collections</h2>
            <p className="section-subtitle">Explore our handpicked selections tailored for every occasion and season.</p>
          </div>
          <div className="category-grid">
            <Link href="/shop?category=womens" className="category-card">
              <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" alt="Women's Wear" />
              <div className="category-overlay">
                <h3>Women&apos;s Wear</h3>
                <span className="category-link">Shop Now &rarr;</span>
              </div>
            </Link>
            <Link href="/shop?category=indian" className="category-card">
              <img src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop" alt="Indian Wear" />
              <div className="category-overlay">
                <h3>Indian Wear</h3>
                <span className="category-link">Shop Now &rarr;</span>
              </div>
            </Link>
            <Link href="/shop?category=bottom" className="category-card">
              <img src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop" alt="Bottom Wear" />
              <div className="category-overlay">
                <h3>Bottom Wear</h3>
                <span className="category-link">Shop Now &rarr;</span>
              </div>
            </Link>
            <Link href="/shop?category=accessories" className="category-card">
              <img src="https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1000&auto=format&fit=crop" alt="Accessories" />
              <div className="category-overlay">
                <h3>Accessories</h3>
                <span className="category-link">Shop Now &rarr;</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest Arrivals</h2>
            <p className="section-subtitle">Be the first to wear our newest additions, crafted with precision and style.</p>
          </div>
          <div className="product-grid">
            {/* Dummy Product 1 */}
            <div className="product-card">
              <div className="product-image-container">
                <span className="badge">NEW</span>
                <button className="wishlist-btn" aria-label="Add to Wishlist"><Heart size={18} /></button>
                <img src="https://images.unsplash.com/photo-1583391733959-f18306364653?q=80&w=800&auto=format&fit=crop" alt="Cotton Printed Kurti" />
                <div className="add-cart-overlay">
                  <button className="btn-add-cart">Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <div className="product-category">Women&apos;s Wear</div>
                <h3 className="product-title">Cotton Printed Kurti</h3>
                <div className="product-price">
                  <span className="price-current">₹599</span>
                  <span className="price-old">₹799</span>
                </div>
              </div>
            </div>
            
            {/* Dummy Product 2 */}
            <div className="product-card">
              <div className="product-image-container">
                <button className="wishlist-btn" aria-label="Add to Wishlist"><Heart size={18} /></button>
                <img src="https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800&auto=format&fit=crop" alt="Floral Crop Top" />
                <div className="add-cart-overlay">
                  <button className="btn-add-cart">Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <div className="product-category">Tops</div>
                <h3 className="product-title">Floral Crop Top</h3>
                <div className="product-price">
                  <span className="price-current">₹299</span>
                </div>
              </div>
            </div>
            
            {/* Dummy Product 3 */}
            <div className="product-card">
              <div className="product-image-container">
                <span className="badge" style={{ backgroundColor: '#1A1A1A', color: 'white' }}>15% OFF</span>
                <button className="wishlist-btn" aria-label="Add to Wishlist"><Heart size={18} /></button>
                <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop" alt="High Waist Denim" />
                <div className="add-cart-overlay">
                  <button className="btn-add-cart">Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <div className="product-category">Bottom Wear</div>
                <h3 className="product-title">High Waist Denim</h3>
                <div className="product-price">
                  <span className="price-current">₹899</span>
                  <span className="price-old">₹1050</span>
                </div>
              </div>
            </div>
            
            {/* Dummy Product 4 */}
            <div className="product-card">
              <div className="product-image-container">
                <button className="wishlist-btn" aria-label="Add to Wishlist"><Heart size={18} /></button>
                <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop" alt="Classic White Shirt" />
                <div className="add-cart-overlay">
                  <button className="btn-add-cart">Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <div className="product-category">Essentials</div>
                <h3 className="product-title">Classic White Shirt</h3>
                <div className="product-price">
                  <span className="price-current">₹699</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/shop?filter=new" className="btn btn-outline">View All Collection</Link>
          </div>
        </div>
      </section>

      {/* Why Shop With Us Section */}
      <section className="features-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">The Slaywear Promise</h2>
            <p className="section-subtitle">Experience the difference with our commitment to quality, affordability, and exceptional service.</p>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon-wrapper"><ShieldCheck size={32} /></div>
              <h4>Premium Quality</h4>
              <p>Handpicked fabrics and meticulous stitching for lasting comfort.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper"><Gem size={32} /></div>
              <h4>Accessible Luxury</h4>
              <p>High-end fashion aesthetics tailored to fit your everyday budget.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper"><Package size={32} /></div>
              <h4>Seamless Experience</h4>
              <p>From browsing to unboxing, enjoy a frictionless shopping journey.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon-wrapper"><HeartHandshake size={32} /></div>
              <h4>Personal Touch</h4>
              <p>A home-based brand that genuinely cares about every single customer.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
