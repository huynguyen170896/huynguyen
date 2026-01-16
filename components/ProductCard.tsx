
import React from 'react';
import { Product } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const formatPrice = (price: number) => {
    if (!price || price === 0) return "Liên hệ";
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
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
    <div className="group relative bg-white rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl flex flex-col overflow-hidden h-full">
      {/* Badge Tags */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm uppercase">
          {product.badge}
        </span>
        {discountTag && (
          <span className="bg-yellow-400 text-red-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded shadow-sm">
            {discountTag}
          </span>
        )}
      </div>

      {/* Image Area */}
      <div className="aspect-square w-full overflow-hidden bg-gray-50">
        <img
          src={product.image || "https://placehold.co/400x400/eeeeee/999999?text=San+Pham"}
          alt={product.name}
          onError={handleImageError}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="p-3 md:p-4 flex flex-col flex-grow">
        <h3 className="text-xs md:text-sm font-medium text-gray-800 line-clamp-2 h-8 md:h-10 mb-2 group-hover:text-[#EE4D2D] transition-colors leading-tight">
          {product.name}
        </h3>
        
        <div className="mt-auto">
          <div className="flex flex-col mb-3">
            <span className="text-base md:text-xl font-bold text-[#EE4D2D]">
              {formatPrice(product.discountPrice)}
            </span>
            {product.originalPrice > product.discountPrice && (
              <span className="text-[10px] md:text-xs text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-[#EE4D2D] text-white font-bold py-2 rounded-lg text-xs md:text-sm transition-all hover:bg-[#d73211] active:scale-95 shadow-md shadow-orange-50"
          >
            MUA NGAY
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
