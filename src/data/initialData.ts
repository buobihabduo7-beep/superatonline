import { Category, Product, Order } from '../types';

export const DEFAULT_DELIVERY_FEE = 400; // 400 د.ج

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'beverages',
    name: 'المشروبات والمياه',
    icon: 'Milk',
    description: 'عصائر، مياه معدنية، مشروبات غازية وشاي وقهوة'
  },
  {
    id: 'grains',
    name: 'الحبوب والقطعيات',
    icon: 'Wheat',
    description: 'كسكس، سميد، أرز، فرينة، ومعكرونة بمختلف الأنواع'
  },
  {
    id: 'canned',
    name: 'المعلبات والزيوت',
    icon: 'Container',
    description: 'زيت الطعام، طماطم مصبرة، تونة، ومربى'
  },
  {
    id: 'water',
    name: 'المياه المعدنية',
    icon: 'Droplets',
    description: 'مياه معدنية طبيعية وغازية بمختلف الأحجام'
  },
  {
    id: 'hygiene',
    name: 'مواد النظافة',
    icon: 'Sparkles',
    description: 'مساحيق الغسيل، سائل الأواني، صابون، ومواد التطهير'
  },
  {
    id: 'dairy',
    name: 'ألبان وأجبان',
    icon: 'Cheese',
    description: 'حليب، أجبان، زبدة، وياغورت طازج'
  },
  {
    id: 'snacks',
    name: 'حلويات ومقبلات',
    icon: 'Cookie',
    description: 'بسكويت، شوكولاتة، ومكسرات'
  }
];

export const INITIAL_PRODUCTS: Product[] = [];

export const SAMPLE_ORDERS: Order[] = [];

export const ALGERIAN_WILAYAS = [
  'الجزائر العاصمة',
  'وهران',
  'قسنطينة',
  'عنابة',
  'سطيف',
  'باتنة',
  'البليدة',
  'تيزي وزو',
  'بجاية',
  'مستغانم',
  'الشلف',
  'تلمسان',
  'بسكرة',
  'سكيكدة',
  'سيدي بلعباس',
  'ورقلة',
  'بشار',
  'الجلفة',
  'المسيلة',
  'جيجل',
  'برج بوعريريج',
  'بومرداس',
  'الوادي',
  'خنشلة',
  'غارداية',
  'تيبازة',
  'ميلة',
  'عين الدفلى'
];
