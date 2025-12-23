import { useState } from 'react';
import { toast } from 'sonner';
import axios from 'axios';
import useUserStore from '../stores/userStore';
import { X } from 'lucide-react';

function LoginForm({ open, onOpenChange, mode, onModeChange }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useUserStore((state) => state.login);

  if (!open) return null; 

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = { email, password };

    try {
      const res = await axios.post("http://localhost:8888/api/v1/auth/login", formData);
      const { token, user } = res.data;

      if (mode === 'signin') {
        login(user, token);
      }

      toast.success('Signed in successfully!');
      onOpenChange(false);
      setEmail('');
      setPassword('');
    } catch (error) {
      const errMsg = error.response?.data.error || error.message;
      toast.error(errMsg);
    }
  };

  return (
    // Backdrop / Overlay
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in duration-300">
        
        {/* Close Button */}
        <button 
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent inline-block">
              Welcome Back
            </h2>
            <p className="text-gray-500 text-sm mt-2 font-medium">
              Sign in to manage your bookings and profile
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Password</label>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 mt-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-xl shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Sign In
            </button>

            {/* Switch Mode Toggle */}
            <div className="text-center pt-2">
              <p className="text-sm text-gray-500">
                Don't have an account?
                <button
                  type="button"
                  onClick={() => onModeChange('signup')}
                  className="ml-2 font-bold text-orange-600 hover:text-red-600 transition-colors"
                >
                  Sign Up
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;