export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packaging'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'cod' | 'card';

export type PaymentStatus = 'unpaid' | 'pending_verification' | 'paid' | 'refunded';

export interface Product {
  id: string;
  title: string;
  titleBn: string;
  category: string;
  categoryBn: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  sku: string;
  images: string[];
  description: string;
  descriptionBn: string;
  highlights: string[];
  specs: Record<string, string>;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  badge?: string;
  createdDate: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  sku?: string;
}

export interface StatusUpdate {
  status: OrderStatus;
  timestamp: string;
  note?: string;
  updatedBy?: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  altPhone?: string;
  email?: string;
  deliveryAddress: string;
  district: string;
  thana?: string;
  area?: string;
  postalCode?: string;
  note?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  promoCode?: string;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentNumber?: string;
  trxId?: string;
  status: OrderStatus;
  statusTimeline: StatusUpdate[];
  createdAt: string;
  updatedAt: string;
  courierName?: string;
  courierTrackingId?: string;
  adminNotes?: string;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  maxDiscount: number;
  minOrder: number;
  active: boolean;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  whatsapp?: string;
  telegram?: string;
  twitter?: string;
  linkedin?: string;
  facebookHandle?: string;
  facebookBadge?: string;
  facebookEnabled?: boolean;
  instagramHandle?: string;
  instagramBadge?: string;
  instagramEnabled?: boolean;
  youtubeHandle?: string;
  youtubeBadge?: string;
  youtubeEnabled?: boolean;
  tiktokHandle?: string;
  tiktokBadge?: string;
  tiktokEnabled?: boolean;
  whatsappHandle?: string;
  whatsappBadge?: string;
  whatsappEnabled?: boolean;
  telegramHandle?: string;
  telegramBadge?: string;
  telegramEnabled?: boolean;
}

export interface StoreSettings {
  storeName: string;
  storeTagline: string;
  logoText: string;
  logoUrl?: string;
  contactPhone: string;
  whatsappNumber: string;
  contactEmail: string;
  adminAlertEmail: string;
  adminAlertWhatsApp: string;
  storeAddress: string;
  socialLinks?: SocialLinks;
  currencySymbol: string;
  deliveryChargeInsideDhaka: number;
  deliveryChargeOutsideDhaka: number;
  freeDeliveryThreshold: number;
  bkashMerchantNumber: string;
  bkashAccountType: 'merchant' | 'personal';
  nagadMerchantNumber: string;
  nagadAccountType: 'merchant' | 'personal';
  rocketNumber: string;
  paymentInstructions: string;
  bannerAnnouncement: string;
  bannerActive: boolean;
  heroHeadline: string;
  heroSubheadline: string;
  heroBannerUrl?: string;
  promoCodes: PromoCode[];
}

export interface CustomerReview {
  id: string;
  productId: string;
  productTitle: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface SupportMessage {
  id: string;
  sender: 'customer' | 'support';
  text: string;
  timestamp: string;
}

export interface NotificationLog {
  id: string;
  type: 'whatsapp' | 'email' | 'sms';
  recipient: string;
  subjectOrTitle: string;
  body: string;
  orderId?: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'pending';
  directLink?: string;
}
