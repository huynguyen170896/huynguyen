
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import WhyUs from './components/WhyUs';
import Footer from './components/Footer';
import { Product, SHEET_CSV_URL } from './constants';

const CATEGORY_MAP: Record<string, string> = {
  'gia dung': 'Gia Dụng',
  'dien tu': 'Điện Tử',
  'thoi trang': 'Thời Trang',
  'lam dep': 'Làm Đẹp',
  'suc khoe': 'Sức Khỏe',
  'me be': 'Mẹ & Bé',
  'phu kien': 'Phụ Kiện',
  'khac': 'Khác'
};

const removeVietnameseTones = (str: string) => {
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
  str = str.replace(/đ/g, "d");
  return str.toLowerCase().trim();
};

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Thêm timestamp để bypass cache của Vercel/Browser
        const response = await fetch(`${SHEET_CSV_URL}&t=${new Date().getTime()}`);
        if (!response.ok) throw new Error("Không thể kết nối với dữ liệu.");
        
        const csvText = await response.text();
        const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
        
        const cleanStr = (val: string) => {
          if (!val) return '';
          return val.replace(/^"|"$/g, '').replace(/[\r\n\t]/g, '').trim();
        };

        const parsePrice = (val: string) => {
          if (!val) return 0;
          const cleaned = val.replace(/[^0-9]/g, '');
          return parseInt(cleaned, 10) || 0;
        };

        const data: Product[] = lines.slice(1).map((line, index) => {
          const cols = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
          
          const name = cleanStr(cols[1]);
          const rawCat = cleanStr(cols[2]);
          const normalizedCatKey = removeVietnameseTones(rawCat);
          const category = CATEGORY_MAP[normalizedCatKey] || (rawCat ? rawCat.charAt(0).toUpperCase() + rawCat.slice(1) : 'Khác');
          
          const image = cleanStr(cols[3]);
          const originalPrice = parsePrice(cols[4]);
          const discountPrice = parsePrice(cols[5]);
          const badge = (cleanStr(cols[6]) as any) || 'Deal hot';

          const allColsCleaned = cols.map(c => cleanStr(c));
          let affiliateUrl = allColsCleaned.find(c => 
            (c.includes('shope.ee') || c.includes('shopee.vn')) && !c.match(/\.(jpg|jpeg|png|webp|gif|svg)/i)
          );

          if (!affiliateUrl) {
            affiliateUrl = allColsCleaned.find(c => c.startsWith('http') && !c.match(/\.(jpg|jpeg|png|webp|gif|svg)/i) && !c.includes('google.com'));
          }

          return {
            id: cleanStr(cols[0]) || String(index),
            name,
            category,
            image,
            originalPrice,
            discountPrice,
            badge,
            affiliateUrl: affiliateUrl || 'https://shopee.vn'
          };
        });

        setProducts(data.filter(p => p.name.length > 2));
        setError(null);
      } catch (err) {
        setError("Đang cập nhật dữ liệu. Vui lòng quay lại sau ít phút.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categoriesWithCount = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
    const cats = Object.keys(counts).sort((a, b) => a.localeCompare(b, 'vi'));
    return [{ name: "Tất cả", count: products.length }, ...cats.map(cat => ({ name: cat, count: counts[cat] }))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCategory = activeCategory === "Tất cả" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchTerm, products]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <section id="catalog" className="py-8 md:py-16">
          <div className="max-w-7xl mx-auto px-2 md:px-8">
            <div className="flex flex-col items-center">
              <div className="text-center mb-8 px-4">
                <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-2 uppercase tracking-tight">Deal Ngon Shopee</h2>
                <div className="h-1.5 w-20 bg-[#EE4D2D] mx-auto rounded-full mb-4"></div>
                <p className="text-gray-500 text-sm md:text-base">Mọi sản phẩm đều được Huy Nguyễn tuyển chọn kỹ lưỡng</p>
              </div>
              
              <div className="w-full max-w-4xl mb-8 space-y-4 px-2">
                <div className="relative group shadow-sm">
                  <input
                    type="text"
                    placeholder="Tìm sản phẩm bạn quan tâm..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-white focus:border-[#EE4D2D] outline-none transition-all shadow-lg shadow-gray-100"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#EE4D2D]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>
                </div>

                <div className="flex overflow-x-auto pb-4 no-scrollbar gap-2 px-1">
                  {categoriesWithCount.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setActiveCategory(cat.name)}
                      className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-bold transition-all whitespace-nowrap border-2 shadow-sm ${
                        activeCategory === cat.name
                          ? 'bg-[#EE4D2D] border-[#EE4D2D] text-white'
                          : 'bg-white border-white text-gray-600 hover:border-gray-100'
                      }`}
                    >
                      {cat.name} <span className="ml-1 opacity-60">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {loading ? (
                <div className="py-20 text-center w-full">
                  <div className="inline-block animate-bounce text-[#EE4D2D] font-black text-4xl">S</div>
                  <div className="inline-block animate-bounce text-[#EE4D2D] font-black text-4xl [animation-delay:0.1s]">H</div>
                  <div className="inline-block animate-bounce text-[#EE4D2D] font-black text-4xl [animation-delay:0.2s]">O</div>
                  <div className="inline-block animate-bounce text-[#EE4D2D] font-black text-4xl [animation-delay:0.3s]">P</div>
                  <div className="inline-block animate-bounce text-[#EE4D2D] font-black text-4xl [animation-delay:0.4s]">E</div>
                  <div className="inline-block animate-bounce text-[#EE4D2D] font-black text-4xl [animation-delay:0.5s]">E</div>
                  <p className="mt-6 text-gray-400 font-medium">Đang tải deal mới nhất từ Google Sheets...</p>
                </div>
              ) : error ? (
                <div className="bg-white p-10 rounded-3xl text-center shadow-xl border border-gray-100 max-w-lg">
                   <p className="text-gray-800 font-bold mb-4">{error}</p>
                   <button onClick={() => window.location.reload()} className="bg-[#EE4D2D] text-white px-6 py-2 rounded-lg font-bold">Thử lại</button>
                </div>
              ) : (
                <div className="w-full px-2">
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8">
                      {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 text-center bg-white rounded-3xl border-2 border-dashed border-gray-200">
                      <p className="text-gray-400">Không tìm thấy sản phẩm nào.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
        
        <WhyUs />
      </main>
      <Footer />
    </div>
  );
};

export default App;
