import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Truck, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';
import { DEFAULT_DELIVERY_FEE } from '../data/initialData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = items.length > 0 ? DEFAULT_DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 left-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold font-serif">سلة التسوق</h2>
                <span className="text-xs text-slate-400">
                  {items.length} {items.length === 1 ? 'منتج' : 'منتجات'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  onClick={onClearCart}
                  className="text-xs text-rose-400 hover:text-rose-300 px-2.5 py-1 rounded-lg hover:bg-white/5 transition-all"
                  title="تفريغ السلة"
                >
                  إفرغ السلة
                </button>
              )}
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <div className="w-20 h-20 rounded-full bg-purple-50 flex items-center justify-center mb-4 text-purple-300">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="text-base font-bold text-slate-700 mb-1">السلة فارغة حالياً</h3>
                <p className="text-xs text-slate-500 max-w-xs mb-6">
                  استعرض قائمة المواد الغذائية والمشروبات وأضف المنتجات التي تحتاجها إلى السلة.
                </p>
                <button
                  onClick={onClose}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-2.5 rounded-2xl shadow-md transition-all cursor-pointer"
                >
                  تصفح المنتجات
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 flex items-center gap-3 hover:border-purple-200 transition-all"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover bg-white border border-slate-100 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate mb-1">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                      <span>{item.product.unit}</span>
                      <span>•</span>
                      <span className="font-bold text-purple-700">{item.product.price} د.ج</span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 bg-white px-2 py-0.5 rounded-xl border border-slate-200">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="w-5 h-5 rounded-md text-slate-600 hover:bg-slate-100 flex items-center justify-center font-bold text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-extrabold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="w-5 h-5 rounded-md text-purple-700 hover:bg-purple-50 flex items-center justify-center font-bold text-xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-black text-slate-900">
                        {item.product.price * item.quantity} د.ج
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition-colors"
                    title="حذف من السلة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Checkout Breakdown Footer */}
          {items.length > 0 && (
            <div className="p-5 bg-slate-50 border-t border-slate-200 space-y-3">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>مجموع المنتجات</span>
                  <span className="font-bold">{subtotal} د.ج</span>
                </div>

                <div className="flex justify-between items-center text-slate-700 bg-purple-100/60 p-2 rounded-xl border border-purple-200/60">
                  <div className="flex items-center gap-1.5 text-purple-800 font-bold">
                    <Truck className="w-4 h-4 text-purple-600" />
                    <span>رسوم التوصيل المنزلي</span>
                  </div>
                  <span className="font-black text-purple-900">{DEFAULT_DELIVERY_FEE} د.ج</span>
                </div>

                <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-900">المجموع الكلي</span>
                  <div className="text-xl font-black text-purple-700">
                    {grandTotal} <span className="text-xs font-bold text-slate-600">د.ج</span>
                  </div>
                </div>
              </div>

              <button
                id="btn-proceed-checkout"
                onClick={onProceedToCheckout}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black py-3.5 px-4 rounded-2xl shadow-lg shadow-purple-600/30 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>تأكيد الطلب الآن</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <p className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1">
                <AlertCircle className="w-3 h-3 text-amber-500" />
                الدفع عند الاستلام نقداً في الجزائر
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
