import React from 'react';
import { X, ShoppingBag, CheckCircle, AlertTriangle } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  quantityInCart: number;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  quantityInCart,
  onClose,
  onAddToCart,
  onUpdateQuantity
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-slate-100 relative max-h-[90vh] flex flex-col">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-slate-700 shadow-md flex items-center justify-center transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative h-64 bg-slate-100 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-black text-purple-800 shadow-md">
            {product.unit}
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 space-y-4 overflow-y-auto">
          <div>
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold mb-2 ${
                product.isAvailable
                  ? 'bg-purple-50 text-purple-700 border border-purple-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              {product.isAvailable ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>متوفر في المخزون</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>غير متوفر حالياً</span>
                </>
              )}
            </span>

            <h2 className="text-xl font-black text-slate-900 leading-snug">
              {product.name}
            </h2>
          </div>

          {product.description && (
            <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {product.description}
            </p>
          )}

          <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500 font-bold block">السعر الإجمالي للوحدة</span>
              <div className="text-2xl font-black text-purple-700">
                {product.price} <span className="text-sm font-bold text-slate-600">د.ج</span>
              </div>
            </div>

            <div className="text-left">
              <span className="text-xs text-slate-400 block font-medium">رسوم التوصيل ثابتة</span>
              <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-md">
                400 د.ج
              </span>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition-all cursor-pointer"
          >
            إغلاق
          </button>

          {product.isAvailable && (
            quantityInCart > 0 ? (
              <div className="flex items-center gap-3 bg-purple-600 text-white px-4 py-2 rounded-2xl">
                <span className="text-xs font-bold">الكمية في السلة:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQuantity(product.id, quantityInCart - 1)}
                    className="w-7 h-7 bg-purple-700 rounded-xl flex items-center justify-center font-bold text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-black text-sm">{quantityInCart}</span>
                  <button
                    onClick={() => onUpdateQuantity(product.id, quantityInCart + 1)}
                    className="w-7 h-7 bg-purple-700 rounded-xl flex items-center justify-center font-bold text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-md shadow-purple-600/20 flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>إضافة إلى السلة ({product.price} د.ج)</span>
              </button>
            )
          )}
        </div>

      </div>
    </div>
  );
};
