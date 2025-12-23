import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, User, LogOut, NotebookPen} from 'lucide-react';
import RegisterForm from '../pages/RegisterForm';
import LoginForm from '../pages/LoginForm';
import useUserStore from '../stores/userStore';

export function Header() {
    const [registerOpen, setRegisterOpen] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [authMode, setAuthMode] = useState('signin');

    const location = useLocation();
    const navigate = useNavigate();
    const { user, isLoggedIn, logout } = useUserStore();

    const handleModeChange = (newMode) => {
        setAuthMode(newMode);
        if (newMode === 'signin') {
            setLoginOpen(true);
            setRegisterOpen(false);
        } else {
            setRegisterOpen(true);
            setLoginOpen(false);
        }
    };

    const isActive = (path) => location.pathname === path;

    const openSignIn = () => {
        setAuthMode('signin');
        setLoginOpen(true);
        setRegisterOpen(false);
    };

    const openSignUp = () => {
        setAuthMode('signup');
        setRegisterOpen(true);
        setLoginOpen(false);
    };

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const handleGoToBookings = () => {
        navigate('/booking/history');
    };

    return (
        <>
            <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group transition-transform active:scale-95">
                            <div className="bg-gradient-to-br from-red-500 to-orange-500 p-2.5 rounded-xl shadow-lg shadow-orange-200 group-hover:rotate-12 transition-transform">
                                <UtensilsCrossed className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                FoodHub
                            </span>
                        </Link>

                        {/* Navigation */}
                        <nav className="hidden md:flex items-center gap-1">
                            {[
                                { name: 'Restaurants', path: '/restaurant' },
                                { name: 'About', path: '/about' },
                                { name: 'Contact', path: '/contact' },
                            ].map((item) => (
                                <Link 
                                    key={item.path}
                                    to={item.path} 
                                    className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-lg
                                        ${isActive(item.path) 
                                            ? 'text-orange-600 bg-orange-50' 
                                            : 'text-gray-600 hover:text-orange-500 hover:bg-gray-50'
                                        }`}
                                >
                                    {item.name}
                                    {isActive(item.path) && (
                                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full" />
                                    )}
                                </Link>
                            ))}
                        </nav>

                        {/* Auth Buttons / Profile */}
                        <div className="flex items-center gap-3">
                            {isLoggedIn ? (
                                <div className="flex items-center gap-3 bg-gray-50 p-1.5 pl-4 rounded-2xl border border-gray-100">
                                    <div className="flex flex-col items-end">
                                        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold leading-none">Welcome</span>
                                        <span className="text-sm font-bold text-gray-800">
                                            {user?.firstName || 'User'}
                                        </span>
                                    </div>
                                    
                                    <div className="flex items-center gap-1.5 ml-2">
                                        {/* My Bookings Button */}
                                        <button
                                            onClick={handleGoToBookings}
                                            className="p-2.5 bg-white text-gray-600 hover:text-orange-500 rounded-xl border border-gray-200 hover:border-orange-200 transition-all shadow-sm active:scale-90"
                                            title="My Bookings"
                                        >
                                            <NotebookPen className="h-5 w-5" />
                                        </button>

                                        {/* Logout Button */}
                                        <button
                                            onClick={handleLogout}
                                            className="p-2.5 bg-white text-gray-400 hover:text-red-500 rounded-xl border border-gray-200 hover:border-red-200 transition-all shadow-sm active:scale-90"
                                            title="Logout"
                                        >
                                            <LogOut className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={openSignIn}
                                        className="hidden md:flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-gray-700 hover:text-orange-500 transition-colors"
                                    >
                                        <User className="h-4 w-4" />
                                        Sign In
                                    </button>
                                    <button
                                        onClick={openSignUp}
                                        className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-xl shadow-lg shadow-orange-100 hover:shadow-orange-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                    >
                                        Sign Up
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Modals */}
            <RegisterForm
                open={registerOpen}
                onOpenChange={setRegisterOpen}
                mode={authMode}
                onModeChange={handleModeChange}
            />

            <LoginForm 
                open={loginOpen}
                onOpenChange={setLoginOpen}
                mode={authMode}
                onModeChange={handleModeChange} 
            />
        </>
    );
}