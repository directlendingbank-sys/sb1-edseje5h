import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[500px] md:h-[600px] bg-cover bg-center flex items-center justify-center text-white"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1920')",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Stay Cool with Penguin</h2>
        <p className="text-xl md:text-2xl mb-8">
          Reliable Air Conditioning Service, Repair, and Installation in Miami
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
          Call (305) 123-4567
        </a>
      </div>
    </section>
  );
}
