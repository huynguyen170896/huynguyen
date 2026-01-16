
import React from 'react';

const Hero: React.FC = () => {
  const scrollToCatalog = () => {
    const catalog = document.getElementById('catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-white pt-16 pb-20 px-4 sm:px-6 lg:pt-24 lg:pb-28 lg:px-8 overflow-hidden">
      <div className="relative max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-orange-100 text-[#EE4D2D] mb-6">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          Sản phẩm cam kết chính hãng 100%
        </div>
        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl leading-tight">
          <span className="block xl:inline">Deal ngon mỗi ngày –</span>{' '}
          <span className="block text-[#EE4D2D] xl:inline">mua đúng giá, đúng chỗ</span>
        </h1>
        <p className="mt-6 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-8 md:text-xl md:max-w-3xl">
          Chúng tôi săn lùng và tổng hợp những mã giảm giá, deal hời nhất từ các shop uy tín trên Shopee Mall. Tiết kiệm thời gian, bảo vệ ví tiền của bạn.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <button
            onClick={scrollToCatalog}
            className="flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-[#EE4D2D] hover:bg-[#d73211] transition-all transform hover:scale-105 shadow-xl md:py-4 md:text-xl md:px-10"
          >
            Xem deal hot hôm nay
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-5 pointer-events-none">
        <svg width="404" height="384" fill="none" viewBox="0 0 404 384">
          <defs>
            <pattern id="d3d5843b-3bc7-4340-8438-4e8979a4e69b" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="4" height="4" className="text-[#EE4D2D]" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="404" height="384" fill="url(#d3d5843b-3bc7-4340-8438-4e8979a4e69b)" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
