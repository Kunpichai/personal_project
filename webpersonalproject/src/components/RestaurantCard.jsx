import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowRight } from 'lucide-react';


export function RestaurantCard({ restaurant }) {
  // คำนวณราคาเริ่มต้น
  const minPrice = restaurant.packages?.length > 0 
    ? Math.min(...restaurant.packages.map((p) => Number(p.price))) 
    : 0;

  return (
    <Link to={`/restaurant/${restaurant.id}`} className="group block h-full">
      <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100/50 h-full flex flex-col">
        
        {/* ส่วนรูปภาพและ Badge */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          
          {/* Cuisine Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-white/95 backdrop-blur-sm text-orange-600 px-3 py-1 rounded-full text-xs font-bold shadow-sm uppercase tracking-wider">
              {restaurant.cuisine}
            </span>
          </div>
        </div>

        {/* ส่วนรายละเอียดเนื้อหา */}
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-gray-900 font-bold text-lg group-hover:text-orange-500 transition-colors line-clamp-1">
              {restaurant.name}
            </h3>
          </div>
          
          <div className="flex items-center gap-2 text-gray-500 mb-4">
            <MapPin className="h-4 w-4 text-red-500 shrink-0" />
            <span className="text-sm line-clamp-1">{restaurant.location || restaurant.address}</span>
          </div>

          <div className="mt-auto">
            {/* เส้นแบ่งบางๆ */}
            <div className="border-t border-gray-50 pt-4 mb-4 flex items-center justify-between text-gray-500">
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-orange-400" />
                <span className="text-xs font-medium">{restaurant.packages?.length || 0} แพ็คเกจ</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-orange-500">
                ดูรายละเอียด <ArrowRight className="h-3 w-3" />
              </div>
            </div>

            {/* ส่วนราคาด้านล่างสุด */}
            <div className="flex items-end justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold">เริ่มต้นที่</span>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-orange-500 font-bold text-xl">฿{minPrice.toLocaleString()}</span>
                  <span className="text-gray-400 text-[10px]">/ท่าน</span>
                </div>
              </div>
              
              <button className="bg-orange-500 text-white p-2 rounded-lg group-hover:bg-orange-600 transition-colors shadow-lg shadow-orange-100">
                 <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}