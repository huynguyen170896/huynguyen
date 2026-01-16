
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold tracking-tighter">
              <span className="text-[#EE4D2D]">Shop</span> Huy Nguyễn
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <a href="#home" className="hover:text-[#EE4D2D] transition-colors">Trang chủ</a>
            <a href="#catalog" className="hover:text-[#EE4D2D] transition-colors">Sản phẩm</a>
            <a href="#why-us" className="hover:text-[#EE4D2D] transition-colors">Lý do chọn chúng tôi</a>
          </div>
          <div className="flex items-center">
             <div className="bg-[#EE4D2D] text-white text-[10px] md:text-xs px-2 py-1 rounded font-bold uppercase tracking-wide">
               Link Chính Hãng
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
