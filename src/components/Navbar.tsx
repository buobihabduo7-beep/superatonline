import React from 'react';
import { ShoppingBag, Search, Settings, Home, Store, ShoppingBasket } from 'lucide-react';
import { ViewMode } from '../types';

interface NavbarProps {
  viewMode: ViewMode;
  onViewChange: (mode: ViewMode) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  onViewChange,
  cartCount,
  cartTotal,
  onOpenCart,
  searchQuery,
  onSearchChange
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onViewChange('welcome')}
              className="flex items-center gap-2.5 text-right group cursor-pointer focus:outline-none"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 p-0.5 shadow-md shadow-purple-600/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <ShoppingBasket className="w-5 h-5 sm:w-6 sm:h-6 text-purple-300" />
                </div>
              </div>
              <div className="hidden min-[380px]:block">
                <h1 className="text-lg sm:text-xl font-black text-slate-900 font-serif leading-tight">
                  سوبيرات أونلاين
                </h1>
                <p className="text-[11px] text-purple-600 font-bold">
                  متجر المواد الغذائية
                </p>
              </div>
            </button>
          </div>

          {/* Search Bar (When in Store Mode) */}
          {viewMode === 'store' && (
            <div className="flex-1 max-w-md mx-2 sm:mx-6">
              <div className="relative">
                <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="ابحث عن منتج، مشروب، زيت، كسكس..."
                  className="w-full bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-900 text-xs sm:text-sm pr-10 pl-4 py-2 sm:py-2.5 rounded-2xl border border-transparent focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Navigation & Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* View Switching */}
            <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200">
              <button
                onClick={() => onViewChange('store')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'store'
                    ? 'bg-white text-purple-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">المتجر</span>
              </button>

              <button
                onClick={() => onViewChange('welcome')}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'welcome'
                    ? 'bg-white text-purple-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="الشاشة الترحيبية"
              >
                <Home className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">الترحيب</span>
              </button>

              <button
                onClick={() => onViewChange('admin')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'admin'
                    ? 'bg-slate-900 text-white shadow-xs font-black'
                    : 'bg-purple-50 text-purple-800 hover:bg-purple-100 font-bold border border-purple-200'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>خانة الطلبات والتاجر 🔒</span>
              </button>
            </div>

            {/* Shopping Cart Button */}
            <button
              id="btn-cart-toggle"
              onClick={onOpenCart}
              className="relative bg-purple-600 hover:bg-purple-700 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-purple-600/20 active:scale-95 transition-all cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>

              <div className="hidden md:flex flex-col text-right leading-none">
                <span className="text-[10px] text-purple-100 font-normal">السلة</span>
                <span className="text-xs font-extrabold dir-ltr">{cartTotal} د.ج</span>
              </div>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
