import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Mock Data for demonstration since backend isn't ready
const MOCK_MENUS = {
  '1': [
    { id: 101, name: "Classic Cheeseburger", description: "Juicy 100% Angus beef patty with melted aged cheddar, crisp lettuce, tomato, and our secret sauce.", price: 12.99, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop" },
    { id: 102, name: "Truffle Parmesan Fries", description: "Golden crispy fries tossed in white truffle oil and topped with shaved parmesan cheese.", price: 6.99, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=800&auto=format&fit=crop" },
    { id: 103, name: "Vanilla Bean Milkshake", description: "Thick, hand-spun milkshake made with real Madagascar vanilla beans and fresh cream.", price: 5.50, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop" }
  ],
  'default': [
    { id: 201, name: "Margherita Pizza", description: "San Marzano tomato sauce, fresh mozzarella, and basil baked in a wood-fired oven.", price: 15.99, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop" },
    { id: 202, name: "Garlic Knots", description: "Freshly baked dough knots brushed with garlic herb butter and served with marinara.", price: 4.99, image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=800&auto=format&fit=crop" },
    { id: 203, name: "Tiramisu", description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.", price: 7.99, image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop" }
  ]
};

const Menu = () => {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Use global cart context
  const { addToCart, itemCount, setIsCartOpen } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Simulate fetching menu data
    setLoading(true);
    setTimeout(() => {
      setMenuItems(MOCK_MENUS[restaurantId] || MOCK_MENUS['default']);
      setLoading(false);
    }, 600);
  }, [restaurantId]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-orange-500 font-medium transition-colors"
          >
            <ArrowLeft size={20} /> Back
          </button>
          
          <div className="flex items-center gap-2 relative">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-orange-50 p-2 rounded-full text-orange-500 hover:bg-orange-100 transition-colors"
            >
              <ShoppingCart size={24} />
            </button>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Hero Banner (Mocked for restaurant) */}
      <div className="h-48 md:h-64 bg-slate-800 relative w-full overflow-hidden">
        <img 
          src={menuItems[0]?.image || "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop"} 
          alt="Restaurant Banner" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 lg:p-10 max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2">Restaurant Menu</h1>
          <p className="text-slate-200 text-lg">Select items to add to your order</p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {loading ? (
          <div className="space-y-6 mt-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-4 rounded-2xl flex gap-4 border border-slate-100 shadow-sm animate-pulse">
                <div className="w-32 h-32 bg-slate-200 rounded-xl shrink-0"></div>
                <div className="flex-1 py-2">
                  <div className="h-6 w-1/2 bg-slate-200 rounded mb-3"></div>
                  <div className="h-4 w-full bg-slate-100 rounded mb-2"></div>
                  <div className="h-4 w-3/4 bg-slate-100 rounded mb-4"></div>
                  <div className="h-6 w-1/4 bg-orange-100 rounded mt-auto"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6 mt-4">
            {menuItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row group">
                <div className="sm:w-48 h-48 sm:h-auto overflow-hidden shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">{item.name}</h3>
                    <span className="font-bold text-lg text-slate-800 ml-4">${item.price.toFixed(2)}</span>
                  </div>
                  
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="mt-auto flex justify-end">
                    <button 
                      onClick={() => addToCart(item)}
                      className="bg-orange-50 hover:bg-orange-500 text-orange-600 hover:text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors"
                    >
                      <Plus size={18} strokeWidth={3} /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Menu;
