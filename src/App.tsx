import { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Snowflake } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import StripePayment from './components/StripePayment';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Snowflake className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Penguin Air Conditioning</h1>
                <p className="text-sm text-blue-100">Miami's Trusted HVAC Experts</p>
              </div>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <nav className="hidden md:flex gap-6">
              <button onClick={() => scrollToSection('home')} className="hover:text-blue-200 transition">Home</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-blue-200 transition">About</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-blue-200 transition">Services</button>
              <button onClick={() => scrollToSection('payment')} className="hover:text-blue-200 transition">Payment</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-blue-200 transition">Contact</button>
            </nav>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden flex flex-col gap-4 mt-4 pb-4">
              <button onClick={() => scrollToSection('home')} className="text-left hover:text-blue-200 transition">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-left hover:text-blue-200 transition">About</button>
              <button onClick={() => scrollToSection('services')} className="text-left hover:text-blue-200 transition">Services</button>
              <button onClick={() => scrollToSection('payment')} className="text-left hover:text-blue-200 transition">Payment</button>
              <button onClick={() => scrollToSection('contact')} className="text-left hover:text-blue-200 transition">Contact</button>
            </nav>
          )}
        </div>
      </header>

      <main>
        <Hero />
        <About />
        <Services />
        <StripePayment />
        <Contact />
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <Snowflake className="w-5 h-5" />
                Penguin Air Conditioning
              </h3>
              <p className="text-gray-300 text-sm">Miami's trusted HVAC experts since years.</p>
            </div>
            <div>
              <h4 className="font-bold mb-2">Contact</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  (305) 123-4567
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  info@penguinac.com
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  1973 NE 147th St, Miami, FL 33181
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-2">Hours</h4>
              <div className="text-sm text-gray-300">
                <p>Mon-Sat: 9:00 AM - 5:00 PM</p>
                <p>Sun: Closed</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
            <p>&copy; 2025 Penguin Air Conditioning. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
