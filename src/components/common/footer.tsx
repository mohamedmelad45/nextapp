import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    // The main footer container with a dark background and top border
    <footer className="border-t border-gray-700 bg-gray-900 text-gray-400">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">

          {/* Column 1: Company Info (Span 2 columns on small/medium screens) */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="text-4xl text-green-500 mr-2">S</span>
              ShopMart
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Your one-stop destination for the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-3 text-green-500" />
                <span>123 Shop Street, October City, DC 12345</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-3 text-green-500" />
                <span>(+20) 01098333333</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-3 text-green-500" />
                <Link href="mailto:support@shopmart.com" className="hover:text-white transition-colors">
                  support@shopmart.com
                </Link>
              </div>
            </div>
          </div>

          {/* Column 2: SHOP Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">SHOP</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/category/electronics" className="hover:text-white transition-colors">Electronics</Link></li>
              <li><Link href="/category/fashion" className="hover:text-white transition-colors">Fashion</Link></li>
              <li><Link href="/category/home-garden" className="hover:text-white transition-colors">Home & Garden</Link></li>
              <li><Link href="/category/sports" className="hover:text-white transition-colors">Sports</Link></li>
              <li><Link href="/deals" className="hover:text-white transition-colors">Deals</Link></li>
            </ul>
          </div>

          {/* Column 3: CUSTOMER SERVICE Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">CUSTOMER SERVICE</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/help-center" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link href="/returns-exchanges" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          {/* Column 4: POLICIES Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">POLICIES</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Copyright Section (Optional) */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-sm">
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> ShopMart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}