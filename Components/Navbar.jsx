// components/Navbar.jsx
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        
        <Link href="/" className="text-2xl font-extrabold tracking-widest text-gray-900">
          CUVETTE
        </Link>
        
        <nav className="hidden md:flex space-x-10 text-gray-700 font-medium tracking-wide">
          <Link href="/" className="hover:text-black transition-colors border-b-2 border-transparent hover:border-black py-1">Home</Link>
          <Link href="/shop" className="hover:text-black transition-colors border-b-2 border-transparent hover:border-black py-1">Shop</Link>
          <Link href="/categories" className="hover:text-black transition-colors border-b-2 border-transparent hover:border-black py-1">Categories</Link>
        </nav>
        
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button aria-label="Search" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search size={20} className="text-gray-700" />
          </button>
          
          <Link href="/cart" aria-label="Cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ShoppingCart size={20} className="text-gray-700" />
            <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-black rounded-full transform translate-x-1/4 -translate-y-1/4">3</span>
          </Link>

          <button aria-label="Open menu" className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Menu size={24} className="text-gray-900" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;