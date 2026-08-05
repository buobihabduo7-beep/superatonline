import React, { useState } from 'react';
import { X, MapPin, Phone, User, CheckCircle2, ShoppingBag, Truck, AlertTriangle } from 'lucide-react';
import { CartItem, Order, OrderLocation } from '../types';
import { DEFAULT_DELIVERY_FEE, ALGERIAN_WILAYAS } from '../data/initialData';
import { MapPicker } from './MapPicker';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderConfirmed: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderConfirmed
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = DEFAULT_DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;

  // Form states
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [wilaya, setWilaya] = useState('الجزائر العاصمة');
  const [commune, setCommune] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [notes, setNotes] = useState('');
  
  // Geolocation states default (Algiers coordinates)
  const [lat, setLat] = useState(36.7538);
  const [lng, setLng] = useState(3.0588);

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations
    if (!customerName.trim() || customerName.trim().length < 3) {
      setErrorMsg('يرجى إدخال الاسم الكامل بوضوح (3 أحرف على الأقل)');
      return;
    }

    const cleanPhone = customerPhone.replace(/\s+/g, '');
    if (!cleanPhone || cleanPhone.length < 9) {
      setErrorMsg('يرجى إدخال رقم هاتف جزائري صحيح للتواصل معك');
      return;
    }

    if (!streetAddress.trim()) {
      setErrorMsg('يرجى كتابة عنوان الشارع أو الحي أو العمارة لتسهيل عملية التوصيل');
      return;
    }

    setIsSubmitting(true);

    const locationData: OrderLocation = {
      lat,
      lng,
      wilaya,
      commune: commune.trim() || wilaya,
      address: streetAddress.trim()
    };

    const newOrder: Order = {
      id: `SUP-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerPhone: cleanPhone,
      location: locationData,
      items: [...items],
      subtotal,
      deliveryFee,
      total: grandTotal,
      status: 'pending',
      notes: notes.trim()
    };

    setTimeout(() => {
      setIsSubmitting(false);
      onOrderConfirmed(newOrder);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-950 text-white p-5 flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-purple-300">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black font-serif">تأكيد طلب المواد الغذائية</h2>
              <p className="text-xs text-purple-200">أدخل معلوماتك وموقعك الجغرافي ليصلك الطلب</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmitOrder} className="p-5 overflow-y-auto space-y-6 flex-1">
          
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Section 1: Customer Info */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-4 h-4 text-purple-600" />
              <span>1. معلومات الزبون والتواصل</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  الاسم الكامل <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثال: عبد القادر بن عيسى"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 focus:bg-white rounded-2xl pr-10 pl-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  رقم الهاتف <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="مثال: 0555123456"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 focus:bg-white rounded-2xl pr-10 pl-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 dir-ltr text-right"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Location & Address */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-purple-600" />
              <span>2. الموقع الجغرافي وعنوان التوصيل</span>
            </h3>

            {/* Interactive Map Picker */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                تحديد الموقع الجغرافي على الخريطة <span className="text-rose-500">*</span>
              </label>
              <MapPicker
                lat={lat}
                lng={lng}
                onLocationSelect={(newLat, newLng) => {
                  setLat(newLat);
                  setLng(newLng);
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  الولاية <span className="text-rose-500">*</span>
                </label>
                <select
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 focus:bg-white rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 font-medium"
                >
                  {ALGERIAN_WILAYAS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  البلدية / المنطقة
                </label>
                <input
                  type="text"
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  placeholder="مثال: باب الزوار، الشراقة..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 focus:bg-white rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                العنوان الدقيق (الشارع، العمارة، رقم الشقة) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="مثال: حي 5 جويلية، عمارة 14، الشقة رقم 02"
                className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 focus:bg-white rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                ملاحظات للتوصيل (اختياري)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أية ملاحظة خاصة بالمندوب (مثلاً: الاتصال عند الوصول)"
                className="w-full bg-slate-50 border border-slate-200 focus:border-purple-500 focus:bg-white rounded-2xl px-4 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>

          {/* Section 3: Cost Summary */}
          <div className="bg-purple-50/70 p-4 rounded-2xl border border-purple-200/80 space-y-2">
            <div className="flex justify-between text-xs text-slate-700">
              <span>مجموع سلع المواد الغذائية ({items.length}):</span>
              <span className="font-bold">{subtotal} د.ج</span>
            </div>

            <div className="flex justify-between text-xs text-slate-700">
              <span className="flex items-center gap-1 font-bold text-purple-800">
                <Truck className="w-3.5 h-3.5 text-purple-600" />
                رسوم التوصيل المنزلي الثابتة:
              </span>
              <span className="font-bold text-purple-900">{deliveryFee} د.ج</span>
            </div>

            <div className="pt-2 border-t border-purple-200/60 flex justify-between items-baseline">
              <span className="text-sm font-black text-slate-900">المبلغ الإجمالي للدفع عند الاستلام:</span>
              <span className="text-2xl font-black text-purple-800 dir-ltr">{grandTotal} د.ج</span>
            </div>
          </div>

          {/* Submit Action */}
          <button
            id="btn-confirm-order"
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black py-4 px-6 rounded-2xl shadow-xl shadow-purple-600/30 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer text-base"
          >
            {isSubmitting ? (
              <span>جاري تسجيل وتأكيد الطلب...</span>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>تأكيد الطلب نهائياً ({grandTotal} د.ج)</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
