import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Star, MapPin, Clock, Check, Calendar, Users } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import useUserStore from '../stores/userStore';



export function RestaurantDetailPage() {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === id);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [date, setDate] = useState('');

  const { isLoggedIn, accessToken } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);

const BASE_URL = 'http://localhost:8888';


  const timeSlots = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'
  ];

  if (!restaurant) {
    return <Navigate to="/" />;
  }

  const handleBooking = async () => {

    // console.log('User is logged in:', isLoggedIn);
    // console.log('AccessToken value BEFORE FETCH:', accessToken);


    if (!accessToken || accessToken === '') {
        toast.error('Token is missing. Please log in again.');
        setIsLoading(false);
        return; 
    }

    if(!isLoggedIn){
      toast.error('Please sign in to confirm your booking.')
      return;
    }

    if (!selectedPackage || !date || !selectedTime) {
      toast.error('Please select package, date and time');
      return;
    }
    
    setIsLoading(true);

    const bookingPayload = {
        restaurantId: restaurant.id, 
        packageId: `R${restaurant.id}-${selectedPackage}`,
        date: date,
        time: selectedTime,
        guests: selectedGuests,
    };

    try{
      const response = await fetch(`${BASE_URL}/api/v1/booking`, {
        method : `POST`,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(bookingPayload)
      });

      const data = await response.json();
      if(!response.ok){
        const errorMessage = data.message || 'Booking failed. Please try again.'

            if (response.status === 401) {
                toast.error('Session expired. Please log in again.');
                } else {
                toast.error(errorMessage);
            }
            return;
        }
        const pkg = restaurant.packages.find((p) => p.id === selectedPackage);
        toast.success(`Booking confirmed for ${pkg?.name} at ${restaurant.name}!`);
      } catch (error) {
        console.error('Network Error:', error);
        toast.error('Network error. Could not connect to the server.');
      } finally {
        setIsLoading(false); 
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Image */}
      <div className="relative h-72 lg:h-96 overflow-hidden bg-gray-900">
        <ImageWithFallback
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 text-white p-6 lg:p-8">
          <div className="container mx-auto lg:px-6">
            <div className=" text-amber-100">
              {restaurant.cuisine}
            </div>
            <h1 className="mb-3 text-white text-3xl lg:text-4xl">{restaurant.name}</h1>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>{restaurant.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 py-10 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="border-0 shadow-md">
              <div>
                <div>About This Restaurant</div>
              </div>
              <div>
                <p className="text-gray-700 leading-relaxed">{restaurant.description}</p>
              </div>
            </div>

            {/* Packages */}
            <div>
              <h2 className="mb-6 text-gray-900">Select Your Package</h2>
              <div className="grid gap-5">
                {restaurant.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`cursor-pointer transition-all border-2 ${selectedPackage === pkg.id
                      ? 'border-red-500 shadow-xl bg-red-50/30'
                      : 'border-gray-100 hover:border-red-200 hover:shadow-lg '
                      }`}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <div className="p-6">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-5">
                        <div className="mb-4 md:mb-0 flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-gray-900">{pkg.name}</h3>
                            {selectedPackage === pkg.id && (
                              <div className="bg-linear-to-r from-red-500 to-orange-500 text-white border-0">
                                Selected
                              </div>
                            )}
                          </div>
                          <p className="text-gray-600">{pkg.description}</p>
                        </div>
                        <div className="text-left md:text-right md:ml-6">
                          <div className="text-red-500" style={{ fontSize: '28px', fontWeight: 600 }}>
                            ฿{pkg.price}
                          </div>
                          <div className="text-gray-500 text-sm">per person</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {pkg.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="bg-green-100 rounded-full p-1 mt-0.5">
                              <Check className="h-4 w-4 text-green-600 shrink-0" />
                            </div>
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar - Styled like Image 2 */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 border border-gray-200 rounded-lg shadow-xl bg-white"> 

              {/* Header - Make a Reservation */}
              <div className="p-4 border-b border-gray-100">
                <div className="text-red-500 font-semibold text-sm uppercase tracking-wide">
                  Make a Reservation
                </div>
              </div>

              {/* Form Body Container (เพิ่ม Padding) */}
              <div className="p-4 space-y-4">

                {/* Date Selection*/}
                <div>
                  <label className="block mb-2 text-gray-700 text-sm">Select Date</label> 
                  <div className="relative">
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-3 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700"> 
                    <Clock className="w-4 h-4 inline mr-2" />
                    Select Time
                  </label>
                  <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2 border border-gray-200 rounded-lg">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-2 rounded-lg text-sm transition-colors ${selectedTime === time
                          ? 'bg-linear-to-r from-red-500 to-orange-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200'
                          }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/*Guests Selection*/}
                <div>
                  <label className="block text-sm mb-2 text-gray-700"> 
                    <Users className="w-4 h-4 inline mr-2" />
                    Number of Guests
                  </label>
                  <select
                    value={selectedGuests}
                    onChange={(e) => setSelectedGuests(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-gray-700"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
                
                {selectedPackage && (
                  <div className="bg-linear-to-br from-orange-50 to-red-50 p-5 rounded-xl border border-red-100">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-gray-600 text-sm">Selected Package</span>
                        <span className="text-gray-900 text-right text-sm" style={{ fontWeight: 500 }}>
                          {restaurant.packages.find((p) => p.id === selectedPackage)?.name}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">Price per person</span>
                        <span className="text-gray-900" style={{ fontWeight: 500 }}>
                          ฿{restaurant.packages.find((p) => p.id === selectedPackage)?.price}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">Number of Guests</span>
                        <span className="text-gray-900" style={{ fontWeight: 500 }}>{selectedGuests}</span>
                      </div>
                      <div className="border-t border-red-200 pt-3 mt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-900" style={{ fontWeight: 600 }}>Total Amount</span>
                          <span className="text-red-500" style={{ fontSize: '24px', fontWeight: 600 }}>
                            ฿{(restaurant.packages.find((p) => p.id === selectedPackage)?.price || 0) *
                              parseInt(selectedGuests)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBooking}
                  disabled={!selectedPackage || isLoading}
                  className="w-full bg-linear-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 h-12 text-base shadow-lg hover:shadow-xl transition-all"
                >
                  {isLoading ? 'Processing...' : 'Confirm Booking'}
                </button>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm text-green-700 text-center">
                    ✓ Free cancellation up to 24 hours before
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
