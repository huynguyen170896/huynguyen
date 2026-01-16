
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold tracking-tighter">
              <span className="text-[#EE4D2D]">Shop</span> Huy Nguyễn
            </span>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              Website chia sẻ các sản phẩm chất lượng, với giá ưu đãi tốt nhất từ nền tảng thương mại điện tử Shopee.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 mr-2 text-[#EE4D2D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:0987515280" className="hover:text-[#EE4D2D]">0987515280</a>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 mr-2 text-[#EE4D2D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:thegioiphukienhstore@gmail.com" className="hover:text-[#EE4D2D] break-all">thegioiphukienhstore@gmail.com</a>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 mr-2 text-[#EE4D2D]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <a href="https://www.facebook.com/huynguyen.1708" target="_blank" rel="noopener noreferrer" className="hover:text-[#EE4D2D]">Facebook: Huy Nguyễn</a>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Liên Kết</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#home" className="hover:text-[#EE4D2D]">Trang chủ</a></li>
              <li><a href="#catalog" className="hover:text-[#EE4D2D]">Sản phẩm</a></li>
              <li><a href="#why-us" className="hover:text-[#EE4D2D]">Lý do chọn chúng tôi</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Theo Dõi</h4>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/huynguyen.1708" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full text-gray-400 hover:text-[#EE4D2D] hover:bg-orange-50 transition-all">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-400 hover:text-[#EE4D2D] hover:bg-orange-50 transition-all">
                <span className="sr-only">TikTok</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a6.4 6.4 0 01-.8-.53v6.62c.04 4.31-3.3 8.01-7.59 8.23-3.64.21-6.95-2.06-8.15-5.49a8.13 8.13 0 01-.22-5.4c1.03-3.54 4.41-6.04 8.09-5.93 1.04.02 2.05.28 3 .73V0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 text-center">
          <p className="text-xs text-gray-400 mb-4">
            Disclaimer: Đây là website cá nhân tham gia chương trình tiếp thị liên kết. Mọi giao dịch và vận chuyển đều được thực hiện thông qua Shopee. Chúng tôi không trực tiếp bán hàng và không thu thập thông tin người dùng.
          </p>
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Shop Huy Nguyễn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
