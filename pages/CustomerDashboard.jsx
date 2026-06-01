import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Store, LogOut, Search, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';

const MOCK_RESTAURANTS = [
  {
    id: 1,
    name: "The Rustic Burger",
    category: "American",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    deliveryTime: "20-30",
    deliveryFee: "1.99",
    featured: true
  },
  {
    id: 2,
    name: "Nonna's Pasta & Pizza",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    deliveryTime: "35-45",
    deliveryFee: "2.99"
  },
  {
    id: 3,
    name: "Sushi Master",
    category: "Japanese",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    deliveryTime: "40-55",
    deliveryFee: "3.49",
    featured: true
  },
  {
    id: 4,
    name: "Spice Route",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    deliveryTime: "30-40",
    deliveryFee: "0.99"
  },
  {
    id: 5,
    name: "Green Bowl Harvest",
    category: "Healthy",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    deliveryTime: "15-25",
    deliveryFee: "0.00"
  },
  {
    id: 6,
    name: "El Camino Tacos",
    category: "Mexican",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    deliveryTime: "25-35",
    deliveryFee: "1.49"
  }
];

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Dashboard Navbar */}
      <nav className="bg-white border-b border-slate-100 shadow-sm px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-orange-500 p-1.5 rounded-lg text-white shadow-md shadow-orange-200">
            <Store size={20} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">CraveDash</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm font-semibold text-slate-700 hidden sm:block bg-slate-100 px-3 py-1.5 rounded-full">
            {user?.email || 'Customer'}
          </span>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 font-bold text-sm transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Browse Local Flavors</h1>
          <p className="text-lg text-slate-600">Discover and order from the best restaurants near you.</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3 mb-10 max-w-3xl focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100 transition-all">
          <div className="pl-3 text-slate-400">
            <Search size={22} />
          </div>
          <input 
            type="text" 
            placeholder="Search for restaurants, cuisines, or dishes..." 
            className="w-full focus:outline-none text-slate-700 bg-transparent py-2 text-lg font-medium placeholder:font-normal placeholder:text-slate-400"
          />
          <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-3 rounded-xl transition-colors">
            <SlidersHorizontal size={20} />
          </button>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_RESTAURANTS.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;
