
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
        // Sử dụng cache buster bằng timestamp để đảm bảo lấy dữ liệu mới nhất từ Sheet
        const response = await fetch(`${SHEET_CSV_URL}&t=${new Date().getTime()}`);
        if (!response.ok) throw new Error("Không thể tải dữ liệu.");
        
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
          if (cols.length < 5) return null;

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
        }).filter((p): p is Product => p !== null && p.name.length > 2);

        setProducts(data);
        setError(null);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Đang đồng bộ dữ liệu. Vui lòng quay lại sau.");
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
    <div className="min-h-screen flex flex-col bg-gray-50 selection:bg-orange-100 selection:text-[#EE4D2D]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <section id="catalog" className="py-10 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">KHO DEAL GIÁ HỜI</h2>
                <div className="h-1.5 w-32 bg-[#EE4D2D] mx-auto rounded-full mb-6"></div>
                <p className="text-gray-500 max-w-2xl mx-auto">Tất cả sản phẩm đều được Huy Nguyễn lọc từ gian hàng chính hãng Shopee Mall với mức giá rẻ nhất trong ngày.</p>
              </div>
              
              <div className="w-full max-w-4xl mb-12 space-y-6">
                {/* Search Bar */}
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Bạn đang tìm sản phẩm gì? Gõ vào đây nhé..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-14 pr-6 py-5 rounded-2xl border-0 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#EE4D2D] outline-none transition-all shadow-xl shadow-gray-100 text-lg"
                  />
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#EE4D2D]">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>
                </div>

                {/* Categories */}
                <div className="flex overflow-x-auto pb-4 no-scrollbar gap-3 justify-start md:justify-center">
                  {categoriesWithCount.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setActiveCategory(cat.name)}
                      className={`px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap shadow-sm border ${
                        activeCategory === cat.name
                          ? 'bg-[#EE4D2D] border-[#EE4D2D] text-white transform scale-105'
                          : 'bg-white border-gray-100 text-gray-600 hover:border-[#EE4D2D] hover:text-[#EE4D2D]'
                      }`}
                    >
                      {cat.name} <span className="ml-1 opacity-50 font-medium">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 space-y-4 border border-gray-100 shadow-sm">
                      <div className="aspect-square rounded-lg skeleton"></div>
                      <div className="h-4 w-3/4 skeleton rounded"></div>
                      <div className="h-6 w-1/2 skeleton rounded"></div>
                    </div>
                  ))}
                </div>
              ) : error ? (
                <div className="bg-white p-12 rounded-3xl text-center shadow-xl border border-gray-100 max-w-lg mx-auto">
                   <div className="text-5xl mb-4">📢</div>
                   <p className="text-gray-800 font-bold text-xl mb-4">{error}</p>
                   <button onClick={() => window.location.reload()} className="bg-[#EE4D2D] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-600 transition-all">Thử tải lại trang</button>
                </div>
              ) : (
                <div className="w-full">
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                      {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="py-24 text-center bg-white rounded-3xl border-2 border-dashed border-gray-200 w-full">
                      <div className="text-6xl mb-4">🔍</div>
                      <p className="text-gray-400 font-medium text-lg">Huy Nguyễn chưa cập nhật deal này. Thử tìm từ khóa khác nhé!</p>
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
