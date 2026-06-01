import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ClipboardList, ChefHat, Bike, CheckCircle2, MapPin, Clock, PhoneCall } from 'lucide-react';

const STATUS_STEPS = [
  { id: 'placed', label: 'Order Placed', icon: ClipboardList },
  { id: 'preparing', label: 'Preparing', icon: ChefHat },
  { id: 'delivering', label: 'On the Way', icon: Bike },
  { id: 'delivered', label: 'Delivered', icon: CheckCircle2 }
];

const OrderStatus = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [eta, setEta] = useState(35);
  
  // Mock Order Details
  const orderDetails = {
    id: orderId || '84920',
    restaurantName: 'The Rustic Burger',
    items: [
      { name: 'Classic Cheeseburger', qty: 2, price: 25.98 },
      { name: 'Truffle Fries', qty: 1, price: 6.99 }
    ],
    total: 35.96,
    address: '123 Main St, Apt 4B'
  };

  // Simulate Real-time API Polling / State Updates
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // For demonstration: Auto-advance the order status every 8 seconds
    const interval = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev < STATUS_STEPS.length - 1) {
          // Reduce ETA as status advances
          if (prev === 0) setEta(25);
          if (prev === 1) setEta(10);
          if (prev === 2) setEta(0);
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const calculateProgress = () => {
    return (currentStepIndex / (STATUS_STEPS.length - 1)) * 100;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <button 
            onClick={() => navigate('/customer-dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-orange-500 font-medium transition-colors"
          >
            <ArrowLeft size={20} /> Back to Dashboard
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Tracking Order #{orderDetails.id}</h1>
          <p className="text-slate-500 font-medium">From {orderDetails.restaurantName}</p>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100 mb-8 relative overflow-hidden">
          {/* Top ETA Banner */}
          <div className="flex flex-col items-center justify-center mb-12">
            <div className="bg-orange-50 text-orange-600 p-4 rounded-full mb-4 ring-8 ring-orange-50/50">
              <Clock size={40} strokeWidth={1.5} />
            </div>
            {currentStepIndex === STATUS_STEPS.length - 1 ? (
              <h2 className="text-4xl font-extrabold text-green-500">Delivered!</h2>
            ) : (
              <>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight mb-1">{eta} <span className="text-2xl font-bold text-slate-500">min</span></h2>
                <p className="text-slate-500 font-medium">Estimated Delivery Time</p>
              </>
            )}
          </div>

          {/* Progress Bar Container */}
          <div className="relative mb-8 px-4 md:px-8">
            {/* Background Line */}
            <div className="absolute top-1/2 left-0 w-full h-1.5 bg-slate-100 -translate-y-1/2 rounded-full z-0"></div>
            
            {/* Active Progress Line */}
            <div 
              className="absolute top-1/2 left-0 h-1.5 bg-orange-500 -translate-y-1/2 rounded-full z-0 transition-all duration-1000 ease-in-out"
              style={{ width: `${calculateProgress()}%` }}
            ></div>

            {/* Steps */}
            <div className="relative z-10 flex justify-between">
              {STATUS_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                
                return (
                  <div key={step.id} className="flex flex-col items-center">
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                      isActive 
                        ? 'bg-orange-500 border-white text-white shadow-md' 
                        : 'bg-white border-slate-100 text-slate-400'
                    } ${isCurrent ? 'ring-4 ring-orange-100 scale-110' : ''}`}>
                      <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className={`mt-3 text-xs md:text-sm font-bold absolute -bottom-8 whitespace-nowrap transition-colors duration-300 ${
                      isActive ? 'text-slate-900' : 'text-slate-400'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Order Details Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-bold text-lg text-slate-900 mb-4 border-b border-slate-100 pb-3">Order Details</h3>
            <ul className="space-y-3 mb-4">
              {orderDetails.items.map((item, idx) => (
                <li key={idx} className="flex justify-between text-slate-700">
                  <span><span className="font-bold text-slate-400 mr-2">{item.qty}x</span> {item.name}</span>
                  <span className="font-medium">${item.price.toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between items-center pt-4 border-t border-slate-100 font-bold text-lg">
              <span>Total</span>
              <span>${orderDetails.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Delivery Info Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-lg text-slate-900 mb-4 border-b border-slate-100 pb-3">Delivery Info</h3>
              <div className="flex items-start gap-3 text-slate-600 mb-6">
                <MapPin className="text-slate-400 shrink-0 mt-0.5" size={20} />
                <p className="font-medium leading-relaxed">{orderDetails.address}</p>
              </div>
            </div>
            
            {currentStepIndex >= 2 && currentStepIndex < 3 && (
              <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                    <img src="https://i.pravatar.cc/150?img=11" alt="Driver" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Alex M.</p>
                    <p className="text-xs text-slate-500">Your Driver</p>
                  </div>
                </div>
                <button className="bg-white p-2 rounded-full text-slate-600 border border-slate-200 hover:text-orange-500 hover:border-orange-200 transition-colors shadow-sm">
                  <PhoneCall size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrderStatus;
