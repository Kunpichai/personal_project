import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, User, History } from 'lucide-react';
import { Button } from './ui/button';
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
    } else { // newMode === 'signup'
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
        console.log("sign upppp")
        setAuthMode('signup');
        setRegisterOpen(true);
        setLoginOpen(false);
    };

    const  handleLogout = async () => {
        console.log("Attempting to log out and navigate...");
        await logout()
        navigate('/')
        console.log("Logout and navigation complete.");
    }
    
    const handleGoToBookings = () => {
    navigate('/booking/history');
    console.log("Navigating to /booking/history");
};


    return (
        <>
            <header className="bg-white sticky top-0 z-50 shadow-sm">
                <div className="container mx-auto px-4 lg:px-6">
                    <div className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-linear-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                                <UtensilsCrossed className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl text-gray-900" style={{ fontWeight: 600 }}>FoodHub</span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-8">
                            <Link to="/restaurant" className={`transition-colors text-sm ${isActive('/main') ? 'text-red-500' : 'text-gray-700 hover:text-red-500'}`}>Restaurants</Link>
                            <Link to="/about" className={`transition-colors text-sm ${isActive('/about') ? 'text-red-500' : 'text-gray-700 hover:text-red-500'}`}>About</Link>
                            <Link to="/contact" className={`transition-colors text-sm ${isActive('/contact') ? 'text-red-500' : 'text-gray-700 hover:text-red-500'}`}>Contact</Link>
                        </nav>

                        <div className="flex items-center gap-2">
                             {isLoggedIn ? (
                                <div className='flex item-center gap-2'>
                                    <span className='text-gray-700 font-medium'>
                                        Hi, {user?.firstName || user?.email}
                                    </span>
                                    <Button
                                        onClick={handleGoToBookings}
                                        variant="outline"
                                        size="sm"
                                        className="border-gray-300 text-gray-700 hover:text-red-500 flex items-center gap-1"
                                    >
                                        Bookings
                                    </Button>
                                    <Button
                                        onClick={handleLogout}
                                        variant="outline"
                                        size="sm"
                                    > 
                                        Logout
                                    </Button>
                                </div>
                            ) : ( 
                                <>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={openSignIn} 
                                        className="hidden md:flex text-gray-700 hover:text-red-500"
                                    >
                                        <User className="h-4 w-4 mr-1" />
                                        Sign In
                                    </Button>
                                    <Button
                                        size="sm"
                                        onClick={openSignUp}
                                        className="hidden md:flex bg-linear-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600"
                                    >
                                        Sign Up
                                    </Button>
                                </>
                              )}  
                        </div>
                    </div>
                </div>
            </header>


            <RegisterForm
                open={registerOpen}
                onOpenChange={setRegisterOpen}
                mode={authMode}
                onModeChange={handleModeChange}
            />

            <LoginForm open={loginOpen}
                onOpenChange={setLoginOpen}
                mode={authMode}
                onModeChange={handleModeChange} />

        </>
    );
}