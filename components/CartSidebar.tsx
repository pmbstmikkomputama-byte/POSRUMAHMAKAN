
import React, { useEffect, useState } from 'react';
import { CartItem, OrderType } from '../types';
import { geminiService } from '../services/geminiService';

interface CartSidebarProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onClear: () => void;
  onCheckout: (orderType: OrderType, paymentAmount: number, changeAmount: number, tableNumber?: string) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ items, onUpdateQuantity, onClear, onCheckout }) => {
  const [aiSuggestion, setAiSuggestion] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [tableNumber, setTableNumber] = useState("");
  const [paymentAmount, setPaymentAmount] = useState<number | "">("");

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  
  const changeAmount = paymentAmount !== "" ? Math.max(0, paymentAmount - total) : 0;
  const isPaymentSufficient = paymentAmount !== "" && paymentAmount >= total;

  useEffect(() => {
    if (items.length > 0) {
      const fetchAi = async () => {
        setIsAiLoading(true);
        const suggestion = await geminiService.getSmartRecommendation(
          items.map(i => i.name),
          [] 
        );
        setAiSuggestion(suggestion);
        setIsAiLoading(false);
      };
      
      const timeout = setTimeout(fetchAi, 1000);
      return () => clearTimeout(timeout);
    } else {
      setAiSuggestion("");
      setPaymentAmount("");
    }
  }, [items.length]);

  return (
    <div className="w-full md:w-80 lg:w-96 bg-white border-l border-slate-200 flex flex-col h-full md:h-screen md:sticky md:top-0 z-20 overflow-hidden shadow-2xl md:shadow-none">
      <div className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Pesanan</h2>
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Wringin POS</p>
        </div>
        <button 
          onClick={onClear}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 hide-scrollbar">
        {/* Order Type Selector */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setOrderType('dine-in')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              orderType === 'dine-in' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Makan di Sini
          </button>
          <button
            onClick={() => setOrderType('takeaway')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              orderType === 'takeaway' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Bungkus
          </button>
        </div>

        {orderType === 'dine-in' && (
          <div className="animate-in fade-in slide-in-from-top-2">
            <input 
              type="text" 
              placeholder="Nomor Meja" 
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        )}

        <div className="space-y-3">
          {items.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center opacity-30 text-center">
              <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 118 0m-4 8v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm2-2V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <p className="text-xs font-bold uppercase tracking-widest">Kosong</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 text-xs truncate">{item.name}</p>
                  <p className="text-[10px] text-orange-600 font-bold">Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="w-6 h-6 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-500 hover:bg-orange-500 hover:text-white transition-all text-xs"
                  >
                    -
                  </button>
                  <span className="w-4 text-center text-[11px] font-bold">{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="w-6 h-6 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-500 hover:bg-orange-500 hover:text-white transition-all text-xs"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && aiSuggestion && (
          <div className="bg-orange-50 border border-orange-100 p-3 rounded-xl">
            <p className="text-[10px] font-bold text-orange-800 uppercase tracking-wide mb-1 flex items-center gap-1">
              <span>✨</span> Rekomendasi
            </p>
            <p className="text-[10px] text-orange-700 leading-relaxed italic">"{aiSuggestion}"</p>
          </div>
        )}
      </div>

      <div className="p-4 md:p-6 bg-white border-t border-slate-100">
        <div className="space-y-1.5 mb-4">
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>Subtotal</span>
            <span>Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-slate-800 pt-1 border-t border-slate-100">
            <span>Total</span>
            <span className="text-orange-600">Rp {total.toLocaleString('id-ID')}</span>
          </div>
        </div>

        {items.length > 0 && (
          <div className="space-y-3 mb-4">
            <input 
              type="number" 
              placeholder="Jumlah Bayar" 
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value === "" ? "" : Number(e.target.value))}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-orange-500"
            />
            {isPaymentSufficient && (
              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Kembalian</span>
                <span className="text-sm font-bold text-green-600">Rp {changeAmount.toLocaleString('id-ID')}</span>
              </div>
            )}
          </div>
        )}

        <button 
          disabled={items.length === 0 || !isPaymentSufficient}
          onClick={() => onCheckout(orderType, Number(paymentAmount), changeAmount, tableNumber)}
          className={`w-full py-3.5 rounded-xl font-bold transition-all shadow-lg text-sm ${
            items.length === 0 || !isPaymentSufficient
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none' 
              : 'bg-orange-500 text-white shadow-orange-200 hover:bg-orange-600 active:scale-95'
          }`}
        >
          {items.length > 0 && !isPaymentSufficient ? 'Bayar Belum Cukup' : 'Konfirmasi Bayar'}
        </button>
      </div>
    </div>
  );
};

export default CartSidebar;
