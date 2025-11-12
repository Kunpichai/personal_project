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

function RegisterForm({ open, onOpenChange, mode, onModeChange }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'signin') {
      toast.success('Signed in successfully!');
    } else {
      toast.success('Account created successfully!');
    }
    onOpenChange(false);
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
	setMobile('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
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
          {mode === 'signup' && (
            <div className="space-y-2">
              <Label htmlFor="firstName">FirstName</Label>
              <Input
                id="name"
                type="text"
                placeholder="FirstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
              <Label htmlFor="lastName">LastName</Label>
              <Input
                id="name"
                type="text"
                placeholder="LastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          )}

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
         {mode === 'signup' && (
          <div className="space-y-2">
            <Label htmlFor="mobile">Phone number</Label>
            <Input
              id="mobile"
              type="text"
              placeholder="+66123456789"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />
          </div>
           )}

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
          {mode === 'signup' && (
        <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)} 
                required
            />
        </div>
    )}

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

export default RegisterForm