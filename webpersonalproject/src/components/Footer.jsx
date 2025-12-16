import { UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
    return (
        <footer className="bg-gray-50 border-t mt-20">
            <div className="container mx-auto px-4 lg:px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-red-500 p-2 rounded-lg">
                                <UtensilsCrossed className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl text-gray-900 font-semibold">FoodHub</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                            Your trusted platform for discovering and booking the finest buffet restaurants in Bangkok.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="text-gray-900 font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                {/* FIX: Changed <a> to <Link> */}
                                <Link to="/" className="text-gray-600 hover:text-red-500 transition-colors text-sm">
                                    Restaurants
                                </Link>
                            </li>
                            <li>
                                {/* FIX: Changed <a> to <Link> */}
                                <Link to="/about" className="text-gray-600 hover:text-red-500 transition-colors text-sm">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                {/* FIX: Changed <a> to <Link> */}
                                <Link to="/contact" className="text-gray-600 hover:text-red-500 transition-colors text-sm">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                {/* Added explicit Bookings link here for completeness */}
                                <Link to="/booking/history" className="text-gray-600 hover:text-red-500 transition-colors text-sm">
                                    My Bookings
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li>
                                {/* Non-internal links can remain <a> or use # */}
                                <a href="#" className="text-gray-600 hover:text-red-500 transition-colors text-sm">
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-600 hover:text-red-500 transition-colors text-sm">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-600 hover:text-red-500 transition-colors text-sm">
                                    Privacy Policy
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-600 text-sm">
                            <li>+66 2 123 4567</li>
                            <li>info@foodhub.com</li>
                            <li>123 Sukhumvit Road, Bangkok</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; 2025 FoodHub. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
