import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
      <>
        <AppRouter />
        <Toaster position="top-center" richColors />
      </>
  );
}


