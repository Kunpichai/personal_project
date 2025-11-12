import { Link } from 'react-router-dom';
import { Star, MapPin, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function RestaurantCard({ restaurant }) {
  const minPrice = Math.min(...restaurant.packages.map((p) => p.price));

  return (
    <Link to={`/restaurant/${restaurant.id}`} className="group block">
      <div className="overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 bg-white h-full">
        <div className="relative h-56 overflow-hidden">
          <ImageWithFallback
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 left-4 bg-white text-gray-900 hover:bg-white shadow-md border-0">
            {restaurant.cuisine}
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-gray-900 mb-3 group-hover:text-red-500 transition-colors">{restaurant.name}</h3>
          
          <div className="flex items-center gap-2 text-gray-600 mb-3">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span className="text-sm">{restaurant.location}</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
              <span className="text-sm text-gray-900">{restaurant.rating}</span>
            </div>
            <span className="text-sm text-gray-500">({restaurant.reviews} reviews)</span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="h-4 w-4" />
              <span className="text-sm">{restaurant.packages.length} packages</span>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500">Starting from</div>
              <div className="text-lg text-red-500" style={{ fontWeight: 600 }}>฿{minPrice}</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
