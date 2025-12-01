export default function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-600 text-center mb-8">About Us</h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3">
              <img
                src="https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Scott F., Owner of Penguin Air Conditioning"
                className="rounded-full w-64 h-64 object-cover shadow-lg mx-auto border-4 border-blue-600"
              />
              <p className="text-center mt-4 font-semibold text-gray-700">Scott F., Owner</p>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                At Penguin Air Conditioning, we specialize in Air Conditioning Service, Repair, and Installation of Air Conditioners, along with Preventative Maintenance. Owned by Scott F., we've been keeping Miami homes and businesses comfortable for years.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our commitment to quality and customer satisfaction sets us apart. Serving the Miami Area with pride, we provide fast, reliable service that you can trust.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">10+</p>
                  <p className="text-gray-600">Years Experience</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">100%</p>
                  <p className="text-gray-600">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
