
import React from 'react';
import { Order } from '../types';

interface ReceiptTemplateProps {
  order: Order | null;
  isPreview?: boolean;
}

const ReceiptTemplate: React.FC<ReceiptTemplateProps> = ({ order, isPreview = false }) => {
  if (!order) return null;

  const subtotal = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;

  return (
    <div 
      id={isPreview ? undefined : "printable-receipt"} 
      className={`${isPreview ? 'w-full max-w-[300px] mx-auto shadow-inner bg-white border border-slate-200' : 'w-[80mm] mx-auto bg-white'} p-6 text-slate-800 text-sm rounded-lg`}
    >
      <div className="text-center border-b border-dashed border-slate-300 pb-4 mb-4">
        <h1 className="font-bold text-sm uppercase leading-tight mb-1">Ayam Goreng & Bakar<br/>"Putra Wringin" Pak Agus</h1>
        <p className="text-[9px] text-slate-500 leading-tight">Jl. Wringinharjo, Tambangan, Wringinharjo, Kec. Gandrungmangu, Kabupaten Cilacap, Jawa Tengah 53254</p>
      </div>

      <div className="flex justify-between text-[10px] mb-2 font-bold text-slate-600">
        <span>Tipe: {order.orderType === 'dine-in' ? 'DINE-IN' : 'TAKEAWAY'}</span>
        {order.orderType === 'dine-in' && order.tableNumber && (
          <span>MEJA: {order.tableNumber}</span>
        )}
      </div>

      <div className="flex justify-between text-[10px] mb-4 text-slate-400">
        <span>ID: {order.id}</span>
        <span>{new Date(order.timestamp).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
      </div>

      <div className="border-b border-dashed border-slate-300 pb-2 mb-2">
        {order.items.map((item) => (
          <div key={item.id} className="mb-2">
            <div className="flex justify-between gap-4">
              <span className="font-medium text-slate-700">{item.name}</span>
              <span className="font-bold">{(item.price * item.quantity).toLocaleString('id-ID')}</span>
            </div>
            <div className="text-[10px] text-slate-500">
              {item.quantity} x {item.price.toLocaleString('id-ID')}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1 text-[11px] mb-4">
        <div className="flex justify-between text-slate-500">
          <span>Subtotal</span>
          <span>{subtotal.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span>Pajak (10%)</span>
          <span>{tax.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between font-bold text-base pt-2 border-t border-slate-200 text-slate-900">
          <span>TOTAL</span>
          <span className="text-orange-600">Rp {order.total.toLocaleString('id-ID')}</span>
        </div>
      </div>

      <div className="space-y-1 text-[11px] border-t border-dashed border-slate-300 pt-3">
        <div className="flex justify-between text-slate-600">
          <span>Bayar</span>
          <span>{order.paymentAmount.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between font-bold text-green-600">
          <span>Kembalian</span>
          <span>{order.changeAmount.toLocaleString('id-ID')}</span>
        </div>
      </div>

      <div className="mt-6 text-center border-t border-dashed border-slate-300 pt-4 opacity-60">
        <p className="text-[9px] italic mb-1 uppercase tracking-widest leading-tight">Terima kasih atas kunjungan Anda di Putra Wringin Pak Agus</p>
      </div>
    </div>
  );
};

export default ReceiptTemplate;
