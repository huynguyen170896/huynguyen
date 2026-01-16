
import React from 'react';

const features = [
  {
    title: 'Chọn lọc deal thật',
    description: 'Chỉ giới thiệu các sản phẩm có đánh giá tốt và mức giá thực sự ưu đãi.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Không tăng giá ảo',
    description: 'Chúng tôi kiểm tra lịch sử giá để đảm bảo bạn không mua phải deal ảo.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Link Chính Hãng',
    description: '100% link dẫn trực tiếp đến gian hàng Shopee Mall hoặc shop uy tín lâu đời.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  {
    title: 'Cập nhật hằng ngày',
    description: 'Đội ngũ của chúng tôi liên tục săn tìm các mã giảm giá mới nhất mỗi giờ.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
];

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Tại sao nên mua qua website này?
          </h2>
          <div className="mt-4 w-24 h-1 bg-[#EE4D2D] mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-[#EE4D2D] transition-colors group">
              <div className="inline-flex items-center justify-center p-3 bg-orange-50 rounded-xl text-[#EE4D2D] mb-5 group-hover:bg-[#EE4D2D] group-hover:text-white transition-all">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
