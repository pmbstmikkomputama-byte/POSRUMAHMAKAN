
import React, { useState, useCallback, useEffect } from 'react';
import { MenuItem, Category, CartItem, Order, OrderType } from './types';
import { MENU_ITEMS } from './constants';
import Sidebar from './components/Sidebar';
import MenuGrid from './components/MenuGrid';
import CartSidebar from './components/CartSidebar';
import AIAssistant from './components/AIAssistant';
import ReceiptTemplate from './components/ReceiptTemplate';
import ManageMenu from './components/ManageMenu';
import AnalyticsView from './components/AnalyticsView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('pos');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [isCartOpen, setIsCartOpen] = useState(false); // Untuk mobile drawer
  const [customerPhone, setCustomerPhone] = useState(""); // Untuk kirim WA
  
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('wr_menu_items');
    return saved ? JSON.parse(saved) : MENU_ITEMS;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderHistory, setOrderHistory] = useState<Order[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  useEffect(() => {
    localStorage.setItem('wr_menu_items', JSON.stringify(menuItems));
  }, [menuItems]);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing && existing.quantity + delta > 0) {
        return prev.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i);
      }
      return prev.filter(i => i.id !== id);
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleCheckout = (orderType: OrderType, paymentAmount: number, changeAmount: number, tableNumber?: string) => {
    const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 1.1;
    const newOrder: Order = {
      id: `WR-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: Date.now(),
      items: [...cartItems],
      total,
      status: 'completed',
      orderType,
      tableNumber,
      paymentAmount,
      changeAmount
    };
    setOrderHistory(prev => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setShowCheckoutModal(true);
    setCartItems([]);
    setCustomerPhone(""); // Reset phone input
    setIsCartOpen(false);
  };

  const handlePrint = (order?: Order) => {
    if (order) {
      setLastOrder(order);
    }
    setTimeout(() => {
      window.print();
    }, 50);
  };

  const handleSendWhatsApp = () => {
    if (!lastOrder || !customerPhone) return;

    // Format phone number (handle 08... to 628...)
    let formattedPhone = customerPhone.replace(/\D/g, '');
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '62' + formattedPhone.slice(1);
    } else if (!formattedPhone.startsWith('62')) {
      formattedPhone = '62' + formattedPhone;
    }

    const subtotal = lastOrder.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const timeStr = new Date(lastOrder.timestamp).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });

    let message = `*AYAM GORENG & BAKAR "PUTRA WRINGIN" PAK AGUS*\n`;
    message += `---------------------------------\n`;
    message += `ID: ${lastOrder.id}\n`;
    message += `Tgl: ${timeStr}\n`;
    message += `Tipe: ${lastOrder.orderType.toUpperCase()}\n`;
    if (lastOrder.tableNumber) message += `Meja: ${lastOrder.tableNumber}\n`;
    message += `\n*Rincian Pesanan:*\n`;
    
    lastOrder.items.forEach(item => {
      message += `- ${item.name} (${item.quantity}x): ${ (item.price * item.quantity).toLocaleString('id-ID') }\n`;
    });

    message += `\n*Subtotal:* ${subtotal.toLocaleString('id-ID')}\n`;
    message += `*Pajak (10%):* ${tax.toLocaleString('id-ID')}\n`;
    message += `*TOTAL:* *Rp ${lastOrder.total.toLocaleString('id-ID')}*\n`;
    message += `\n*Bayar:* ${lastOrder.paymentAmount.toLocaleString('id-ID')}\n`;
    message += `*Kembalian:* ${lastOrder.changeAmount.toLocaleString('id-ID')}\n`;
    message += `\nTerima kasih telah berkunjung ke Putra Wringin Pak Agus! 🙏`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
    window.open(waUrl, '_blank');
  };

  const closeCheckoutModal = () => {
    setShowCheckoutModal(false);
  };

  const handleAddMenu = (item: MenuItem) => {
    setMenuItems(prev => [...prev, item]);
  };

  const handleUpdateMenu = (item: MenuItem) => {
    setMenuItems(prev => prev.map(i => i.id === item.id ? item : i));
    setCartItems(prev => prev.map(i => {
      if (i.id === item.id) {
        return { ...item, quantity: i.quantity };
      }
      return i;
    }));
  };

  const handleDeleteMenu = (id: string) => {
    setMenuItems(prev => prev.filter(i => i.id !== id));
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 1.1;

  return (
    <div className="flex min-h-screen bg-slate-50 flex-col md:flex-row">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col md:flex-row min-w-0 md:ml-20 lg:ml-64 mb-16 md:mb-0">
        {activeTab === 'pos' ? (
          <>
            <MenuGrid 
              items={menuItems} 
              onAddToCart={handleAddToCart}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
            
            <div className="hidden md:block">
              <CartSidebar 
                items={cartItems} 
                onUpdateQuantity={handleUpdateQuantity}
                onClear={handleClearCart}
                onCheckout={handleCheckout}
              />
            </div>

            <div className="md:hidden fixed bottom-20 right-6 z-40">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="bg-orange-600 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-2 animate-bounce hover:animate-none"
              >
                <div className="relative">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 118 0m-4 8v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm2-2V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-white text-orange-600 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-orange-600">
                      {cartItems.reduce((a, b) => a + b.quantity, 0)}
                    </span>
                  )}
                </div>
                <span className="font-bold">Rp {cartTotal.toLocaleString('id-ID')}</span>
              </button>
            </div>

            {isCartOpen && (
              <div className="md:hidden fixed inset-0 z-50 flex justify-end">
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
                <div className="relative w-[90%] bg-white h-full shadow-2xl animate-in slide-in-from-right duration-300">
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="absolute -left-12 top-6 bg-white p-2 rounded-l-xl text-slate-500 shadow-xl"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <CartSidebar 
                    items={cartItems} 
                    onUpdateQuantity={handleUpdateQuantity}
                    onClear={handleClearCart}
                    onCheckout={handleCheckout}
                  />
                </div>
              </div>
            )}
          </>
        ) : activeTab === 'manage' ? (
          <ManageMenu 
            items={menuItems}
            onAdd={handleAddMenu}
            onUpdate={handleUpdateMenu}
            onDelete={handleDeleteMenu}
          />
        ) : activeTab === 'orders' ? (
          <div className="flex-1 p-4 md:p-8">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Riwayat Order</h1>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
              <table className="w-full text-left min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tipe</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Total</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orderHistory.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-bold text-slate-800">{order.id}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                          order.orderType === 'dine-in' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                        }`}>
                          {order.orderType === 'dine-in' ? `Dine-in ${order.tableNumber ? `(M#${order.tableNumber})` : ''}` : 'Takeaway'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-orange-600">
                        Rp {order.total.toLocaleString('id-ID')}
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => handlePrint(order)}
                          className="p-2 text-slate-400 hover:text-orange-600 transition-colors rounded-lg hover:bg-orange-50"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'analytics' ? (
          <AnalyticsView orders={orderHistory} />
        ) : (
          <div className="flex-1 p-8 flex items-center justify-center text-slate-400 italic">
            Fitur tidak ditemukan.
          </div>
        )}
      </main>

      <AIAssistant />

      {/* Checkout Success Modal with Receipt Preview and WhatsApp Integration */}
      {showCheckoutModal && lastOrder && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[95vh]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Pembayaran Berhasil</h2>
                  <p className="text-xs text-slate-500">Pilih metode pengiriman struk.</p>
                </div>
              </div>
              <button onClick={closeCheckoutModal} className="p-2 text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* WhatsApp Input Section */}
            <div className="mb-6 bg-green-50 rounded-2xl p-4 border border-green-100">
              <label className="block text-[10px] font-bold text-green-700 uppercase tracking-widest mb-2">Kirim Struk ke WhatsApp</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input 
                    type="tel" 
                    placeholder="Contoh: 08123456789" 
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-green-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
                  />
                  <div className="absolute left-3.5 top-3.5 text-green-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.411.001 12.049a11.818 11.818 0 001.574 5.91L0 24l6.108-1.604a11.82 11.82 0 005.937 1.587h.005c6.634 0 12.045-5.412 12.048-12.051a11.8 11.8 0 00-3.535-8.412z"/></svg>
                  </div>
                </div>
                <button 
                  onClick={handleSendWhatsApp}
                  disabled={!customerPhone}
                  className={`px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                    customerPhone ? 'bg-green-600 text-white shadow-lg shadow-green-100 hover:bg-green-700' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Kirim
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto mb-6 bg-slate-50 rounded-2xl p-4 border border-slate-100 hide-scrollbar">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-4">Preview Struk</p>
              <ReceiptTemplate order={lastOrder} isPreview={true} />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-auto">
              <button 
                onClick={() => handlePrint()}
                className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold shadow-lg shadow-orange-100 hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Cetak Struk
              </button>
              <button 
                onClick={closeCheckoutModal}
                className="w-full py-4 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-all"
              >
                Tutup Kasir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden Receipt Component for Real Printing */}
      <ReceiptTemplate order={lastOrder} isPreview={false} />
    </div>
  );
};

export default App;
