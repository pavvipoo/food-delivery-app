import React from 'react';
import { Star, Clock, ChevronRight, Bike } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/restaurant/${restaurant.id}/menu`);
  };

  return (
    <div 
      onClick={handleNavigate}
      className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden shrink-0">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-extrabold text-slate-800 shadow-sm uppercase tracking-wider">
          {restaurant.category}
        </div>
        {restaurant.featured && (
          <div className="absolute top-4 right-4 bg-orange-500 px-3 py-1 rounded-full text-xs font-bold text-white shadow-md">
            Featured
          </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-500 transition-colors line-clamp-1">{restaurant.name}</h3>
          <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-lg text-sm font-bold shrink-0 ml-2">
            <Star size={14} fill="currentColor" /> {restaurant.rating}
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-slate-500 text-sm mb-6 mt-1">
          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md">
            <Clock size={14} className="text-orange-500" />
            <span className="font-medium text-slate-700">{restaurant.deliveryTime} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bike size={16} className="text-slate-400" />
            <span>${restaurant.deliveryFee} Delivery</span>
          </div>
        </div>
        
        <div className="mt-auto">
          <button className="w-full bg-slate-50 hover:bg-orange-50 text-slate-700 hover:text-orange-600 border border-slate-200 hover:border-orange-200 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all group-hover:shadow-sm">
            View Menu <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
