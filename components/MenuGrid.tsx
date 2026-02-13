
import React from 'react';
import { MenuItem, Category } from '../types';

interface MenuGridProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  activeCategory: Category | 'All';
  setActiveCategory: (category: Category | 'All') => void;
}

const MenuGrid: React.FC<MenuGridProps> = ({ items, onAddToCart, activeCategory, setActiveCategory }) => {
  const categories = ['All', ...Object.values(Category)];

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <div className="sticky top-0 bg-slate-50/80 backdrop-blur-md z-10 py-4 px-4 md:px-6 border-b border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h1 className="text-xl md:text-2xl font-bold text-slate-800">Menu Restoran</h1>
          <div className="relative w-full sm:w-64">
             <input 
              type="text" 
              placeholder="Cari menu..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm focus:ring-2 focus:ring-orange-500 outline-none shadow-sm"
            />
            <svg className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-1.5 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-100'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-orange-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 md:p-6 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {filteredItems.map((item) => (
          <div 
            key={item.id}
            onClick={() => onAddToCart(item)}
            className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all cursor-pointer active:scale-95 md:hover:-translate-y-1"
          >
            <div className="h-32 md:h-40 overflow-hidden relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-1.5 py-0.5 rounded text-[8px] md:text-[10px] font-bold text-orange-600 shadow-sm uppercase tracking-wider">
                {item.category}
              </div>
            </div>
            <div className="p-3 md:p-4">
              <h3 className="font-bold text-slate-800 text-xs md:text-sm mb-1 line-clamp-1">{item.name}</h3>
              <p className="text-[10px] md:text-xs text-slate-500 mb-2 md:mb-4 line-clamp-2 min-h-[20px] md:min-h-[32px]">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-orange-600 font-bold text-xs md:text-sm">
                  {item.price.toLocaleString('id-ID')}
                </span>
                <div className="p-1.5 md:p-2 bg-orange-50 text-orange-500 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <svg className="w-4 h-4 md:w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuGrid;
