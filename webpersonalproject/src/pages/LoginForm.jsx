import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Button } from '../components/ui//button';
import { Input } from '../components/ui//input';
import { Label } from '../components/ui//label';
import { toast } from 'sonner';
import axios from 'axios';
import useUserStore from '../stores/userStore';

function LoginForm({ open, onOpenChange, mode, onModeChange }) {
  console.log('mode LoginForm', mode)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // const [resetForm, setResetForm] = useState(true)
  const login = useUserStore(state => state.login)

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {email, password};
    console.log(formData, "formData")
    
    try{
    const res = await axios.post("http://localhost:8888/api/v1/auth/login", formData)
    console.log('res', res);  
    const { token, user } = res.data;

    if( mode === 'signin') {
      login(user, token)
    }
    
    const successMessage = mode === 'signin' ? 'Signed in successfully!' : 'Account created successfully!';
    toast.success(successMessage);
   
    onOpenChange(false);
    setEmail('');
    setPassword('');
  
  }catch (error) {
    const errMsg = error.response?.data.error || error.message
		toast.error(errMsg)
  }

};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xs">
        <DialogHeader>
          <DialogTitle className="text-gray-900">
            {mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'signin'
              ? 'Welcome back! Sign in to your account.'
              : 'Create an account to start booking restaurants.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-linear-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600"
          >
            {mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => onModeChange(mode === 'signin' ? 'signup' : 'signin')}
              className="text-red-500 hover:text-red-600 transition-colors"
            >
              {mode === 'signin'
                ? "Don't have an account? Sign up"
                : 'Already have an account? Sign in'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default LoginForm