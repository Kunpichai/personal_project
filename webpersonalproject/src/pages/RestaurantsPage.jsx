import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, Utensils } from 'lucide-react'; // เพิ่ม Utensils
import { RestaurantCard } from '../components/RestaurantCard';
import axios from 'axios';

export function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const resp = await axios.get("http://localhost:8888/api/v1/restaurants");
      setRestaurants(resp.data.data || []);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const cuisines = ['all', ...new Set(restaurants.map((r) => r.cuisine).filter(Boolean))];

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch = restaurant.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCuisine =
      cuisineFilter === 'all' || restaurant.cuisine === cuisineFilter;
    return matchesSearch && matchesCuisine;
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-orange-500 font-bold animate-pulse">กำลังค้นหาร้านอาหารที่ดีที่สุดสำหรับคุณ...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* --- New Hero Section --- */}
      <div className="relative bg-white border-b border-gray-100 overflow-hidden pt-16 pb-24">
        {/* ตกแต่งพื้นหลังด้วยวงกลมสีจางๆ */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-red-50 rounded-full blur-3xl opacity-50"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-orange-600 uppercase bg-orange-100 rounded-full">
              Premium Buffet Experience
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
              ค้นหาและจอง <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">บุฟเฟต์ที่ดีที่สุด</span> ในกรุงเทพฯ
            </h1>
            <p className="text-gray-600 text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              สัมผัสประสบการณ์การทานอาหารสุดพิเศษ พร้อมดีลที่ดีที่สุดที่เราคัดสรรมาเพื่อคุณโดยเฉพาะ
            </p>

            {/* --- Enhanced Floating Search Bar --- */}
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-[2.5rem] blur opacity-25 group-focus-within:opacity-50 transition duration-300"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-1.5 flex items-center">
                <div className="flex-1 relative">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="ค้นหาชื่อร้านอาหาร หรือประเภทอาหาร..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-14 pr-6 py-4 text-gray-700 bg-transparent border-none focus:ring-0 text-lg outline-none"
                  />
                </div>
                <button className="hidden md:block bg-orange-500 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200 active:scale-95">
                  ค้นหาเลย
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Filter Section --- */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-500 shrink-0 border-r pr-4 border-gray-200">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">ประเภทอาหาร</span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {cuisines.map((cuisine) => (
                <button
                  key={cuisine}
                  onClick={() => setCuisineFilter(cuisine)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap border ${
                    cuisineFilter === cuisine
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-100 scale-105'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:text-orange-500'
                  }`}
                >
                  {cuisine === 'all' ? 'ทั้งหมด' : cuisine}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* --- Restaurants Grid --- */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              ร้านอาหารที่เราแนะนำ
            </h2>
            <div className="flex items-center gap-2 text-gray-500 font-medium">
              <Utensils className="h-4 w-4 text-orange-500" />
              <span>พบทั้งหมด {filteredRestaurants.length} ร้านค้า</span>
              {cuisineFilter !== 'all' && (
                <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-bold ml-2 uppercase">
                   หมวดหมู่: {cuisineFilter}
                </span>
              )}
            </div>
          </div>
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="transform transition duration-500 hover:-translate-y-2">
                 <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-gray-100">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2 font-mono">ไม่พบร้านอาหารที่คุณกำลังมองหา</h3>
            <p className="text-gray-500 max-w-xs mx-auto">
              ลองเปลี่ยนคำค้นหา หรือเลือกประเภทอาหารอื่นดูสิ เรายังมีร้านเด็ดอีกเพียบ!
            </p>
            <button 
                onClick={() => {setSearchTerm(''); setCuisineFilter('all');}}
                className="mt-8 text-orange-500 font-bold hover:underline"
            >
                ล้างการค้นหาทั้งหมด
            </button>
          </div>
        )}
      </div>
    </div>
  );
}