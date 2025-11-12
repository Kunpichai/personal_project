import { useState } from 'react';
import { Search, SlidersHorizontal, } from 'lucide-react';
import { RestaurantCard } from '../components/RestaurantCard';
import { restaurants } from '../data/restaurants';


export function RestaurantsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('all');

  const cuisines = ['all', ...new Set(restaurants.map((r) => r.cuisine))];

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch = restaurant.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCuisine =
      cuisineFilter === 'all' || restaurant.cuisine === cuisineFilter;
    return matchesSearch && matchesCuisine;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-red-500 via-red-600 to-orange-500 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNk0wIDIwYzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="container mx-auto px-4 lg:px-6 py-16 lg:py-24 relative">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="text-white mb-4 text-3xl lg:text-4xl">
              Discover & Book the Best Buffet Restaurants
            </h1>
            <p className="text-white/90 text-lg">
              Exclusive deals on premium buffet dining experiences in Bangkok
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-4xl shadow-xl p-2">
              <div className="relative">
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 " />
                <input
                  type="text"
                  placeholder="Search for restaurants, cuisines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-4 pr-12 py-6 border-0 text-base h-full rounded-2xl w-full focus:outline-none focus:ring-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b">
        <div className="container mx-auto px-4 lg:px-6 py-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <div className="flex items-center gap-2 text-gray-700 shrink-0">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="text-sm">Filter:</span>
            </div>
            {cuisines.map((cuisine) => (
              <div
                key={cuisine}
                className={`cursor-pointer transition-all hover:scale-105 shrink-0 rounded-full px-4 py-2 border ${cuisineFilter === cuisine
                    ? 'bg-linear-to-r from-red-500 to-orange-500 text-white border-transparent' 
                    : 'text-gray-700 hover:border-red-500 hover:text-red-500' 
                  }`}
                onClick={() => setCuisineFilter(cuisine)}
              >
                {cuisine === 'all' ? 'All Cuisines' : cuisine}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Restaurants Grid */}
      <div className="container mx-auto px-4 lg:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-gray-900 mb-1">
              {filteredRestaurants.length} Restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
            </h2>
            <p className="text-gray-600 text-sm">
              {cuisineFilter === 'all' ? 'All cuisines' : cuisineFilter}
            </p>
          </div>
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
