import { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { MapPin, Clock, Users, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import useUserStore from '../stores/userStore';
import axios from 'axios';

export function RestaurantDetailPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loadingData, setLoadingData] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [date, setDate] = useState('');
  

  const { isLoggedIn, accessToken } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const BASE_URL = 'http://localhost:8888';

  // 1. ฟังก์ชันดึงข้อมูล (ย้ายมาไว้ข้างบนเพื่อให้เรียกใช้ได้)
  const fetchRestaurantDetail = async () => {
    try {
      setLoadingData(true);
      const response = await axios.get(`${BASE_URL}/api/v1/restaurants/${id}`);
      if (response.data && response.data.data) {
        setRestaurant(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching detail:', error);
      toast.error('Could not load restaurant information');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (id) fetchRestaurantDetail();
  }, [id]);

  // 2. ตรวจสอบ Loading ก่อน (เพื่อให้ข้อมูลมีเวลาโหลด)
  if (loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  // 3. ถ้าโหลดเสร็จแล้วแต่ไม่เจอร้าน ค่อย Navigate
  if (!restaurant) {
    return <Navigate to="/" />;
  }

  const timeSlots = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'
  ];

  const handleBooking = async () => {
    if (!accessToken) {
      toast.error('Please log in again.');
      return;
    }
    if (!isLoggedIn) {
      toast.error('Please sign in to confirm your booking.')
      return;
    }
    if (!selectedPackage || !date || !selectedTime) {
      toast.error('Please select package, date and time');
      return;
    }

    setIsLoading(true);
    const bookingPayload = {
      restaurantId: Number(restaurant.id),
      packageId: Number(selectedPackage),
      date: date,
      time: selectedTime,
      guests: selectedGuests,
    };

    try {
      const response = await fetch(`${BASE_URL}/api/v1/booking`, {
        method: `POST`,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(bookingPayload)
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || 'Booking failed');
        return;
      }
      toast.success(`Booking confirmed at ${restaurant.name}!`);
    } catch (error) {
      toast.error('Network error.');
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 text-white p-6 lg:p-8">
          <div className="container mx-auto lg:px-6">
            <div className="text-amber-100 uppercase tracking-widest text-sm font-bold">
              {restaurant.cuisine}
            </div>
            <h1 className="mb-3 text-white text-3xl lg:text-4xl font-bold">{restaurant?.name}</h1>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-red-500" />
                <span>{restaurant?.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 py-10 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Restaurant</h2>
              <p className="text-gray-700 leading-relaxed">{restaurant.description}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Your Package</h2>
              <div className="grid gap-5">
                {restaurant.packages?.map((pkg) => (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`cursor-pointer transition-all border-2 rounded-xl ${selectedPackage === pkg.id ? 'border-orange-500 bg-orange-50/30 shadow-md' : 'border-gray-100'
                      }`}
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                        <div className="text-orange-500 text-2xl font-bold">฿{pkg.price}</div>
                      </div>
                      <p className="text-gray-500 text-sm mt-2 font-medium">Available: {pkg.total_package} slots</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 border border-gray-200 rounded-2xl shadow-xl bg-white p-6 space-y-6">
              <div className="text-red-500 font-bold text-sm uppercase tracking-widest border-b pb-4">
                Make a Reservation
              </div>

              <div>
                <label className="block mb-2 text-gray-700 font-medium text-sm">Select Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700 font-medium">Select Time</label>
                <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 rounded-lg text-xs font-bold transition-all ${selectedTime === time
                        ? 'bg-orange-500 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700 font-medium">Guests</label>
                <select
                  value={selectedGuests}
                  onChange={(e) => setSelectedGuests(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              {selectedPackage && (
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 space-y-2 font-semibold">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Price</span>
                    <span className="text-xl font-bold text-red-500">
                      ฿{(Number(restaurant.packages?.find(p => p.id === selectedPackage)?.price) || 0) * selectedGuests}
                    </span>
                  </div>
                </div>
              )}

              <button
                onClick={handleBooking}
                disabled={!selectedPackage || isLoading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold shadow-lg hover:shadow-orange-300 transition-all disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}