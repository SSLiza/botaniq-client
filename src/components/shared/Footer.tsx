import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-300 border-t border-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Info Column */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Botaniq"
              width={40}
              height={40}
              priority
              className="brightness-95"
            />
            <span className="text-xl font-bold text-white tracking-wide">
              Botaniq
            </span>
          </Link>
          <p className="text-sm text-zinc-400">
            Empowering plant lovers with clean advice, premium selection, and green care tips. Grow your green space today.
          </p>
          <div className="flex space-x-4">
            {/* Social Icons */}
            <a href="https://facebook.com" className="text-zinc-400 hover:text-green-400 transition-colors">
              Facebook
            </a>
            <a href="https://instagram.com" className="text-zinc-400 hover:text-green-400 transition-colors">
              Instagram
            </a>
            <a href="https://twitter.com" className="text-zinc-400 hover:text-green-400 transition-colors">
              Twitter
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-green-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-green-400 transition-colors">Shop All</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-green-400 transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-green-400 transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Categories Column */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/shop?category=Indoor" className="hover:text-green-400 transition-colors">Indoor Plants</Link>
            </li>
            <li>
              <Link href="/shop?category=Succulents" className="hover:text-green-400 transition-colors">Succulents</Link>
            </li>
            <li>
              <Link href="/shop?category=Rare" className="hover:text-green-400 transition-colors">Rare Plants</Link>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact Info</h3>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>Email: info@botaniq.com</li>
            <li>Phone: +1 (555) 321-7654</li>
            <li>Address: 456 Greenhouse Lane, Portland, OR</li>
          </ul>
        </div>

      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500">
        <p>&copy; {new Date().getFullYear()} Botaniq Inc. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-zinc-300">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-zinc-300">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
