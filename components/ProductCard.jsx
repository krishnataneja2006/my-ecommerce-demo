// components/ProductCard.jsx

import Image from 'next/image';
import { ShoppingCart, Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { id, name, price, imageUrl, rating } = product;

  return (
    <div 
      className="group relative bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      <div className="w-full overflow-hidden bg-gray-100 h-60 md:h-72 lg:h-80">
        <Image
          src={imageUrl}
          alt={`Image of ${name}`}
          width={400}
          height={400}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          priority={false}
        />
        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black bg-opacity-10">
            <button
                aria-label="Add to Favorites"
                className="p-3 m-1 bg-white rounded-full shadow-lg text-gray-800 hover:text-red-500 transition-colors"
            >
                <Heart size={20} fill="currentColor" />
            </button>
            <button
                aria-label="Add to Cart"
                className="p-3 m-1 bg-white rounded-full shadow-lg text-gray-800 hover:bg-indigo-600 hover:text-white transition-colors"
            >
                <ShoppingCart size={20} />
            </button>
        </div>
      </div>

      <div className="p-4 flex flex-col justify-between h-auto">
        <div>
          <h3 className="text-base font-semibold text-gray-900 truncate">
            <a href={`/product/${id}`} className="hover:text-indigo-600 transition-colors">
              <span aria-hidden="true" className="absolute inset-0" />
              {name}
            </a>
          </h3>
          <p className="mt-1 text-sm text-gray-500 flex items-center">
            <span className="text-yellow-400 mr-1">{'★'.repeat(Math.round(rating))}</span>
            <span className="text-gray-300">{'★'.repeat(5 - Math.round(rating))}</span>
            <span className="ml-2 text-xs">({rating.toFixed(1)})</span>
          </p>
        </div>
        
        <p className="text-xl font-extrabold text-gray-900 mt-3">${price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;