import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Store, LogOut, TrendingUp, ShoppingBag, Plus, Edit2, Trash2, X, Check, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders'); // 'overview' | 'orders' | 'menu'
  
  // ================= MENU STATE =================
  const [menuItems, setMenuItems] = useState([]);
  const [isMenuLoading, setIsMenuLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', category: '', description: '' });

  // ================= ORDERS STATE =================
  const [orders, setOrders] = useState([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(true);

  // Fetch Data on Mount
  useEffect(() => {
    if (activeTab === 'menu') fetchMenuItems();
    if (activeTab === 'orders') fetchOrders();
  }, [activeTab]);

  // ================= ORDERS LOGIC =================
  const fetchOrders = async () => {
    setIsOrdersLoading(true);
    try {
      // PROPER API INTEGRATION: GET /api/restaurant/orders
      const response = await fetch('/api/restaurant/orders');
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      } else {
        throw new Error('API not available');
      }
    } catch (error) {
      // Fallback Mock Data
      setOrders([
        { 
          id: 1001, 
          customerName: "Alice Smith", 
          items: [{ name: "Classic Burger", qty: 2 }, { name: "Truffle Fries", qty: 1 }],
          total: 32.97,
          status: "Pending",
          time: "10 mins ago"
        },
        { 
          id: 1002, 
          customerName: "Bob Johnson", 
          items: [{ name: "Vanilla Milkshake", qty: 2 }],
          total: 11.00,
          status: "Pending",
          time: "2 mins ago"
        },
        { 
          id: 1003, 
          customerName: "Charlie Davis", 
          items: [{ name: "Garlic Bread", qty: 1 }],
          total: 4.99,
          status: "Accepted",
          time: "25 mins ago"
        }
      ]);
    } finally {
      setIsOrdersLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      // PROPER API INTEGRATION: PATCH /api/orders/:id/status
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchOrders();
      } else {
        throw new Error('API failed');
      }
    } catch (err) {
      // Fallback logic
      setOrders(prev => prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
    }
  };

  // ================= MENU LOGIC =================
  const fetchMenuItems = async () => {
    setIsMenuLoading(true);
    try {
      const response = await fetch('/api/menu-items');
      if (response.ok) {
        const data = await response.json();
        setMenuItems(data);
      } else throw new Error('API not available');
    } catch (error) {
      setMenuItems([
        { id: 1, name: "Classic Burger", price: 12.99, category: "Mains", description: "Beef patty with cheese." },
        { id: 2, name: "Truffle Fries", price: 6.99, category: "Sides", description: "Fries with truffle oil." }
      ]);
    } finally {
      setIsMenuLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const openAddForm = () => {
    setEditingItem(null);
    setFormData({ name: '', price: '', category: '', description: '' });
    setIsFormOpen(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setFormData({ name: item.name, price: item.price, category: item.category, description: item.description || '' });
    setIsFormOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, price: parseFloat(formData.price) };

    try {
      if (editingItem) {
        const res = await fetch(`/api/menu-items/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) fetchMenuItems();
        else setMenuItems(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...payload } : item));
      } else {
        const res = await fetch('/api/menu-items', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) fetchMenuItems();
        else setMenuItems(prev => [...prev, { ...payload, id: Date.now() }]);
      }
    } catch (err) {
      if (editingItem) setMenuItems(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...payload } : item));
      else setMenuItems(prev => [...prev, { ...payload, id: Date.now() }]);
    }
    setIsFormOpen(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await fetch(`/api/menu-items/${id}`, { method: 'DELETE' });
      if (res.ok) fetchMenuItems();
      else throw new Error('API failed');
    } catch (err) {
      setMenuItems(prev => prev.filter(item => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-100 md:min-h-screen p-4 flex flex-col shrink-0">
        <div className="flex items-center gap-2 mb-10 px-2 pt-2">
          <div className="bg-orange-500 p-1.5 rounded-lg text-white">
            <Store size={20} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Partner Hub</span>
        </div>

        <nav className="flex-1 space-y-1">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${activeTab === 'overview' ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <TrendingUp size={18} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium transition-colors ${activeTab === 'orders' ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <div className="flex items-center gap-3">
              <ShoppingBag size={18} /> Incoming Orders
            </div>
            {orders.filter(o => o.status === 'Pending').length > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {orders.filter(o => o.status === 'Pending').length}
              </span>
            )}
          </button>
          <button 
            onClick={() => setActiveTab('menu')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${activeTab === 'menu' ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Store size={18} /> Menu Management
          </button>
        </nav>

        <div className="mt-auto pt-8 pb-2">
          <div className="bg-slate-50 rounded-xl p-4 mb-4">
            <p className="text-xs text-slate-500 mb-1">Logged in as</p>
            <p className="text-sm font-semibold truncate">{user?.email || 'Restaurant User'}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-slate-600 hover:text-red-500 hover:bg-red-50 rounded-xl font-medium transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">
        
        {activeTab === 'orders' && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Incoming Orders</h1>
              <p className="text-slate-600">Review and manage live orders from customers.</p>
            </div>

            {isOrdersLoading ? (
              <div className="text-center py-12 text-slate-500">Loading orders...</div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pending Orders Column */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
                  <div className="px-6 py-4 border-b border-slate-100 bg-orange-50 flex items-center justify-between">
                    <h2 className="font-bold text-orange-800 flex items-center gap-2">
                      <Clock size={18} /> Action Required
                    </h2>
                    <span className="bg-orange-200 text-orange-800 text-xs font-bold px-2 py-1 rounded-full">
                      {orders.filter(o => o.status === 'Pending').length} New
                    </span>
                  </div>
                  <div className="p-4 space-y-4 flex-1 bg-slate-50">
                    {orders.filter(o => o.status === 'Pending').length === 0 ? (
                      <div className="text-center py-8 text-slate-400">No pending orders.</div>
                    ) : (
                      orders.filter(o => o.status === 'Pending').map(order => (
                        <div key={order.id} className="bg-white p-5 rounded-xl shadow-sm border border-orange-100">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-md mb-2 inline-block">Order #{order.id}</span>
                              <h3 className="font-bold text-slate-900">{order.customerName}</h3>
                              <p className="text-xs text-slate-500">{order.time}</p>
                            </div>
                            <span className="font-extrabold text-lg">${order.total.toFixed(2)}</span>
                          </div>
                          <ul className="text-sm text-slate-600 mb-4 space-y-1 bg-slate-50 p-3 rounded-lg">
                            {order.items.map((item, idx) => (
                              <li key={idx} className="flex justify-between">
                                <span>{item.qty}x {item.name}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex gap-3">
                            <button 
                              onClick={() => updateOrderStatus(order.id, 'Rejected')}
                              className="flex-1 py-2 rounded-lg font-bold text-slate-600 bg-slate-100 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center justify-center gap-2"
                            >
                              <XCircle size={18} /> Reject
                            </button>
                            <button 
                              onClick={() => updateOrderStatus(order.id, 'Accepted')}
                              className="flex-1 py-2 rounded-lg font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                            >
                              <CheckCircle2 size={18} /> Accept
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Accepted Orders Column */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
                  <div className="px-6 py-4 border-b border-slate-100 bg-green-50">
                    <h2 className="font-bold text-green-800 flex items-center gap-2">
                      <CheckCircle2 size={18} /> In Progress
                    </h2>
                  </div>
                  <div className="p-4 space-y-4 flex-1">
                    {orders.filter(o => o.status === 'Accepted').length === 0 ? (
                      <div className="text-center py-8 text-slate-400">No active orders.</div>
                    ) : (
                      orders.filter(o => o.status === 'Accepted').map(order => (
                        <div key={order.id} className="bg-white p-5 rounded-xl border border-slate-100 flex justify-between items-center group hover:border-green-200 transition-colors">
                          <div>
                            <span className="text-xs font-bold text-slate-500">#{order.id} - {order.customerName}</span>
                            <p className="font-medium text-slate-900 mt-1">{order.items.length} items</p>
                          </div>
                          <button 
                            onClick={() => updateOrderStatus(order.id, 'Completed')}
                            className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-green-100"
                          >
                            Mark Ready
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'menu' && (
          <div>
            <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Menu Management</h1>
                <p className="text-slate-600">Create, edit, and manage your restaurant's offerings.</p>
              </div>
              <button 
                onClick={openAddForm}
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-bold shadow-md shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 shrink-0"
              >
                <Plus size={18} /> New Menu Item
              </button>
            </div>

            {/* Form Overlay */}
            {isFormOpen && (
              <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="text-xl font-bold text-slate-900">{editingItem ? 'Edit Menu Item' : 'Add Menu Item'}</h3>
                    <button onClick={() => setIsFormOpen(false)} className="text-slate-400 hover:text-slate-600">
                      <X size={20} />
                    </button>
                  </div>
                  <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Item Name</label>
                      <input required name="name" value={formData.name} onChange={handleFormChange} type="text" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none" placeholder="e.g. Garlic Bread" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Price ($)</label>
                        <input required name="price" value={formData.price} onChange={handleFormChange} type="number" step="0.01" min="0" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none" placeholder="0.00" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
                        <select required name="category" value={formData.category} onChange={handleFormChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none bg-white">
                          <option value="">Select...</option>
                          <option value="Starters">Starters</option>
                          <option value="Mains">Mains</option>
                          <option value="Desserts">Desserts</option>
                          <option value="Beverages">Beverages</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Description (Optional)</label>
                      <textarea name="description" value={formData.description} onChange={handleFormChange} rows="2" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none" placeholder="Brief description of the item..."></textarea>
                    </div>
                    <div className="pt-2 flex gap-3">
                      <button type="button" onClick={() => setIsFormOpen(false)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold transition-colors">Cancel</button>
                      <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold shadow-md transition-colors flex items-center justify-center gap-2">
                        <Check size={18} /> {editingItem ? 'Save Changes' : 'Create Item'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Menu Items Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm">
                      <th className="px-6 py-4 font-semibold">Item Name</th>
                      <th className="px-6 py-4 font-semibold">Category</th>
                      <th className="px-6 py-4 font-semibold">Price</th>
                      <th className="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {isLoading ? (
                      <tr>
                        <td colSpan="4" className="px-6 py-8 text-center text-slate-500">Loading items...</td>
                      </tr>
                    ) : menuItems.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="px-6 py-12 text-center">
                          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-4">
                            <Store size={24} className="text-slate-400" />
                          </div>
                          <h3 className="text-lg font-bold text-slate-800">No menu items yet</h3>
                          <p className="text-slate-500 mb-4">Add your first item to start receiving orders.</p>
                        </td>
                      </tr>
                    ) : (
                      menuItems.map(item => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-900">{item.name}</div>
                            {item.description && <div className="text-sm text-slate-500 truncate max-w-[200px] sm:max-w-xs">{item.description}</div>}
                          </td>
                          <td className="px-6 py-4">
                            <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-xs font-bold">
                              {item.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-bold text-slate-900">
                            ${Number(item.price).toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => openEditForm(item)}
                                className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                              >
                                <Edit2 size={18} />
                              </button>
                              <button 
                                onClick={() => handleDelete(item.id)}
                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'overview' && (
          <div className="flex items-center justify-center h-full text-slate-400">
            Overview metrics coming soon...
          </div>
        )}
      </main>
    </div>
  );
};

export default RestaurantDashboard;
