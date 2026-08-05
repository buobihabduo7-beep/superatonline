import React from 'react';
import { Plus, Minus, Check, ShoppingCart, Info } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantityInCart,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail
}) => {
  return (
    <div className="group bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col justify-between overflow-hidden relative">
      
      {/* Availability Badge & Detail Button */}
      <div className="absolute top-3 right-3 left-3 z-10 flex items-center justify-between pointer-events-none">
        <span
          className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-sm backdrop-blur-md pointer-events-auto ${
            product.isAvailable
              ? 'bg-purple-600/90 text-white'
              : 'bg-rose-500/90 text-white'
          }`}
        >
          {product.isAvailable ? 'متوفر' : 'غير متوفر'}
        </span>

        <button
          onClick={() => onOpenDetail(product)}
          className="w-8 h-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-md text-slate-700 hover:text-purple-700 flex items-center justify-center shadow-md transition-all pointer-events-auto active:scale-90"
          title="تفاصيل المنتج"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      {/* Image Container */}
      <div
        onClick={() => onOpenDetail(product)}
        className="relative aspect-4/3 bg-slate-100 overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            // Fallback image if broken
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 mb-1">
            <span className="bg-slate-100 px-2.5 py-0.5 rounded-lg text-slate-600">
              {product.unit}
            </span>
          </div>

          <h3
            onClick={() => onOpenDetail(product)}
            className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {product.name}
          </h3>
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-slate-400 block font-medium">السعر</span>
            <div className="text-lg font-black text-purple-700 tracking-tight flex items-baseline gap-1">
              <span>{product.price}</span>
              <span className="text-xs font-bold text-slate-500">د.ج</span>
            </div>
          </div>

          {/* Cart Controls */}
          {!product.isAvailable ? (
            <button
              disabled
              className="bg-slate-100 text-slate-400 px-3 py-2 rounded-2xl text-xs font-bold cursor-not-allowed"
            >
              غير متوفر
            </button>
          ) : quantityInCart > 0 ? (
            <div className="flex items-center gap-1.5 bg-purple-50 p-1 rounded-2xl border border-purple-200">
              <button
                onClick={() => onUpdateQuantity(product.id, quantityInCart - 1)}
                className="w-7 h-7 rounded-xl bg-white text-purple-800 shadow-xs hover:bg-purple-100 flex items-center justify-center font-bold transition-all active:scale-90"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-xs font-black text-purple-900">
                {quantityInCart}
              </span>
              <button
                onClick={() => onUpdateQuantity(product.id, quantityInCart + 1)}
                className="w-7 h-7 rounded-xl bg-purple-600 text-white shadow-xs hover:bg-purple-700 flex items-center justify-center font-bold transition-all active:scale-90"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onAddToCart(product)}
              className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-purple-600/20 transition-all cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>أضف للسلة</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
