
import React, { useMemo } from 'react';
import { Order, Category } from '../types';

interface AnalyticsViewProps {
  orders: Order[];
}

const AnalyticsView: React.FC<AnalyticsViewProps> = ({ orders }) => {
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Category distribution
    const categorySales: Record<string, number> = {};
    Object.values(Category).forEach(cat => categorySales[cat] = 0);
    
    // Order type distribution
    let dineInCount = 0;
    let takeawayCount = 0;

    orders.forEach(order => {
      if (order.orderType === 'dine-in') dineInCount++;
      else takeawayCount++;

      order.items.forEach(item => {
        categorySales[item.category] = (categorySales[item.category] || 0) + item.quantity;
      });
    });

    const topCategory = Object.entries(categorySales).reduce((a, b) => b[1] > a[1] ? b : a, ['', 0]);

    return {
      totalRevenue,
      totalOrders,
      avgOrderValue,
      categorySales,
      dineInCount,
      takeawayCount,
      topCategoryName: topCategory[0],
    };
  }, [orders]);

  return (
    <div className="flex-1 p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Laporan Penjualan</h1>
        <p className="text-sm text-slate-500">Ringkasan performa bisnis Ayam Goreng Putra Wringin.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Total Pendapatan</p>
          <h3 className="text-2xl font-bold text-orange-600">Rp {stats.totalRevenue.toLocaleString('id-ID')}</h3>
          <p className="text-[10px] text-slate-400 mt-2">Termasuk pajak 10%</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Total Pesanan</p>
          <h3 className="text-2xl font-bold text-slate-800">{stats.totalOrders}</h3>
          <p className="text-[10px] text-slate-400 mt-2">Pesanan berhasil hari ini</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Rata-rata Pesanan</p>
          <h3 className="text-2xl font-bold text-slate-800">Rp {Math.round(stats.avgOrderValue).toLocaleString('id-ID')}</h3>
          <p className="text-[10px] text-slate-400 mt-2">Pendapatan per pelanggan</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Kategori Terlaris</p>
          <h3 className="text-2xl font-bold text-slate-800 truncate">{stats.topCategoryName || '-'}</h3>
          <p className="text-[10px] text-slate-400 mt-2">Berdasarkan jumlah item terjual</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Sales Chart */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
            </svg>
            Penjualan per Kategori
          </h4>
          <div className="space-y-6">
            {/* Fix: Explicitly cast Object.entries and Object.values to known types to avoid 'unknown' inference in some TS versions */}
            {(Object.entries(stats.categorySales) as [string, number][]).map(([name, count]) => {
              const max = Math.max(...(Object.values(stats.categorySales) as number[]), 1);
              const percentage = (count / max) * 100;
              return (
                <div key={name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 font-medium">{name}</span>
                    <span className="text-slate-400 font-bold">{count} item</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-orange-500 rounded-full transition-all duration-1000"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Type Distribution */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Metode Layanan
          </h4>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="flex gap-12 items-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full border-8 border-blue-100 flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-blue-600">{stats.dineInCount}</span>
                </div>
                <p className="text-sm font-bold text-slate-800">Dine-in</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Makan di Tempat</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full border-8 border-purple-100 flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-purple-600">{stats.takeawayCount}</span>
                </div>
                <p className="text-sm font-bold text-slate-800">Takeaway</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Bawa Pulang</p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
             <p className="text-xs text-slate-500">
               {stats.totalOrders > 0 
                ? `${Math.round((stats.dineInCount / stats.totalOrders) * 100)}% pelanggan memilih makan di tempat hari ini.`
                : "Belum ada data untuk distribusi pesanan."}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
