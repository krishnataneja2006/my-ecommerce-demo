// app/page.tsx or app/page.jsx

import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
// NOTE: Footer component code is not provided, this is a placeholder
// const Footer = () => <footer className="bg-gray-900 text-white p-8 text-center">© 2025 Cuvette</footer>;
const Footer = () => <footer className="bg-gray-900 text-white p-8 text-center text-sm">© 2025 CUVETTE. Demo Only.</footer>;

// Mock Data matching the clean style and product structure seen in Figma
const newArrivals = [
  { id: 101, name: 'Minimalist Crewneck Sweater', price: 65.00, imageUrl: '/images/sweat-1.jpg', rating: 4.8 },
  { id: 102, name: 'Essential Relaxed Denim', price: 79.99, imageUrl: '/images/denim-2.jpg', rating: 4.5 },
  { id: 103, name: 'Cotton Pocket T-Shirt', price: 29.00, imageUrl: '/images/tshirt-3.jpg', rating: 4.9 },
  { id: 104, name: 'Modern Athletic Jogger', price: 55.50, imageUrl: '/images/jogger-4.jpg', rating: 4.2 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      
      <main>
        <HeroSection />

        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 uppercase tracking-wider">
            New Arrivals
          </h2>
          
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="flex justify-center mt-12">
             <button 
                className="px-8 py-3 border-2 border-gray-900 text-gray-900 font-semibold uppercase hover:bg-gray-900 hover:text-white transition-colors duration-300"
             >
                View All Products
             </button>
          </div>
        </section>
        
        <section className="py-12 bg-gray-50">
            <h2 className="text-center text-2xl font-bold mb-8 uppercase">
                Browse by Style
            </h2>
            {/* Placeholder for Style Banners */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-40 bg-gray-200 flex items-center justify-center text-gray-600">
                Style Banners Go Here
            </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}