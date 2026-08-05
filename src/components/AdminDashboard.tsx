import React, { useState } from 'react';
import { 
  Plus, Edit, Trash2, CheckCircle, XCircle, Search, 
  Package, Tags, ShoppingBag, Phone, MapPin, 
  DollarSign, RefreshCw, Eye, ExternalLink, MessageCircle, Layers, Settings, ChevronRight,
  Lock, Unlock, ShieldCheck, Printer, Filter, FileText, AlertCircle, Upload, Image as ImageIcon, Camera
} from 'lucide-react';
import { Category, Product, Order, OrderStatus } from '../types';
import { MapPicker } from './MapPicker';

interface AdminDashboardProps {
  categories: Category[];
  products: Product[];
  orders: Order[];
  onAddCategory: (category: Category) => void;
  onUpdateCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onResetDefaults: () => void;
  onBackToStore: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  categories,
  products,
  orders,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onResetDefaults,
  onBackToStore
}) => {
  // Admin Passcode Lock State
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false); // default locked for merchant protection
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'categories' | 'stats'>('orders');

  // Orders Tab Filters & Search
  const [orderStatusFilter, setOrderStatusFilter] = useState<'all' | 'pending' | 'delivering' | 'completed' | 'cancelled'>('all');
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [printingOrder, setPrintingOrder] = useState<Order | null>(null);

  // Search & Filter state for Products
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Product Modal States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Category Modal States
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Selected Order Modal State
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // Product Form Fields
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState('');
  const [prodPrice, setProdPrice] = useState<number>(100);
  const [prodImage, setProdImage] = useState('');
  const [prodUnit, setProdUnit] = useState('1 كغ');
  const [prodAvailable, setProdAvailable] = useState(true);
  const [prodDesc, setProdDesc] = useState('');

  // Category Form Fields
  const [catName, setCatName] = useState('');
  const [catIcon, setCatIcon] = useState('Package');
  const [catImage, setCatImage] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Handle Image File Upload (from phone or device)
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setImageFn: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setImageFn(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Unlock Handler
  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pinInput.trim();
    if (cleanPin === '065710' || cleanPin === 'admin') {
      setIsUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('رمز الدخول غير صحيح! رمز دخول التاجر هو: 065710');
    }
  };

  // Open Add Product
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProdName('');
    setProdCategory(categories[0]?.id || 'beverages');
    setProdPrice(150);
    setProdImage('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600');
    setProdUnit('1 كغ');
    setProdAvailable(true);
    setProdDesc('');
    setIsProductModalOpen(true);
  };

  // Open Edit Product
  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProdName(p.name);
    setProdCategory(p.categoryId);
    setProdPrice(p.price);
    setProdImage(p.image);
    setProdUnit(p.unit);
    setProdAvailable(p.isAvailable);
    setProdDesc(p.description || '');
    setIsProductModalOpen(true);
  };

  // Save Product
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;

    const productData: Product = {
      id: editingProduct ? editingProduct.id : `p-${Date.now()}`,
      categoryId: prodCategory,
      name: prodName.trim(),
      price: Number(prodPrice),
      image: prodImage.trim() || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
      unit: prodUnit.trim() || '1 كغ',
      isAvailable: prodAvailable,
      description: prodDesc.trim()
    };

    if (editingProduct) {
      onUpdateProduct(productData);
    } else {
      onAddProduct(productData);
    }

    setIsProductModalOpen(false);
  };

  // Open Add Category
  const handleOpenAddCategory = () => {
    setEditingCategory(null);
    setCatName('');
    setCatIcon('Package');
    setCatImage('');
    setCatDesc('');
    setIsCategoryModalOpen(true);
  };

  // Open Edit Category
  const handleOpenEditCategory = (c: Category) => {
    setEditingCategory(c);
    setCatName(c.name);
    setCatIcon(c.icon);
    setCatImage(c.image || '');
    setCatDesc(c.description);
    setIsCategoryModalOpen(true);
  };

  // Save Category
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;

    const categoryData: Category = {
      id: editingCategory ? editingCategory.id : `cat-${Date.now()}`,
      name: catName.trim(),
      icon: catIcon.trim() || 'Package',
      description: catDesc.trim(),
      image: catImage.trim() || undefined
    };

    if (editingCategory) {
      onUpdateCategory(categoryData);
    } else {
      onAddCategory(categoryData);
    }

    setIsCategoryModalOpen(false);
  };

  // Filtered Products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategoryFilter === 'all' || p.categoryId === selectedCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Filtered Orders
  const filteredOrders = orders.filter(o => {
    const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    const q = orderSearchQuery.toLowerCase().trim();
    const matchesQuery = !q || 
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerPhone.includes(q) ||
      o.location.wilaya.toLowerCase().includes(q) ||
      o.location.commune.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  // Calculate Totals
  const totalRevenue = orders
    .filter(o => o.status === 'completed' || o.status === 'delivering')
    .reduce((sum, o) => sum + o.total, 0);

  // If locked, render the passcode modal screen
  if (!isUnlocked) {
    return (
      <div className="min-h-[85vh] bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800 border border-slate-700 w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-6 text-white my-8">
          <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[11px] font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>منطقة محميّة بكلمة مرور</span>
            </div>
            <h2 className="text-xl font-black text-white font-serif">لوحة تحكم البائع والتاجر</h2>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              هذه اللوحة مخصصة فقط لمالك المتجر والتاجر. الزبائن يقومون فقط بتصفح المنتجات وتأكيد طلبات التوصيل.
            </p>
          </div>

          <form onSubmit={handleUnlockAdmin} className="space-y-4">
            <div className="text-right">
              <label className="block text-xs font-bold text-slate-300 mb-2">
                أدخل رمز الدخول (رمز التاجر: <span className="text-purple-400 font-mono">065710</span>)
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="أدخل 065710..."
                className="w-full bg-slate-900 text-white text-center text-base tracking-widest px-4 py-3 rounded-2xl border border-slate-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                autoFocus
              />
            </div>

            {pinError && (
              <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl font-bold text-right">
                ⚠️ {pinError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Unlock className="w-4 h-4" />
              <span>دخول لوحة التاجر</span>
            </button>
          </form>

          <div className="pt-4 border-t border-slate-700/60">
            <button
              onClick={onBackToStore}
              className="text-xs font-bold text-slate-400 hover:text-white transition-colors flex items-center justify-center gap-1 mx-auto"
            >
              <ChevronRight className="w-4 h-4" />
              <span>العودة لصفحة المتجر الرئيسية (واجهة الزبون)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      
      {/* Admin Top Banner */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-2">
                <Settings className="w-3.5 h-3.5" />
                <span>لوحة تحكم البائع والتاجر (مفتوحة)</span>
              </div>
              <h1 className="text-2xl font-black font-serif">سوبيرات أونلاين - إدارة المتجر</h1>
              <p className="text-xs text-slate-400 mt-0.5">
                إضافة وتعديل المنتجات، الفئات، تغيير الأسعار، متابعة توفر السلع وتأكيد طلبات التوصيل
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsUnlocked(false)}
                className="bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold px-3.5 py-2.5 rounded-2xl flex items-center gap-1.5 transition-all border border-slate-700"
                title="قفل لوحة التحكم"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>قفل اللوحة 🔒</span>
              </button>

              <button
                onClick={onBackToStore}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-2 transition-all shadow-md"
              >
                <ChevronRight className="w-4 h-4" />
                <span>العودة لواجهة المتجر</span>
              </button>

              <button
                onClick={() => {
                  if (confirm('هل أنت تأكد من إرجاع البيانات الافتراضية للمتجر؟')) {
                    onResetDefaults();
                  }
                }}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold px-3 py-2.5 rounded-2xl flex items-center gap-1.5 transition-all"
                title="إعادة ضبط البيانات الافتراضية"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">إعادة ضبط</span>
              </button>
            </div>
          </div>

          {/* Admin Navigation Tabs */}
          <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'products'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>إدارة المنتجات ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('categories')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'categories'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Tags className="w-4 h-4" />
              <span>إدارة الفئات ({categories.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap relative ${
                activeTab === 'orders'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>الطلبات الواردة ({orders.length})</span>
              {orders.filter(o => o.status === 'pending').length > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('stats')}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'stats'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>الإحصائيات المباشرة</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            
            {/* Action Header */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="بحث في المنتجات..."
                    className="w-full bg-slate-50 text-xs pr-10 pl-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  className="bg-slate-50 text-xs font-bold text-slate-700 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none"
                >
                  <option value="all">كل الفئات</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleOpenAddProduct}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-black px-5 py-2.5 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة منتج غذائي جديد</span>
              </button>
            </div>

            {/* Products Table / Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((p) => {
                const category = categories.find(c => c.id === p.categoryId);
                return (
                  <div key={p.id} className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex gap-4 relative hover:border-emerald-300 transition-all">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-20 h-20 rounded-2xl object-cover bg-slate-100 shrink-0"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] bg-slate-100 font-bold px-2 py-0.5 rounded-md text-slate-600">
                            {category?.name || 'عام'}
                          </span>
                          <span
                            onClick={() => onUpdateProduct({ ...p, isAvailable: !p.isAvailable })}
                            className={`cursor-pointer text-[10px] font-black px-2 py-0.5 rounded-full transition-all ${
                              p.isAvailable
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200'
                                : 'bg-rose-100 text-rose-800 border border-rose-300 hover:bg-rose-200'
                            }`}
                            title="انقر لتغيير حالة التوفر"
                          >
                            {p.isAvailable ? '✓ متوفر' : '✕ غير متوفر'}
                          </span>
                        </div>

                        <h4 className="text-sm font-black text-slate-900 truncate">{p.name}</h4>
                        <span className="text-xs text-slate-500">{p.unit}</span>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between mt-2">
                        <div className="text-sm font-black text-emerald-700">
                          {p.price} <span className="text-[10px] font-bold text-slate-500">د.ج</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEditProduct(p)}
                            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
                            title="تعديل المنتج"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`هل أنت تأكد من حذف المنتج "${p.name}"؟`)) {
                                onDeleteProduct(p.id);
                              }
                            }}
                            className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-all"
                            title="حذف"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* TAB 2: CATEGORIES MANAGEMENT */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-3xl border border-slate-200">
              <div>
                <h3 className="text-base font-black text-slate-900">فئات المواد الغذائية والنظافة</h3>
                <p className="text-xs text-slate-500">تحكم بأسماء الفئات وتوزيع الأقسام في التطبيق</p>
              </div>

              <button
                onClick={handleOpenAddCategory}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة فئة جديدة</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((c) => {
                const count = products.filter(p => p.categoryId === c.id).length;
                return (
                  <div key={c.id} className="bg-white p-5 rounded-3xl border border-slate-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {c.image ? (
                        <img src={c.image} alt={c.name} className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0" />
                      ) : (
                        <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 font-bold flex items-center justify-center shrink-0 border border-purple-100 text-lg">
                          📦
                        </div>
                      )}
                      <div>
                        <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-lg border border-purple-100">
                          {count} {count === 1 ? 'منتج' : 'منتجات'}
                        </span>
                        <h4 className="text-base font-black text-slate-900 mt-1">{c.name}</h4>
                        <p className="text-xs text-slate-500">{c.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditCategory(c)}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`هل ترغب في حذف الفئة "${c.name}"؟`)) {
                            onDeleteCategory(c.id);
                          }
                        }}
                        className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            
            {/* Header & Status Summary */}
            <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black mb-1 border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>سجل الطلبات الخاص بالتاجر</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900">إدارة ومتابعة طلبات التوصيل المؤكدة</h3>
                  <p className="text-xs text-slate-500">
                    مراجعة بيانات الزبائن، الاتصال الهاتفي والواتساب، تأكيد قائمة المواد المطلوبة وطباعة الفواتير
                  </p>
                </div>

                {/* Quick Status Stats Badges */}
                <div className="flex items-center gap-2 flex-wrap text-xs">
                  <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1.5 rounded-xl border border-slate-200">
                    إجمالي الطلبات: {orders.length}
                  </span>
                  <span className="bg-amber-50 text-amber-800 font-black px-3 py-1.5 rounded-xl border border-amber-200">
                    طلبات جديدة: {orders.filter(o => o.status === 'pending').length}
                  </span>
                  <span className="bg-blue-50 text-blue-800 font-bold px-3 py-1.5 rounded-xl border border-blue-200">
                    قيد التوصيل: {orders.filter(o => o.status === 'delivering').length}
                  </span>
                </div>
              </div>

              {/* Filters & Search Bar */}
              <div className="pt-3 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-3">
                {/* Search */}
                <div className="relative w-full md:w-72">
                  <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={orderSearchQuery}
                    onChange={(e) => setOrderSearchQuery(e.target.value)}
                    placeholder="ابحث باسم الزبون، رقم الهاتف أو رقم الطلب..."
                    className="w-full bg-slate-50 text-xs pr-10 pl-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                  {orderSearchQuery && (
                    <button
                      onClick={() => setOrderSearchQuery('')}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Status Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1">
                  <button
                    onClick={() => setOrderStatusFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      orderStatusFilter === 'all'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    الكل ({orders.length})
                  </button>

                  <button
                    onClick={() => setOrderStatusFilter('pending')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      orderStatusFilter === 'pending'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                    }`}
                  >
                    جديدة ({orders.filter(o => o.status === 'pending').length})
                  </button>

                  <button
                    onClick={() => setOrderStatusFilter('delivering')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      orderStatusFilter === 'delivering'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
                    }`}
                  >
                    قيد التوصيل ({orders.filter(o => o.status === 'delivering').length})
                  </button>

                  <button
                    onClick={() => setOrderStatusFilter('completed')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      orderStatusFilter === 'completed'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    تم التسليم ({orders.filter(o => o.status === 'completed').length})
                  </button>

                  <button
                    onClick={() => setOrderStatusFilter('cancelled')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      orderStatusFilter === 'cancelled'
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
                    }`}
                  >
                    ملغاة ({orders.filter(o => o.status === 'cancelled').length})
                  </button>
                </div>
              </div>
            </div>

            {/* Orders Cards List */}
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-3xl border border-slate-200 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">لا توجد طلبات مطابقة</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    {orderSearchQuery
                      ? 'لم يتم العثور على أية نتائج بحث مطابقة. جرب تغيير عبارة البحث.'
                      : 'لم يتم تسجيل أية طلبات جديدة في هذه الحالة بعد.'}
                  </p>
                </div>
              ) : (
                filteredOrders.map((o) => (
                  <div key={o.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4 hover:border-emerald-300 transition-all">
                    
                    {/* Top Bar inside Order Card */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-slate-900 text-sm">{o.id}</span>
                          <span className="text-[11px] text-slate-400">
                            • {new Date(o.createdAt).toLocaleString('ar-DZ')}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-slate-800 mt-1">
                          الزبون: {o.customerName}
                        </h4>
                      </div>

                      {/* Status Selector & Quick Action Buttons */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <select
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                          className={`text-xs font-bold px-3 py-1.5 rounded-xl border focus:outline-none cursor-pointer ${
                            o.status === 'completed'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-black'
                              : o.status === 'delivering'
                              ? 'bg-blue-50 text-blue-800 border-blue-300 font-black'
                              : o.status === 'cancelled'
                              ? 'bg-rose-50 text-rose-800 border-rose-300 font-black'
                              : 'bg-amber-50 text-amber-800 border-amber-300 font-black'
                          }`}
                        >
                          <option value="pending">جديد - قيد الانتظار ⏳</option>
                          <option value="delivering">قيد التوصيل 🚚</option>
                          <option value="completed">تم التسليم ✓</option>
                          <option value="cancelled">ملغى ✕</option>
                        </select>

                        <button
                          onClick={() => setPrintingOrder(o)}
                          className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 border border-emerald-200 transition-colors"
                          title="طباعة فاتورة الطلب"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>الفاتورة</span>
                        </button>

                        <button
                          onClick={() => setSelectedOrderDetails(o)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>الخريطة</span>
                        </button>
                      </div>
                    </div>

                    {/* Customer Info & Address */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      
                      {/* Customer Phone & Direct Call / WhatsApp */}
                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">معلومات التواصل المباشر</span>
                        <div className="font-bold text-slate-900 text-sm dir-ltr text-right">{o.customerPhone}</div>
                        
                        <div className="flex items-center gap-2 pt-1">
                          <a
                            href={`tel:${o.customerPhone}`}
                            className="bg-emerald-600 text-white px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 hover:bg-emerald-700 transition-colors shadow-xs"
                          >
                            <Phone className="w-3 h-3" />
                            <span>اتصال بـ الزبون</span>
                          </a>

                          <a
                            href={`https://wa.me/213${o.customerPhone.replace(/^0/, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-teal-600 text-white px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 hover:bg-teal-700 transition-colors shadow-xs"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>مراسلة واتساب</span>
                          </a>
                        </div>
                      </div>

                      {/* Delivery Address & Notes */}
                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">عنوان التوصيل المطلوب</span>
                        <div className="font-bold text-slate-900">{o.location.wilaya} - {o.location.commune}</div>
                        <div className="text-slate-600 leading-relaxed">{o.location.address}</div>
                        {o.notes && (
                          <div className="text-amber-800 bg-amber-50 border border-amber-200/60 p-2 rounded-xl text-[11px] mt-2">
                            📝 ملاحظة الزبون: {o.notes}
                          </div>
                        )}
                      </div>

                    </div>

                    {/* Itemized Order Products Breakdown */}
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <Package className="w-4 h-4 text-emerald-600" />
                          <span>المنتجات المطلوبة في هذا الطلب ({o.items.length})</span>
                        </span>
                        <span className="text-[11px] font-bold text-slate-500">حساب السعر الإفرادي والكمية</span>
                      </div>

                      <div className="divide-y divide-slate-200/60">
                        {o.items.map((item, i) => (
                          <div key={i} className="py-2 flex items-center justify-between text-xs gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="w-10 h-10 rounded-xl object-cover bg-white border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0">
                                <h5 className="font-extrabold text-slate-900 truncate">{item.product.name}</h5>
                                <span className="text-[11px] text-slate-500">
                                  {item.product.unit} • {item.product.price} د.ج للوحدة
                                </span>
                              </div>
                            </div>

                            <div className="text-left shrink-0">
                              <span className="bg-white border border-slate-200 px-2.5 py-1 rounded-lg font-mono font-bold text-slate-800 text-xs">
                                × {item.quantity}
                              </span>
                              <span className="font-black text-slate-900 text-xs block mt-0.5 dir-ltr">
                                {item.quantity * item.product.price} د.ج
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Bill Calculation Bar */}
                      <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-white p-3 rounded-xl border border-slate-200">
                        <div className="text-xs space-x-3 space-x-reverse text-slate-600">
                          <span>مجموع المنتجات: <strong className="text-slate-900">{o.subtotal} د.ج</strong></span>
                          <span>+ توصيل: <strong className="text-emerald-700">{o.deliveryFee} د.ج</strong></span>
                        </div>

                        <div className="text-sm font-black text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                          المجموع الإجمالي: {o.total} د.ج
                        </div>
                      </div>

                    </div>

                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: STATS */}
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 block">إجمالي المبيعات المؤكدة</span>
                <span className="text-2xl font-black text-slate-900">{totalRevenue} د.ج</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 block">عدد الطلبات المستلمة</span>
                <span className="text-2xl font-black text-slate-900">{orders.length} طلبات</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 block">عدد المنتجات المسجلة</span>
                <span className="text-2xl font-black text-slate-900">{products.length} منتج</span>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* PRODUCT ADD/EDIT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 my-auto">
            <h3 className="text-lg font-black text-slate-900">
              {editingProduct ? 'تعديل المنتج والتحكم بالنعرف والسعر' : 'إضافة منتج غذائي جديد'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم المنتج</label>
                <input
                  type="text"
                  required
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  placeholder="مثال: زيت طعام 5 لتر"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الفئة</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">السعر (د.ج)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الكمية/الوحدة</label>
                  <input
                    type="text"
                    value={prodUnit}
                    onChange={(e) => setProdUnit(e.target.value)}
                    placeholder="مثال: 1 كغ، 1.5 لتر"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">حالة التوفر</label>
                  <select
                    value={prodAvailable ? 'true' : 'false'}
                    onChange={(e) => setProdAvailable(e.target.value === 'true')}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                  >
                    <option value="true">متوفر في المخزن ✓</option>
                    <option value="false">غير متوفر (نافذ) ✕</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">صورة المنتج</label>
                
                {/* Image Upload from Phone or URL */}
                <div className="space-y-2">
                  {prodImage && (
                    <div className="relative w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 group">
                      <img src={prodImage} alt="معاينة المنتج" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setProdImage('')}
                        className="absolute top-1 left-1 bg-rose-600 text-white rounded-full p-1 text-[10px] shadow-sm hover:bg-rose-700"
                        title="حذف الصورة"
                      >
                        ✕
                      </button>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    <label
                      htmlFor="prod-file-input"
                      className="flex-1 bg-purple-50 hover:bg-purple-100 border-2 border-dashed border-purple-300 rounded-2xl p-3 flex items-center justify-center gap-2 cursor-pointer transition-all text-xs font-bold text-purple-700 active:scale-98"
                    >
                      <Camera className="w-4 h-4 text-purple-600" />
                      <Upload className="w-4 h-4 text-purple-600" />
                      <span>اختر صورة من الهاتف / الجهاز</span>
                      <input
                        id="prod-file-input"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileUpload(e, setProdImage)}
                      />
                    </label>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">أو أدخل رابط صورة مباشر (URL):</span>
                    <input
                      type="url"
                      value={prodImage}
                      onChange={(e) => setProdImage(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs text-slate-900 focus:outline-none dir-ltr"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">وصف المنتج (اختياري)</label>
                <textarea
                  rows={2}
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs text-slate-900 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200"
                >
                  إلغاء
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md"
                >
                  حفظ المنتج
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY ADD/EDIT MODAL */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-black text-slate-900">
              {editingCategory ? 'تعديل الفئة' : 'إضافة فئة جديدة'}
            </h3>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم الفئة</label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="مثال: الخضار والفواكه"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الوصف</label>
                <input
                  type="text"
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="شرح بسيط لمحتوى الفئة"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">صورة الفئة</label>
                <div className="space-y-2">
                  {catImage && (
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-slate-200">
                      <img src={catImage} alt="معاينة صورة الفئة" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setCatImage('')}
                        className="absolute top-1 left-1 bg-rose-600 text-white rounded-full p-1 text-[10px] shadow-sm hover:bg-rose-700"
                        title="حذف الصورة"
                      >
                        ✕
                      </button>
                    </div>
                  )}

                  <label
                    htmlFor="cat-file-input"
                    className="w-full bg-purple-50 hover:bg-purple-100 border-2 border-dashed border-purple-300 rounded-2xl p-3 flex items-center justify-center gap-2 cursor-pointer transition-all text-xs font-bold text-purple-700 active:scale-98"
                  >
                    <Camera className="w-4 h-4 text-purple-600" />
                    <Upload className="w-4 h-4 text-purple-600" />
                    <span>اختر صورة الفئة من الهاتف / الجهاز</span>
                    <input
                      id="cat-file-input"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageFileUpload(e, setCatImage)}
                    />
                  </label>

                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">أو أدخل رابط صورة (URL):</span>
                    <input
                      type="url"
                      value={catImage}
                      onChange={(e) => setCatImage(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs text-slate-900 focus:outline-none dir-ltr"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200"
                >
                  إلغاء
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md"
                >
                  حفظ الفئة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MAP DETAILS MODAL */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-black text-slate-900 text-base">موقع توصيل الطلب {selectedOrderDetails.id}</h3>
                <span className="text-xs text-slate-500">الزبون: {selectedOrderDetails.customerName} ({selectedOrderDetails.customerPhone})</span>
              </div>
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <MapPicker
              lat={selectedOrderDetails.location.lat}
              lng={selectedOrderDetails.location.lng}
              readOnly={true}
            />

            <div className="bg-slate-50 p-3 rounded-2xl text-xs space-y-1">
              <div className="font-bold text-slate-800">العنوان الكامل:</div>
              <div className="text-slate-600">{selectedOrderDetails.location.wilaya}، {selectedOrderDetails.location.commune} - {selectedOrderDetails.location.address}</div>
            </div>

            <a
              href={`https://maps.google.com/?q=${selectedOrderDetails.location.lat},${selectedOrderDetails.location.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-2xl text-xs flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>فتح الموقع على الخرائط الخارجية (Google Maps)</span>
            </a>
          </div>
        </div>
      )}

      {/* PRINT INVOICE MODAL */}
      {printingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h3 className="font-black text-slate-900 text-base">فاتورة توصيل - {printingOrder.id}</h3>
              </div>
              <button
                onClick={() => setPrintingOrder(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div id="printable-receipt" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 text-xs">
              <div className="text-center border-b border-slate-200 pb-3">
                <h2 className="text-base font-black text-slate-900">سوبيرات أونلاين - وصل طلب توصيل</h2>
                <p className="text-[11px] text-slate-500">التاريخ: {new Date(printingOrder.createdAt).toLocaleString('ar-DZ')}</p>
                <p className="text-[11px] font-mono font-bold text-emerald-700">رقم الفاتورة: {printingOrder.id}</p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-slate-800">بيانات الزبون:</p>
                <p>• الاسم: <span className="font-bold">{printingOrder.customerName}</span></p>
                <p>• الهاتف: <span className="font-bold dir-ltr inline-block">{printingOrder.customerPhone}</span></p>
                <p>• العنوان: <span className="font-bold">{printingOrder.location.wilaya} - {printingOrder.location.commune} ({printingOrder.location.address})</span></p>
                {printingOrder.notes && <p className="text-amber-800">• ملاحظة: {printingOrder.notes}</p>}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <p className="font-bold text-slate-800">المنتجات المطلوبة:</p>
                <div className="space-y-1.5">
                  {printingOrder.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white p-2 rounded-xl border border-slate-200">
                      <div>
                        <span className="font-bold text-slate-900">{it.product.name}</span>
                        <span className="text-[10px] text-slate-500 block">الكمية: {it.quantity} × {it.product.price} د.ج</span>
                      </div>
                      <span className="font-black text-slate-800">{it.quantity * it.product.price} د.ج</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-300 space-y-1 text-slate-800 font-bold">
                <div className="flex justify-between">
                  <span>مجموع المواد:</span>
                  <span>{printingOrder.subtotal} د.ج</span>
                </div>
                <div className="flex justify-between">
                  <span>رسوم التوصيل:</span>
                  <span>{printingOrder.deliveryFee} د.ج</span>
                </div>
                <div className="flex justify-between text-emerald-800 text-sm font-black pt-1 border-t border-slate-200">
                  <span>المبلغ الإجمالي المستحق:</span>
                  <span>{printingOrder.total} د.ج</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPrintingOrder(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200"
              >
                إغلاق
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center gap-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة الفاتورة</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
