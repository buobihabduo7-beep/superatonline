import React from 'react';
import { CheckCircle2, Phone, MapPin, ShoppingBag, ArrowRight, Share2, Sparkles, Truck } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessModalProps {
  order: Order | null;
  onClose: () => void;
  onViewInAdmin?: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  onClose,
  onViewInAdmin
}) => {
  if (!order) return null;

  // Format WhatsApp Message
  const itemsText = order.items
    .map(i => `• ${i.product.name} (الكمية: ${i.quantity}) - ${i.product.price * i.quantity} د.ج`)
    .join('\n');

  const whatsappMessage = encodeURIComponent(
    `مرحباً سوبيرات أونلاين، قمت بتأكيد طلب جديد رقم: ${order.id}\nالاسم: ${order.customerName}\nالهاتف: ${order.customerPhone}\nالولاية والعنوان: ${order.location.wilaya} - ${order.location.address}\nالمنتجات:\n${itemsText}\nرسوم التوصيل: ${order.deliveryFee} د.ج\nالمجموع الكلي: ${order.total} د.ج`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-slate-100 my-auto">
        
        {/* Celebration Banner */}
        <div className="bg-gradient-to-br from-purple-900 via-violet-900 to-indigo-950 text-white p-6 text-center relative overflow-hidden">
          <div className="w-16 h-16 rounded-full bg-white/20 text-purple-200 backdrop-blur-md flex items-center justify-center mx-auto mb-3 shadow-inner">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-black font-serif mb-1">تم تأكيد طلبك بنجاح!</h2>
          <p className="text-xs text-purple-100 font-medium">
            شكراً لك على التسوق من سوبيرات أونلاين
          </p>
          <div className="inline-block mt-3 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-mono text-purple-200">
            رقم الطلب: <strong className="text-white font-bold">{order.id}</strong>
          </div>
        </div>

        {/* Order Details Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          
          {/* Customer & Location */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2.5 text-xs text-slate-700">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
              <span className="font-bold text-slate-500">اسم الزبون:</span>
              <span className="font-extrabold text-slate-900">{order.customerName}</span>
            </div>

            <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
              <span className="font-bold text-slate-500">رقم الهاتف:</span>
              <span className="font-bold text-purple-700 dir-ltr">{order.customerPhone}</span>
            </div>

            <div className="flex items-start justify-between">
              <span className="font-bold text-slate-500">عنوان التوصيل:</span>
              <span className="font-medium text-slate-900 text-left max-w-[200px]">
                {order.location.wilaya}، {order.location.address}
              </span>
            </div>
          </div>

          {/* Items Summary */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">المنتجات المطلوبة</h4>
            <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/60 divide-y divide-slate-100">
              {order.items.map((item) => (
                <div key={item.product.id} className="py-2 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-[11px]">
                      {item.quantity}
                    </span>
                    <span className="font-bold text-slate-800">{item.product.name}</span>
                  </div>
                  <span className="font-bold text-slate-900">{item.product.price * item.quantity} د.ج</span>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery & Total */}
          <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200/80 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>مجموع المنتجات:</span>
              <span className="font-bold">{order.subtotal} د.ج</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span className="flex items-center gap-1 font-bold text-purple-800">
                <Truck className="w-3.5 h-3.5 text-purple-600" />
                رسوم التوصيل المنزلي:
              </span>
              <span className="font-bold text-purple-900">{order.deliveryFee} د.ج</span>
            </div>
            <div className="pt-2 border-t border-purple-200 flex justify-between items-baseline font-black">
              <span className="text-slate-900">المجموع النهائي:</span>
              <span className="text-xl text-purple-800">{order.total} د.ج</span>
            </div>
          </div>

          {/* Direct WhatsApp Share button */}
          <a
            href={`https://wa.me/?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-purple-700 hover:bg-purple-800 text-white py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <Share2 className="w-4 h-4" />
            <span>إرسال تفاصيل الطلب عبر واتساب للمتجر</span>
          </a>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          {onViewInAdmin && (
            <button
              onClick={() => {
                onClose();
                onViewInAdmin();
              }}
              className="text-xs font-bold text-purple-700 hover:underline cursor-pointer"
            >
              عرض الطلب في لوحة التحكم
            </button>
          )}

          <button
            onClick={onClose}
            className="mr-auto bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-2xl text-xs flex items-center gap-2 shadow-md transition-all"
          >
            <span>متابعة التسوق</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
