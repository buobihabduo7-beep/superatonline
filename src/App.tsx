import React, { useState, useEffect } from 'react';
import { Category, Product, CartItem, Order, ViewMode, OrderStatus } from './types';
import { StorageService } from './services/storageService';
import { DEFAULT_DELIVERY_FEE } from './data/initialData';

// Components
import { WelcomeScreen } from './components/WelcomeScreen';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Truck, Sparkles, Filter, Store, PackageX, Clock } from 'lucide-react';

export default function App() {
  // Navigation & View state
  const [viewMode, setViewMode] = useState<ViewMode>('welcome');

  // Persistent Store Data State
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Cart & Modals
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  // Store View Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');

  // Initial Data Load
  useEffect(() => {
    setCategories(StorageService.getCategories());
    setProducts(StorageService.getProducts());
    setOrders(StorageService.getOrders());
  }, []);

  // Sync Data to LocalStorage
  const handleAddCategory = (cat: Category) => {
    const updated = [cat, ...categories];
    setCategories(updated);
    StorageService.saveCategories(updated);
  };

  const handleUpdateCategory = (cat: Category) => {
    const updated = categories.map(c => c.id === cat.id ? cat : c);
    setCategories(updated);
    StorageService.saveCategories(updated);
  };

  const handleDeleteCategory = (catId: string) => {
    const updated = categories.filter(c => c.id !== catId);
    setCategories(updated);
    StorageService.saveCategories(updated);
  };

  const handleAddProduct = (prod: Product) => {
    const updated = [prod, ...products];
    setProducts(updated);
    StorageService.saveProducts(updated);
  };

  const handleUpdateProduct = (prod: Product) => {
    const updated = products.map(p => p.id === prod.id ? prod : p);
    setProducts(updated);
    StorageService.saveProducts(updated);

    // Update product inside cart if exists
    setCart(prev => prev.map(item => item.product.id === prod.id ? { ...item, product: prod } : item));
  };

  const handleDeleteProduct = (prodId: string) => {
    const updated = products.filter(p => p.id !== prodId);
    setProducts(updated);
    StorageService.saveProducts(updated);
    setCart(prev => prev.filter(item => item.product.id !== prodId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updated = StorageService.updateOrderStatus(orderId, status);
    setOrders(updated);
  };

  const handleResetDefaults = () => {
    StorageService.resetDefaults();
    setCategories(StorageService.getCategories());
    setProducts(StorageService.getProducts());
    setOrders(StorageService.getOrders());
    setCart([]);
  };

  // Cart Management
  const handleAddToCart = (product: Product) => {
    if (!product.isAvailable) return;

    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      setCart(prev => prev.filter(item => item.product.id !== productId));
    } else {
      setCart(prev =>
        prev.map(item =>
          item.product.id === productId ? { ...item, quantity: newQty } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Order Flow
  const handleOrderConfirmed = (newOrder: Order) => {
    const updatedOrders = StorageService.addOrder(newOrder);
    setOrders(updatedOrders);
    setConfirmedOrder(newOrder);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setCart([]);
  };

  // Cart Calculations
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Filtered Products for Store
  const displayedProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = activeCategoryId === 'all' || product.categoryId === activeCategoryId;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans dir-rtl">
      
      {/* VIEW 1: WELCOME SCREEN (الشاشة الترحيبية مع كلمة ترحيبية وزر ابدأ التسوق) */}
      {viewMode === 'welcome' && (
        <WelcomeScreen
          onStartShopping={() => setViewMode('store')}
          onOpenAdmin={() => setViewMode('admin')}
        />
      )}

      {/* VIEW 2: STORE FRONT (متجر سوبيرات أونلاين) */}
      {viewMode === 'store' && (
        <div className="min-h-screen flex flex-col">
          
          <Navbar
            viewMode={viewMode}
            onViewChange={setViewMode}
            cartCount={cartItemCount}
            cartTotal={cartSubtotal}
            onOpenCart={() => setIsCartOpen(true)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Delivery & Promo Announcement Bar */}
          <section className="bg-gradient-to-r from-purple-900 via-violet-900 to-indigo-950 text-white py-2.5 px-4 shadow-inner border-b border-purple-800/40">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs gap-2 text-center md:text-right">
              <div className="flex items-center gap-2 font-bold">
                <Truck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>رسوم التوصيل ثابته لجميع الولايات: <strong className="text-amber-300 font-extrabold">{DEFAULT_DELIVERY_FEE} د.ج</strong> فقط!</span>
              </div>
              <div className="text-purple-200 flex items-center gap-2 font-semibold flex-wrap justify-center">
                <span className="inline-flex items-center gap-1 bg-purple-950/80 px-2.5 py-1 rounded-lg border border-purple-500/30 text-amber-300 font-bold">
                  <Clock className="w-3.5 h-3.5 text-purple-300" />
                  <span>ساعات العمل:</span>
                </span>
                <span>☀️ 08:00 صباحاً - 13:00 ظهراً</span>
                <span>•</span>
                <span>🌙 17:00 مساءً - 12:00 ليلاً</span>
              </div>
            </div>
          </section>

          {/* Main Store View */}
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
            
            {/* Category Filter Pills / Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 font-serif flex items-center gap-2">
                  <Filter className="w-4 h-4 text-purple-600" />
                  <span>فئات المواد الغذائية والنظافة</span>
                </h2>
                <span className="text-xs text-slate-400 font-medium">
                  {displayedProducts.length} {displayedProducts.length === 1 ? 'منتج' : 'منتجات'}
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <button
                  onClick={() => setActiveCategoryId('all')}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeCategoryId === 'all'
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  جميع المواد ({products.length})
                </button>

                {categories.map((cat) => {
                  const count = products.filter(p => p.categoryId === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategoryId(cat.id)}
                      className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                        activeCategoryId === cat.id
                          ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat.image ? (
                        <img src={cat.image} alt={cat.name} className="w-5 h-5 rounded-full object-cover shrink-0 border border-slate-200/60" />
                      ) : (
                        <span className="text-xs">📦</span>
                      )}
                      <span>{cat.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        activeCategoryId === cat.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Products Grid */}
            {displayedProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto">
                  <PackageX className="w-8 h-8" />
                </div>
                {products.length === 0 ? (
                  <>
                    <h3 className="text-lg font-bold text-slate-800">المتجر فارغ حالياً</h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                      تم حذف جميع المنتجات الافتراضية بنجاح. يمكنك الآن الانتقال إلى لوحة التحكم وإضافة منتجاتك الخاصة، تحديد الأسعار، الفئات، الصور والوحدات.
                    </p>
                    <button
                      onClick={() => setViewMode('admin')}
                      className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
                    >
                      إضافة منتجات من لوحة التحكم
                    </button>
                  </>
                ) : (
                  <>
                    <h3 className="text-base font-bold text-slate-800">لم يتم العثور على أية منتجات مطابقة</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      تأكد من كتابة اسم المنتج بشكل صحيح أو اختر فئة أخرى من القائمة.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategoryId('all');
                      }}
                      className="bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                    >
                      عرض جميع المنتجات
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {displayedProducts.map((product) => {
                  const cartItem = cart.find(i => i.product.id === product.id);
                  const quantityInCart = cartItem ? cartItem.quantity : 0;

                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      quantityInCart={quantityInCart}
                      onAddToCart={handleAddToCart}
                      onUpdateQuantity={handleUpdateCartQuantity}
                      onOpenDetail={(p) => setDetailProduct(p)}
                    />
                  );
                })}
              </div>
            )}

          </main>

          {/* Footer */}
          <footer className="bg-slate-900 text-white border-t border-slate-800 py-8 px-4 mt-12">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
              <div>
                <h3 className="text-lg font-black font-serif text-purple-400">سوبيرات أونلاين</h3>
                <p className="text-xs text-slate-400">متجر إلكتروني سوبرماركت متكامل للمواد الغذائية في الجزائر</p>
              </div>

              <div className="text-xs text-slate-400">
                <span>رسوم التوصيل الثابتة: <strong>400 د.ج</strong> • جميع الحقوق محفوظة © {new Date().getFullYear()}</span>
              </div>
            </div>
          </footer>

        </div>
      )}

      {/* VIEW 3: ADMIN DASHBOARD (لوحة التحكم الخاصة بالتاجر) */}
      {viewMode === 'admin' && (
        <AdminDashboard
          categories={categories}
          products={products}
          orders={orders}
          onAddCategory={handleAddCategory}
          onUpdateCategory={handleUpdateCategory}
          onDeleteCategory={handleDeleteCategory}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onResetDefaults={handleResetDefaults}
          onBackToStore={() => setViewMode('store')}
        />
      )}

      {/* MODALS */}
      
      {/* 1. Product Detail Modal */}
      <ProductDetailModal
        product={detailProduct}
        quantityInCart={detailProduct ? (cart.find(i => i.product.id === detailProduct.id)?.quantity || 0) : 0}
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateCartQuantity}
      />

      {/* 2. Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* 3. Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        onOrderConfirmed={handleOrderConfirmed}
      />

      {/* 4. Order Success Modal */}
      <OrderSuccessModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onViewInAdmin={() => setViewMode('admin')}
      />

    </div>
  );
}
