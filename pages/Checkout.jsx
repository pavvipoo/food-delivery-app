import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CreditCard, MapPin, CheckCircle2, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    card: '',
    expiry: '',
    cvc: ''
  });

  // Redirect if cart is empty
  React.useEffect(() => {
    if (cartItems.length === 0 && !isSubmitting) {
      navigate('/customer-dashboard');
    }
  }, [cartItems, navigate, isSubmitting]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Call for placing order
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart(); // Data consistency fix
      // Navigate to order tracker with a random ID
      const orderId = Math.floor(10000 + Math.random() * 90000);
      navigate(`/order/${orderId}`);
    }, 1500);
  };

  if (cartItems.length === 0 && !isSubmitting) return null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-orange-500 font-medium transition-colors"
          >
            <ArrowLeft size={20} /> Back
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col lg:flex-row gap-8">
        
        {/* Checkout Form */}
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Secure Checkout</h1>
          
          <form onSubmit={handlePlaceOrder} className="space-y-8">
            {/* Delivery Details */}
            <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                <MapPin className="text-orange-500" /> Delivery Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Street Address</label>
                  <input required name="address" value={formData.address} onChange={handleChange} type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all" placeholder="123 Main St, Apt 4B" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">City</label>
                  <input required name="city" value={formData.city} onChange={handleChange} type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all" placeholder="New York" />
                </div>
              </div>
            </section>

            {/* Payment Details */}
            <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                <CreditCard className="text-orange-500" /> Payment Method
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Card Number</label>
                  <input required name="card" value={formData.card} onChange={handleChange} type="text" maxLength="16" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all" placeholder="0000 0000 0000 0000" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Expiry Date</label>
                    <input required name="expiry" value={formData.expiry} onChange={handleChange} type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">CVC</label>
                    <input required name="cvc" value={formData.cvc} onChange={handleChange} type="text" maxLength="4" placeholder="123" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all" />
                  </div>
                </div>
              </div>
            </section>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl font-extrabold text-lg shadow-xl shadow-orange-500/30 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <><Loader2 className="animate-spin" /> Processing...</>
              ) : (
                <><CheckCircle2 /> Place Order - ${(cartTotal + 2.99).toFixed(2)}</>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="w-full lg:w-96 shrink-0">
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-start">
                  <div className="flex gap-3">
                    <span className="font-bold text-slate-400">{item.quantity}x</span>
                    <span className="font-medium text-slate-900">{item.name}</span>
                  </div>
                  <span className="font-medium text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-100">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="font-medium">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Delivery Fee</span>
                <span className="font-medium">$2.99</span>
              </div>
              <div className="flex justify-between text-xl font-black text-slate-900 pt-4 border-t border-slate-100">
                <span>Total</span>
                <span className="text-orange-500">${(cartTotal + 2.99).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>

      </main>
    </div>
  );
};

export default Checkout;
