import React from 'react';
import { ShoppingBag, Truck, ShieldCheck, Sparkles, MapPin, ArrowLeft, ShoppingBasket, Star, Zap, Clock, PackageCheck } from 'lucide-react';

interface WelcomeScreenProps {
  onStartShopping: () => void;
  onOpenAdmin?: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStartShopping,
  onOpenAdmin
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-indigo-950 text-white flex flex-col justify-between relative overflow-hidden selection:bg-purple-500 selection:text-white">
      {/* Decorative cool purple background glow & ambient shapes */}
      <div className="absolute -top-40 -right-40 w-[30rem] h-[30rem] bg-violet-600/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-[28rem] h-[28rem] bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 right-1/3 w-[32rem] h-[32rem] bg-purple-700/20 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle background grid pattern */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" 
      />

      {/* Top Header Bar */}
      <header className="relative z-10 max-w-6xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-500 via-purple-500 to-indigo-400 p-0.5 shadow-xl shadow-purple-950/60 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <ShoppingBasket className="w-6 h-6 text-purple-300" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white font-serif flex items-center gap-1.5">
              <span>سوبيرات أونلاين</span>
              <span className="text-[10px] font-bold bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-full border border-violet-400/30">
                الجزائر 🇩🇿
              </span>
            </h1>
            <span className="text-xs text-purple-300/90 font-medium tracking-wide">
              السوبرماركت الرقمي المواد الغذائية
            </span>
          </div>
        </div>

        {onOpenAdmin && (
          <button
            onClick={onOpenAdmin}
            className="text-xs font-bold bg-violet-950/80 hover:bg-violet-900/90 text-purple-200 px-4 py-2.5 rounded-2xl border border-violet-500/30 shadow-md backdrop-blur-md transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span>لوحة التاجر والطلبات 🔒</span>
          </button>
        )}
      </header>

      {/* Main Hero Section */}
      <main className="relative z-10 max-w-4xl mx-auto w-full px-6 py-6 my-auto text-center flex flex-col items-center">
        
        {/* Welcome Sparkling Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-bold mb-6 shadow-lg shadow-purple-950/50 backdrop-blur-md animate-fade-in">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>أهلاً وسهلاً بكم في سوبيراتكم الرقمية الأولى</span>
        </div>

        {/* Main Title */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 font-serif tracking-normal">
          تسوق أجود المواد الغذائية <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-violet-300 via-purple-200 to-amber-200 bg-clip-text text-transparent drop-shadow-sm">
            وتوصلك بسرعة حتى باب داركم
          </span>
        </h2>

        {/* Decorative Card with Word of Welcome */}
        <div className="relative w-full max-w-2xl mb-10 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl blur-md opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          <div className="relative bg-slate-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-violet-500/25 shadow-2xl text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-violet-300 bg-violet-900/50 px-3 py-1 rounded-full border border-violet-500/30">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>تسوق أونلاين بكل راحة وأمان</span>
            </div>

            <p className="text-slate-200 text-base sm:text-lg font-normal leading-relaxed">
              يسعدنا استقبالكم في <strong className="font-extrabold text-violet-300">سوبيرات أونلاين</strong>! نوفر لكم تشكيلة واسعة من المواد الغذائية، المشروبات، المعلبات، الحبوب، ومواد النظافة عالية الجودة بأسعار مناسبة، مع خدمة التوصيل المباشر بـ <strong className="font-extrabold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-lg border border-amber-400/30">400 د.ج</strong> فقط.
            </p>

            <div className="pt-3 border-t border-violet-500/20 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-violet-200">
              <div className="inline-flex items-center gap-1.5 bg-violet-950/90 px-3.5 py-1.5 rounded-full border border-violet-400/30 text-amber-300 font-bold">
                <Clock className="w-4 h-4 text-purple-300 shrink-0" />
                <span>أوقات وحصص العمل اليومية:</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-slate-100 flex-wrap justify-center dir-rtl">
                <span className="bg-purple-900/40 px-3 py-1 rounded-xl border border-purple-400/20">🌅 الفترة الصباحية: 08:00 صباحاً – 13:00 ظهراً</span>
                <span className="bg-purple-900/40 px-3 py-1 rounded-xl border border-purple-400/20">🌙 الفترة المسائية: 17:00 مساءً – 12:00 ليلاً</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-4 text-xs font-semibold text-violet-200/90 flex-wrap">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span>توصيل سريع</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <PackageCheck className="w-3.5 h-3.5 text-purple-400" />
                <span>منتجات مضمونة</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                <span>خدمة ممتازة</span>
              </span>
            </div>
          </div>
        </div>

        {/* Highlights Features Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl mb-4">
          <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 transition-all text-center flex flex-col items-center justify-center group shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-white mb-0.5">مواد غذائية متنوعة</span>
            <span className="text-[11px] text-purple-200/70">تشكيلة واسعة</span>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 transition-all text-center flex flex-col items-center justify-center group shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Truck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-white mb-0.5">توصيل 400 د.ج</span>
            <span className="text-[11px] text-purple-200/70">رسوم ثابتة</span>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 transition-all text-center flex flex-col items-center justify-center group shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-white mb-0.5">تحديد الموقع GPS</span>
            <span className="text-[11px] text-purple-200/70">توصيل دقيق</span>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 transition-all text-center flex flex-col items-center justify-center group shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-white mb-0.5">دفع عند الاستلام</span>
            <span className="text-[11px] text-purple-200/70">ثقة وأمان بالدينار</span>
          </div>
        </div>

      </main>

      {/* Bottom Sticky Action Area */}
      <footer className="relative z-10 max-w-xl mx-auto w-full px-6 pb-10 pt-2 text-center">
        <button
          id="btn-start-shopping"
          onClick={onStartShopping}
          className="w-full group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black text-lg py-4 px-8 rounded-2xl shadow-xl shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer border border-violet-400/30"
        >
          <span>ابدأ التسوق الآن</span>
          <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1.5 transition-transform" />
        </button>
        <p className="text-xs text-purple-200/80 mt-3 font-light">
          سوبيرات أونلاين — الخدمة متوفرة في الجزائر • الدفع عند التوصيل
        </p>
      </footer>
    </div>
  );
};
