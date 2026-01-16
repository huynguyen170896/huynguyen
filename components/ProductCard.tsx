
import React from 'react';
import { Product } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const formatPrice = (price: number) => {
    if (!price || price === 0) return "Liên hệ";
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND',
      maximumFractionDigits: 0 
    }).format(price);
  };

  const calculateDiscount = () => {
    if (product.originalPrice > product.discountPrice && product.originalPrice > 0) {
      const pct = Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100);
      return pct > 0 ? `-${pct}%` : null;
    }
    return null;
  };

  const discountTag = calculateDiscount();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = "https://placehold.co/400x400/eeeeee/999999?text=San+Pham";
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 flex flex-col overflow-hidden h-full">
      {/* Badge Tags */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        <span className="bg-[#EE4D2D] text-white text-[10px] md:text-xs font-black px-2 py-1 rounded shadow-lg uppercase tracking-wider">
          {product.badge}
        </span>
        {discountTag && (
          <span className="bg-yellow-400 text-red-700 text-[10px] md:text-xs font-black px-2 py-1 rounded shadow-lg">
            {discountTag}
          </span>
        )}
      </div>

      {/* Image Area */}
      <div className="aspect-square w-full overflow-hidden bg-gray-50 relative">
        <img
          src={product.image || "https://placehold.co/400x400/eeeeee/999999?text=San+Pham"}
          alt={product.name}
          onError={handleImageError}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none"></div>
      </div>

      {/* Product Info */}
      <div className="p-4 md:p-5 flex flex-col flex-grow">
        <div className="text-[10px] text-[#EE4D2D] font-bold uppercase tracking-widest mb-1 opacity-80">
          {product.category}
        </div>
        <h3 className="text-sm md:text-base font-bold text-gray-800 line-clamp-2 h-10 md:h-12 mb-3 group-hover:text-[#EE4D2D] transition-colors leading-tight">
          {product.name}
        </h3>
        
        <div className="mt-auto space-y-4">
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-black text-[#EE4D2D]">
              {formatPrice(product.discountPrice)}
            </span>
            {product.originalPrice > product.discountPrice && (
              <span className="text-xs text-gray-400 line-through decoration-gray-300">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-[#EE4D2D] text-white font-black py-3.5 rounded-xl text-sm transition-all hover:bg-orange-600 active:scale-95 shadow-lg shadow-orange-100 uppercase tracking-widest"
          >
            Săn ngay tại Shopee
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
