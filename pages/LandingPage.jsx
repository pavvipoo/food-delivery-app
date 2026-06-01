import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Clock, 
  Store, 
  MapPin, 
  Headphones, 
  Star,
  Facebook,
  Twitter,
  Instagram
} from 'lucide-react';

const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="bg-orange-500 p-2 rounded-xl text-white">
                <Store size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500 tracking-tight">
                CraveDash
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-slate-600 hover:text-orange-500 font-medium transition-colors">Home</a>
              <a href="#features" className="text-slate-600 hover:text-orange-500 font-medium transition-colors">Features</a>
              <a href="#restaurants" className="text-slate-600 hover:text-orange-500 font-medium transition-colors">Restaurants</a>
              <div className="flex items-center gap-4 ml-4 border-l border-slate-200 pl-8">
                <button className="text-slate-700 hover:text-orange-500 font-semibold transition-colors">
                  Login
                </button>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-semibold transition-all transform hover:scale-105 shadow-md hover:shadow-orange-200">
                  Sign Up
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-orange-500 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-xl absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#home" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-orange-50 rounded-lg">Home</a>
              <a href="#features" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-orange-50 rounded-lg">Features</a>
              <a href="#restaurants" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-orange-50 rounded-lg">Restaurants</a>
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3 px-3">
                <button className="w-full text-center text-slate-700 font-semibold py-3 border border-slate-200 rounded-xl hover:bg-slate-50">
                  Login
                </button>
                <button className="w-full text-center bg-orange-500 text-white font-semibold py-3 rounded-xl shadow-md hover:bg-orange-600">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          <div className="flex-1 text-center lg:text-left space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 font-medium text-sm mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              Now delivering in your city!
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Delicious food, <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                delivered fast
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Craving something special? Discover the best local restaurants and get your favorite meals delivered fresh and fast to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl hover:shadow-orange-300 flex items-center justify-center gap-2">
                Explore Menu <ChevronRight size={20} />
              </button>
              <button className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg transition-all hover:border-slate-300 flex items-center justify-center">
                Login to Account
              </button>
            </div>
            
            <div className="pt-8 flex items-center justify-center lg:justify-start gap-6 text-slate-500">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden z-[${4-i}]`}>
                     <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User avatar" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-start">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <span className="text-sm font-medium mt-1">
                  <strong className="text-slate-800">4.9/5</strong> from 10k+ reviews
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
            {/* Decorative background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-orange-200 to-red-100 rounded-full blur-3xl opacity-50 z-0"></div>
            
            <div className="relative z-10 grid grid-cols-2 gap-4 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              <div className="space-y-4 translate-y-8">
                <div className="bg-white p-3 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow border border-white/50 backdrop-blur-sm overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop" alt="Burger" className="w-full h-48 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500" />
                  <div className="mt-3 px-1">
                    <h3 className="font-bold text-slate-800">Juicy Burger</h3>
                    <p className="text-orange-500 font-semibold">$12.99</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow border border-white/50 backdrop-blur-sm overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop" alt="Pasta" className="w-full h-40 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500" />
                  <div className="mt-3 px-1">
                    <h3 className="font-bold text-slate-800">Truffle Pasta</h3>
                    <p className="text-orange-500 font-semibold">$18.50</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 -translate-y-4">
                <div className="bg-white p-3 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow border border-white/50 backdrop-blur-sm overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop" alt="Pizza" className="w-full h-40 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500" />
                  <div className="mt-3 px-1">
                    <h3 className="font-bold text-slate-800">Pepperoni Pizza</h3>
                    <p className="text-orange-500 font-semibold">$16.00</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow border border-white/50 backdrop-blur-sm overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop" alt="Salad" className="w-full h-48 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500" />
                  <div className="mt-3 px-1">
                    <h3 className="font-bold text-slate-800">Healthy Bowl</h3>
                    <p className="text-orange-500 font-semibold">$10.99</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute top-1/4 -right-8 bg-white py-3 px-5 rounded-2xl shadow-xl flex items-center gap-3 z-20 animate-bounce" style={{animationDuration: '3s'}}>
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Delivery in</p>
                <p className="font-bold text-slate-800">Under 30 mins</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-orange-500 font-bold uppercase tracking-wider text-sm mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">More than just delivery</h3>
            <p className="text-lg text-slate-600">We don't just deliver food; we deliver an experience. Here's what makes us the best choice for your cravings.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="group bg-slate-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100">
              <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 shadow-inner">
                <Clock size={32} strokeWidth={2} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Lightning Fast Delivery</h4>
              <p className="text-slate-600 leading-relaxed">Our advanced routing technology ensures your food arrives piping hot, typically under 30 minutes from top-rated restaurants.</p>
            </div>

            {/* Feature 2 */}
            <div className="group bg-slate-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 shadow-inner">
                <Store size={32} strokeWidth={2} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Trusted Local Partners</h4>
              <p className="text-slate-600 leading-relaxed">We carefully curate and partner with the finest local restaurants, from hidden gems to popular chains you know and love.</p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-slate-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100">
              <div className="w-16 h-16 bg-yellow-100 text-yellow-500 rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 shadow-inner">
                <MapPin size={32} strokeWidth={2} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Live Order Tracking</h4>
              <p className="text-slate-600 leading-relaxed">Watch your order travel in real-time from the kitchen to your doorstep with our accurate GPS tracking system.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 z-0"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500/20 to-transparent z-0"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/20 rounded-full blur-3xl z-0"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to order?</h2>
          <p className="text-xl text-slate-300 mb-10">Join thousands of happy customers who are already enjoying our fast delivery service.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-orange-500/30">
              Get Started Now
            </button>
            <button className="bg-transparent hover:bg-white/10 text-white border-2 border-slate-600 hover:border-white px-8 py-4 rounded-full font-bold text-lg transition-all">
              Download App
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-orange-500 p-1.5 rounded-lg text-white">
                  <Store size={20} strokeWidth={2.5} />
                </div>
                <span className="text-xl font-bold text-slate-900 tracking-tight">CraveDash</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Making delicious food accessible to everyone, anywhere, anytime. Fast delivery, trusted partners.
              </p>
              <div className="flex space-x-4 pt-2">
                <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors"><Instagram size={20} /></a>
              </div>
            </div>

            {/* Links Group 1 */}
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Links Group 2 */}
            <div>
              <h4 className="font-bold text-slate-900 mb-4">For Partners</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Add your restaurant</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Deliver with us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Partner HQ</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Business Apps</a></li>
              </ul>
            </div>

            {/* Links Group 3 */}
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} CraveDash Inc. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1"><Headphones size={16} /> 24/7 Support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
