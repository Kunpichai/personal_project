import { UtensilsCrossed, Users, Award, Clock } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-red-500 via-red-600 to-orange-500 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNk0wIDIwYzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="container mx-auto px-4 lg:px-6 py-20 text-center relative">
          <h1 className="mb-4 text-white text-3xl lg:text-4xl">About FoodHub</h1>
          <p className="text-white/90 max-w-2xl mx-auto text-lg">
            Your trusted platform for discovering and booking the finest buffet restaurants in Bangkok
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Story Section */}
          <div className="mb-12">
            <h2 className="text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                FoodHub was founded in 2020 with a simple mission: to make it easy for food lovers
                to discover and book amazing buffet dining experiences. We understand that finding
                the perfect restaurant for your occasion can be challenging, which is why we've
                curated the best buffet restaurants in Bangkok all in one place.
              </p>
              <p>
                Our platform connects diners with premium restaurants offering diverse cuisines,
                from authentic Thai to international favorites. Whether you're celebrating a
                special occasion or simply enjoying a meal with loved ones, we make the booking
                process seamless and convenient.
              </p>
              <p>
                Today, we partner with over 50 restaurants across Bangkok, serving thousands of
                satisfied customers every month. Our commitment to quality and customer satisfaction
                drives everything we do.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="bg-linear-to-r from-red-500 to-orange-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <UtensilsCrossed className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">Premium Selection</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Hand-picked restaurants offering the finest buffet experiences with diverse
                  cuisines and exceptional quality.
                </p>
              </div>
            </div>

            <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="bg-linear-to-r from-red-500 to-orange-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">Easy Booking</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Simple and intuitive booking process. Reserve your table in just a few clicks
                  with instant confirmation.
                </p>
              </div>
            </div>

            <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="bg-linear-to-r from-red-500 to-orange-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">Best Prices</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Exclusive packages and competitive pricing. Get the best value for your dining
                  experience.
                </p>
              </div>
            </div>

            <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="bg-linear-to-r from-red-500 to-orange-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">Flexible Cancellation</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Free cancellation up to 24 hours before your reservation. Book with confidence
                  and peace of mind.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-linear-to-br from-red-500 via-red-600 to-orange-500 rounded-2xl p-10 text-white shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl lg:text-5xl mb-2" style={{ fontWeight: 600 }}>50+</div>
                <div className="text-white/90 text-sm">Partner Restaurants</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl mb-2" style={{ fontWeight: 600 }}>10K+</div>
                <div className="text-white/90 text-sm">Happy Customers</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl mb-2" style={{ fontWeight: 600 }}>4.8</div>
                <div className="text-white/90 text-sm">Average Rating</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl mb-2" style={{ fontWeight: 600 }}>24/7</div>
                <div className="text-white/90 text-sm">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
