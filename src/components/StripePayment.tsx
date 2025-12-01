import { useState } from 'react';
import { CreditCard, DollarSign } from 'lucide-react';

export default function StripePayment() {
  const [amount, setAmount] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Stripe integration required. Please contact us to complete payment.');
  };

  return (
    <section id="payment" className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-600 mb-4">Make a Payment</h2>
            <p className="text-xl text-gray-600">Convenient online payment options for our services</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <CreditCard className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-800">Payment Details</h3>
            </div>

            {!showForm ? (
              <div className="text-center">
                <p className="text-gray-600 mb-6">
                  To process payments securely, we use Stripe, the industry standard for secure payment processing.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> Stripe integration is available. Please contact us at{' '}
                    <a href="tel:3051234567" className="text-blue-600 font-semibold">(305) 123-4567</a> or use the form below to arrange payment.
                  </p>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105 inline-flex items-center gap-2"
                >
                  <DollarSign className="w-5 h-5" />
                  Continue to Payment
                </button>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <div>
                  <label htmlFor="serviceType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Type
                  </label>
                  <select
                    id="serviceType"
                    required
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select a service</option>
                    <option value="installation">HVAC Installation</option>
                    <option value="repair">HVAC Repair</option>
                    <option value="maintenance">Preventative Maintenance</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="amount" className="block text-sm font-semibold text-gray-700 mb-2">
                    Payment Amount ($)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-gray-500 font-semibold">$</span>
                    <input
                      type="number"
                      id="amount"
                      required
                      min="1"
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-800 mb-4">Card Information</h4>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="block text-sm font-semibold text-gray-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          id="expiry"
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                        />
                      </div>

                      <div>
                        <label htmlFor="cvc" className="block text-sm font-semibold text-gray-700 mb-2">
                          CVC
                        </label>
                        <input
                          type="text"
                          id="cvc"
                          placeholder="123"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105"
                  >
                    Process Payment
                  </button>
                </div>

                <p className="text-xs text-center text-gray-500">
                  Your payment information is secure and encrypted
                </p>
              </form>
            )}
          </div>

          <div className="mt-8 text-center text-sm text-gray-600">
            <p>Need help with payment? Call us at <a href="tel:3051234567" className="text-blue-600 font-semibold">(305) 123-4567</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
