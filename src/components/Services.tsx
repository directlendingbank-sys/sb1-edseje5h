import { Settings, Wrench, Shield, Snowflake } from 'lucide-react';

const services = [
  {
    icon: Settings,
    title: 'HVAC Installation or Replacement',
    description: 'New systems tailored to your needs. We install high-efficiency units that keep you cool and save on energy costs.',
    image: 'https://images.pexels.com/photos/8486916/pexels-photo-8486916.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Wrench,
    title: 'HVAC System Repair',
    description: 'Fast, reliable fixes to get you back to comfort. Our experienced technicians diagnose and repair all AC issues.',
    image: 'https://images.pexels.com/photos/5691607/pexels-photo-5691607.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Shield,
    title: 'Preventative Maintenance',
    description: 'Keep your system running efficiently year-round. Regular maintenance extends the life of your AC and prevents costly breakdowns.',
    image: 'https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-600 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">Professional HVAC solutions for your home and business</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 p-3 rounded-full">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Snowflake className="w-5 h-5 text-blue-600" />
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
