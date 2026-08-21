import { Product, StoreSettings, Order, CustomerReview } from '../types';

export const BANGLADESH_DISTRICTS = [
  'Dhaka', 'Chattogram', 'Gazipur', 'Narayanganj', 'Sylhet', 'Rajshahi', 'Khulna', 
  'Barishal', 'Rangpur', 'Mymensingh', 'Bagerhat', 'Bandarban', 'Barguna', 'Bhola', 
  'Bogura', 'Brahmanbaria', 'Chandpur', 'Chapai Nawabganj', 'Chuadanga', 'Cox\'s Bazar', 
  'Cumilla', 'Dinajpur', 'Faridpur', 'Feni', 'Gaibandha', 'Gopalganj', 'Habiganj', 
  'Jamalpur', 'Jashore', 'Jhalokathi', 'Jhenaidah', 'Joypurhat', 'Khagrachhari', 
  'Kishoreganj', 'Kurigram', 'Kushtia', 'Lakshmipur', 'Lalmonirhat', 'Madaripur', 
  'Magura', 'Manikganj', 'Meherpur', 'Moulvibazar', 'Munshiganj', 'Naogaon', 'Narail', 
  'Narsingdi', 'Natore', 'Netrokona', 'Nilphamari', 'Noakhali', 'Pabna', 'Panchagarh', 
  'Patuakhali', 'Pirojpur', 'Rajbari', 'Rangamati', 'Satkhira', 'Shariatpur', 'Sherpur', 
  'Sirajganj', 'Sunamganj', 'Tangail', 'Thakurgaon'
];

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'GrihoShaj Household',
  storeTagline: 'স্মার্ট গৃহস্থালি ও কিচেন পণ্যের প্রিমিয়াম শপ',
  logoText: 'গৃহসাজ',
  logoUrl: '',
  contactPhone: '+880 1739-169846',
  whatsappNumber: '+8801739169846',
  contactEmail: 'mh.masum2543@gmail.com',
  adminAlertEmail: 'mh.masum2543@gmail.com',
  adminAlertWhatsApp: '+8801739169846',
  storeAddress: 'House 42, Road 11, Banani, Dhaka-1213, Bangladesh',
  socialLinks: {
    facebook: 'https://facebook.com/grihoshaj.bd',
    facebookHandle: '@grihoshaj.bd',
    facebookBadge: '45K+ Followers',
    facebookEnabled: true,
    instagram: 'https://instagram.com/grihoshaj.bd',
    instagramHandle: '@grihoshaj.bd',
    instagramBadge: '18K+ Followers',
    instagramEnabled: true,
    youtube: 'https://youtube.com/@grihoshaj',
    youtubeHandle: '@grihoshaj',
    youtubeBadge: '25K+ Subscribers',
    youtubeEnabled: true,
    tiktok: 'https://tiktok.com/@grihoshaj',
    tiktokHandle: '@grihoshaj',
    tiktokBadge: '60K+ Views',
    tiktokEnabled: true,
    whatsapp: 'https://wa.me/8801739169846',
    whatsappHandle: '01739-169846',
    whatsappBadge: '24/7 Live Support',
    whatsappEnabled: true,
    telegram: 'https://t.me/grihoshaj',
    telegramHandle: '@grihoshaj',
    telegramBadge: 'VIP Community',
    telegramEnabled: true,
    twitter: 'https://twitter.com/grihoshaj'
  },
  currencySymbol: '৳',
  deliveryChargeInsideDhaka: 60,
  deliveryChargeOutsideDhaka: 120,
  freeDeliveryThreshold: 2500,
  bkashMerchantNumber: '01739169846',
  bkashAccountType: 'merchant',
  nagadMerchantNumber: '01739169846',
  nagadAccountType: 'merchant',
  rocketNumber: '01739169846',
  paymentInstructions: 'bKash/Nagad অ্যাপ থেকে "Make Payment" অপশনে গিয়ে আমাদের মার্চেন্ট নম্বরে পে করুন। পেমেন্টের পর প্রাপ্ত Transaction ID (TrxID) নিচে প্রদান করুন।',
  bannerAnnouncement: '🎉 সারাদেশে ক্যাশ অন ডেলিভারি এবং দ্রুততম হোম ডেলিভারি সুবিধা! ২৫০০ টাকার অর্ডারে ফ্রি ডেলিভারি!',
  bannerActive: true,
  heroHeadline: 'দৈনন্দিন জীবনকে সহজ ও পরিপাটি করুন',
  heroSubheadline: 'প্রিমিয়াম কিচেনওয়্যার, স্মার্ট স্টোরেজ ও আধুনিক হাউসবোল্ড গ্যাজেট এখন আপনার হাতের মুঠোয়। ক্যাশ অন ডেলিভারি ও দ্রুততম হোম ডেলিভারি।',
  promoCodes: []
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Multi-Functional Vegetable & Meat Chopper Pro',
    titleBn: 'মাল্টি-ফাংশনাল ভেজিটেবল ও মিট চপার প্রো',
    category: 'Kitchenware',
    categoryBn: 'কিচেন ও রান্নাবান্না',
    price: 1250,
    originalPrice: 1650,
    rating: 4.9,
    reviewsCount: 142,
    stock: 45,
    sku: 'GS-KIT-001',
    images: [
      'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ultra-durable stainless steel blade chopper with 12 interchangeable cutter heads, drain basket, and container. Cuts prep time by 70%. Easy to wash and BPA-free.',
    descriptionBn: '১২ ধরণের প্রিমিয়াম স্টেইনলেস স্টিল ব্লেড সহ মাল্টি-কাটার ও চপার। সবজি, পেঁয়াজ, গাজর, মাংস ও ফল কাটার জন্য সেরা সমাধান। পানি ড্রেইনিং বাস্কেট সহ সম্পূর্ণ ফুড-গ্রেড প্লাস্টিক।',
    highlights: [
      '১২টি পরিবর্তনযোগ্য স্টিল ব্লেড',
      'সহজে পানি ঝরানোর ফিল্টার বাস্কেট',
      '১০০% ফুড গ্রেড বিপিএ ফ্রি ম্যাটেরিয়াল',
      'হাতের সুরক্ষার জন্য সেফটি হ্যান্ড গার্ড'
    ],
    specs: {
      'Material': 'BPA-Free ABS Plastic + 304 Stainless Steel',
      'Blades Included': '12 Types (Dicer, Grater, Slicer)',
      'Capacity': '1.5 Liters',
      'Dishwasher Safe': 'Yes'
    },
    isFeatured: true,
    isBestSeller: true,
    badge: 'সেরা বিক্রীত',
    createdDate: '2026-01-10'
  },
  {
    id: 'prod-2',
    title: 'Airtight Stackable Food Storage Container 6-Piece Set',
    titleBn: 'এয়ারটাইট স্ট্যাকেবল ফুড স্টোরেজ জার ৬ পিস সেট',
    category: 'Storage & Organization',
    categoryBn: 'স্টোরেজ ও অর্গানাইজার',
    price: 1850,
    originalPrice: 2400,
    rating: 4.8,
    reviewsCount: 98,
    stock: 32,
    sku: 'GS-STO-002',
    images: [
      'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Keep your spices, pulses, rice, and dry food completely fresh and moisture-proof. 100% leakproof silicone seal with easy locking mechanism.',
    descriptionBn: 'মসলা, ডাল, চাল ও শুকনো খাবার ময়েশ্চার ও পোকামাকড় থেকে সুরক্ষিত রাখতে এই এয়ারটাইট জার সেটটি অত্যন্ত কার্যকর। সিলিকন সিলিং লক ও স্বচ্ছ ক্রিস্টাল ডিজাইন।',
    highlights: [
      '১০০% বাতাস ও পানি নিরোধক সিলিং',
      'স্পেস-সেভিং স্ট্যাকেবল ডিজাইন',
      'ফ্রিজার ও মাইক্রোওয়েভ নিরাপদ',
      '৬টি বিভিন্ন সাইজের কম্বো সেট'
    ],
    specs: {
      'Sizes': '0.5L (2), 0.8L (2), 1.2L (1), 1.9L (1)',
      'Material': 'Ultra-Clear PET + Silicone Seal',
      'Locking': '4-Side Secure Snap Lock'
    },
    isFeatured: true,
    isBestSeller: true,
    badge: 'জনপ্রিয় অফার',
    createdDate: '2026-01-15'
  },
  {
    id: 'prod-3',
    title: 'Smart Self-Wringing Flat Floor Mop with Dual Bucket',
    titleBn: 'স্মার্ট সেলফ-রিঙ্গিং স্পিন মপ ও ডুয়েল ওয়াশ বাকেট',
    category: 'Cleaning & Laundry',
    categoryBn: 'ক্লিনিং ও লন্ড্রি',
    price: 1650,
    originalPrice: 2200,
    rating: 4.9,
    reviewsCount: 175,
    stock: 28,
    sku: 'GS-CLN-003',
    images: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Hands-free 360-degree rotating floor cleaner mop with dry & wet separation bucket. 3 ultra-absorbent microfiber pads included.',
    descriptionBn: 'হাত ভেজানো ছাড়াই সহজে ঘর মোছার আধুনিক মপ। ডুয়েল চেম্বার বাকেটের সাহায্যে নোংরা পানি আলাদা হয় এবং মপ শুকিয়ে যায় পলকের মধ্যে। ৩টি মাইক্রোফাইবার প্যাড ফ্রি।',
    highlights: [
      'হাত দিয়ে মোছার কষ্ট ছাড়াই সহজে নিংড়ানো',
      '৩৬০ ডিগ্রি রোটেটিং হেড - খাটের নিচে অনায়াসে পৌঁছায়',
      '৩টি ওয়াশেবল মাইক্রোফাইবার প্যাড অন্তর্ভুক্ত',
      'স্টেইনলেস স্টিল এক্সটেন্ডেবল হ্যান্ডেল'
    ],
    specs: {
      'Bucket Capacity': '8 Liters',
      'Pole Length': '135 cm Adjustable',
      'Pad Type': 'High-density Microfiber'
    },
    isFeatured: true,
    isBestSeller: false,
    badge: 'হট গ্যাজেট',
    createdDate: '2026-02-01'
  },
  {
    id: 'prod-4',
    title: 'Luxury 304 Stainless Steel 2-Tier Dish Drying Rack',
    titleBn: 'লাক্সারি স্টেইনলেস স্টিল ২-টিয়ার ডিশ ড্রাইং র‍্যাক',
    category: 'Kitchenware',
    categoryBn: 'কিচেন ও রান্নাবান্না',
    price: 2150,
    originalPrice: 2800,
    rating: 4.7,
    reviewsCount: 84,
    stock: 19,
    sku: 'GS-KIT-004',
    images: [
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Rust-resistant 304 stainless steel kitchen counter dish drainer with cutlery holder, cutting board rack, and automatic drainage spout.',
    descriptionBn: 'রান্নাঘরের থালা-বাসন গুছিয়ে শুকানোর প্রিমিয়াম মরিচারোধী স্টিল র‍্যাক। স্বয়ংক্রিয় পানি নিষ্কাশন ট্রে ও চামচ-ছুরি রাখার আলাদা হোল্ডার সহ।',
    highlights: [
      '১০০% মরিচারোধী ৩০৪ গ্রেড স্টিল বডি',
      'অটো-ড্রেনেজ ওয়াটার ট্রাফ ও স্পাউট',
      'চামচ, বাটি ও কাটিং বোর্ডের জন্য ডেডিকেটেড হোল্ডার',
      'অ্যান্টি-স্লিপ রাবার বটম লেগ'
    ],
    specs: {
      'Dimensions': '44cm x 32cm x 33cm',
      'Weight Capacity': '25 kg',
      'Finish': 'Matte Black Anti-Corrosion Coating'
    },
    isFeatured: false,
    isBestSeller: true,
    badge: 'প্রিমিয়াম কোয়ালিটি',
    createdDate: '2026-02-05'
  },
  {
    id: 'prod-5',
    title: 'Automatic Touchless Motion Sensor Trash Can (14L)',
    titleBn: 'অটোমেটিক মোশন সেন্সর স্মার্ট ট্র্যাশ ক্যান (১৪ লিটার)',
    category: 'Home Decor & Utility',
    categoryBn: 'হোম ডেকোর ও ইউটিলিটি',
    price: 1950,
    originalPrice: 2600,
    rating: 4.9,
    reviewsCount: 110,
    stock: 22,
    sku: 'GS-HOM-005',
    images: [
      'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Smart infrared motion sensor garbage bin opens in 0.3s. Odor-sealed lid design, water-resistant IPX5 rated for bathrooms and kitchens.',
    descriptionBn: 'হাত বা পা কাছে আনলেই ০.৩ সেকেন্ডে স্বয়ংক্রিয়ভাবে খুলে যাওয়া স্মার্ট ডাস্টবিন। দুর্গন্ধ বাইরে ছড়ায় না এবং ওয়াটারপ্রুফ হওয়ায় কিচেন ও বাথরুমে পারফেক্ট।',
    highlights: [
      '০.৩ সেকেন্ড আল্ট্রা-ফাস্ট মোশন সেন্সর',
      'দুর্গন্ধ নিরোধক সিলিং ঢাকনা',
      'IPX5 ওয়াটারপ্রুফ রেটিং',
      'স্মার্ট টাচ ও কিক বাটন কন্ট্রোল'
    ],
    specs: {
      'Capacity': '14 Liters',
      'Battery': 'Rechargeable USB-C / 4x AA battery',
      'Sensor Range': '25-30 cm'
    },
    isFeatured: true,
    isBestSeller: false,
    badge: 'স্মার্ট লাইফস্টাইল',
    createdDate: '2026-02-08'
  },
  {
    id: 'prod-6',
    title: 'Heavy-Duty Under-Bed Storage Organizer with Wheels',
    titleBn: 'আন্ডার-বেড হেভি ডিউটি স্টোরেজ বক্স (হুইল সহ)',
    category: 'Storage & Organization',
    categoryBn: 'স্টোরেজ ও অর্গানাইজার',
    price: 1450,
    originalPrice: 1950,
    rating: 4.6,
    reviewsCount: 63,
    stock: 35,
    sku: 'GS-STO-006',
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Solid metal wire frame under-bed rolling cart with 360-degree swivel wheels and dustproof cover. Perfect for blankets, clothes, and shoes.',
    descriptionBn: 'খাট বা সোফার নিচের ফাঁকা জায়গা ব্যবহার করার জন্য হুইল সহ প্রিমিয়াম মেটাল স্টোরেজ বক্স। ডাস্টপ্রুফ জিপার কভার সহ পোশাক, কম্বল ও জুতা রাখার সেরা উপায়।',
    highlights: [
      '৪টি স্মুথ ৩৬০-ডিগ্রি হুইল (লকিং সিস্টেম সহ)',
      'ডাস্টপ্রুফ ও ওয়াটার রেজিস্ট্যান্ট জিপার কভার',
      'মজবুত মেটাল ফ্রেম ও হেভি লোড ক্ষমতা',
      'ব্যবহার না করলে ভাঁজ করে রাখা যায়'
    ],
    specs: {
      'Dimensions': '80cm x 44cm x 16cm',
      'Load Capacity': '30 kg',
      'Material': 'Coated Carbon Steel + Oxford Fabric'
    },
    isFeatured: false,
    isBestSeller: false,
    badge: 'স্পেস সেভার',
    createdDate: '2026-02-11'
  },
  {
    id: 'prod-7',
    title: 'Super Absorbent Memory Foam Anti-Slip Bathroom Mat',
    titleBn: 'মেমোরি ফোম সুপার অ্যাবজরবেন্ট নন-স্লিপ বাথ ম্যাট',
    category: 'Bath & Home Living',
    categoryBn: 'বাথ ও হোম লিভিং',
    price: 650,
    originalPrice: 950,
    rating: 4.8,
    reviewsCount: 210,
    stock: 60,
    sku: 'GS-BAT-007',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ultra-soft microfiber memory foam bath mat absorbs water in 2 seconds. Non-slip SBR backing ensures maximum safety for family.',
    descriptionBn: 'মাত্র ২ সেকেন্ডে পানি শুষে নেওয়া নরম মেমোরি ফোম পাপোশ। পেছনে অ্যান্টি-স্লিপ গ্রিপ থাকায় বাথরুমে পা পিছলে পড়ে যাওয়ার ঝুঁকি থাকে না।',
    highlights: [
      'অত্যন্ত দ্রুত পানি শোষণ ক্ষমতা',
      'নরম ক্লাউডি মেমোরি ফোম কুশন',
      'পিছলে পড়া রোধে রাবার বটম গ্রিপ',
      'সহজে ওয়াশিং মেশিনে ধোয়া যায়'
    ],
    specs: {
      'Dimensions': '40cm x 60cm',
      'Thickness': '1.5 cm',
      'Color Options': 'Grey, Navy, Beige'
    },
    isFeatured: true,
    isBestSeller: true,
    badge: 'বেস্ট ডিল',
    createdDate: '2026-02-12'
  },
  {
    id: 'prod-8',
    title: 'Rechargeable Wireless Electric Handheld Whisk & Mixer',
    titleBn: 'রিচার্জেবল ওয়্যারলেস ইলেকট্রিক হ্যান্ড বিটার ও মিক্সার',
    category: 'Kitchenware',
    categoryBn: 'কিচেন ও রান্নাবান্না',
    price: 980,
    originalPrice: 1400,
    rating: 4.7,
    reviewsCount: 88,
    stock: 40,
    sku: 'GS-KIT-008',
    images: [
      'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80'
    ],
    description: '3-speed wireless electric hand mixer for coffee frothing, egg beating, milkshakes, and batter mixing. USB-C fast charging with 2 stainless steel attachments.',
    descriptionBn: 'কফি ফোম, ডিম ফেটানো বা কেকের ব্যাটার তৈরির জন্য তারবিহীন রিচার্জেবল হ্যান্ড বিটার। ৩টি স্পিড কন্ট্রোল ও টাইপ-সি ফাস্ট চার্জিং সুবিধা।',
    highlights: [
      'তারের ঝামেলা ছাড়া ওয়্যারলেস ব্যবহার',
      '৩টি ভিন্ন স্পিড গিয়ার কন্ট্রোল',
      '২টি ফুড-গ্রেড স্টেইনলেস স্টিল হুইস্ক হেড',
      'একবার চার্জে একটানা ৩০+ বার ব্যবহার'
    ],
    specs: {
      'Battery': '1200mAh Li-ion (Type-C USB)',
      'Speeds': 'Low, Medium, High',
      'Weight': '210g'
    },
    isFeatured: false,
    isBestSeller: false,
    badge: 'কিচেন গ্যাজেট',
    createdDate: '2026-02-14'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'GS-90821',
    customerName: 'তানভীর আহমেদ (Tanvir Ahmed)',
    phone: '01711223344',
    altPhone: '01911223344',
    email: 'tanvir.bd@gmail.com',
    deliveryAddress: 'House 14, Road 5, Block D, Bashundhara R/A',
    district: 'Dhaka',
    area: 'Bashundhara',
    note: 'সকাল ১১টার মধ্যে ডেলিভারি দিলে সুবিধা হয়।',
    items: [
      {
        productId: 'prod-1',
        title: 'Multi-Functional Vegetable & Meat Chopper Pro',
        price: 1250,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=800&q=80',
        sku: 'GS-KIT-001'
      },
      {
        productId: 'prod-7',
        title: 'Super Absorbent Memory Foam Anti-Slip Bathroom Mat',
        price: 650,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
        sku: 'GS-BAT-007'
      }
    ],
    subtotal: 2550,
    deliveryCharge: 60,
    discount: 255,
    promoCode: 'GRIHO10',
    total: 2355,
    paymentMethod: 'bkash',
    paymentStatus: 'paid',
    paymentNumber: '01711223344',
    trxId: 'BK9X77A82L',
    status: 'shipped',
    statusTimeline: [
      { status: 'pending', timestamp: '2026-08-18 10:30 AM', note: 'Order placed via bKash' },
      { status: 'confirmed', timestamp: '2026-08-18 11:15 AM', note: 'bKash TrxID BK9X77A82L verified by Admin' },
      { status: 'packaging', timestamp: '2026-08-18 02:00 PM', note: 'Items packed in bubble wrap' },
      { status: 'shipped', timestamp: '2026-08-19 09:45 AM', note: 'Handed over to Pathao Courier (Tracking: PTH-88491)' }
    ],
    createdAt: '2026-08-18 10:30 AM',
    updatedAt: '2026-08-19 09:45 AM',
    courierName: 'Pathao Courier',
    courierTrackingId: 'PTH-88491',
    adminNotes: 'Customer requested morning delivery.'
  },
  {
    id: 'GS-90822',
    customerName: 'নাসরিন সুলতানা (Nasreen Sultana)',
    phone: '01822334455',
    email: 'nasreen.ctg@yahoo.com',
    deliveryAddress: 'Flat 4B, Hill View Residential Area, Nasirabad',
    district: 'Chattogram',
    area: 'Nasirabad',
    note: '',
    items: [
      {
        productId: 'prod-2',
        title: 'Airtight Stackable Food Storage Container 6-Piece Set',
        price: 1850,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
        sku: 'GS-STO-002'
      }
    ],
    subtotal: 1850,
    deliveryCharge: 120,
    discount: 0,
    total: 1970,
    paymentMethod: 'nagad',
    paymentStatus: 'paid',
    paymentNumber: '01822334455',
    trxId: 'NG77Y1929X',
    status: 'delivered',
    statusTimeline: [
      { status: 'pending', timestamp: '2026-08-15 04:20 PM', note: 'Order placed via Nagad' },
      { status: 'confirmed', timestamp: '2026-08-15 05:00 PM', note: 'Payment confirmed' },
      { status: 'packaging', timestamp: '2026-08-16 10:00 AM', note: 'Packaging completed' },
      { status: 'shipped', timestamp: '2026-08-16 03:00 PM', note: 'Dispatched via Steadfast' },
      { status: 'out_for_delivery', timestamp: '2026-08-17 11:00 AM', note: 'Delivery rider on the way' },
      { status: 'delivered', timestamp: '2026-08-17 03:30 PM', note: 'Delivered successfully and signed by customer' }
    ],
    createdAt: '2026-08-15 04:20 PM',
    updatedAt: '2026-08-17 03:30 PM',
    courierName: 'Steadfast Courier',
    courierTrackingId: 'ST-948123',
    adminNotes: 'Delivered and closed.'
  },
  {
    id: 'GS-90823',
    customerName: 'মাহমুদুল হাসান (Mahmudul Hasan)',
    phone: '01933445566',
    deliveryAddress: 'Holding 18, Ward 4, Shahi Eidgah',
    district: 'Sylhet',
    items: [
      {
        productId: 'prod-4',
        title: 'Luxury 304 Stainless Steel 2-Tier Dish Drying Rack',
        price: 2150,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80',
        sku: 'GS-KIT-004'
      }
    ],
    subtotal: 2150,
    deliveryCharge: 120,
    discount: 100,
    total: 2170,
    paymentMethod: 'cod',
    paymentStatus: 'unpaid',
    status: 'packaging',
    statusTimeline: [
      { status: 'pending', timestamp: '2026-08-19 08:15 PM', note: 'Cash on Delivery order placed' },
      { status: 'confirmed', timestamp: '2026-08-20 09:00 AM', note: 'Confirmed over phone call' },
      { status: 'packaging', timestamp: '2026-08-20 11:30 AM', note: 'Warehouse packing' }
    ],
    createdAt: '2026-08-19 08:15 PM',
    updatedAt: '2026-08-20 11:30 AM',
    adminNotes: 'Phone call verified. Collect 2170 BDT upon delivery.'
  },
  {
    id: 'GS-90824',
    customerName: 'ফারহানা ইসলাম (Farhana Islam)',
    phone: '01644556677',
    deliveryAddress: 'Flat 2A, Road 27, Dhanmondi',
    district: 'Dhaka',
    items: [
      {
        productId: 'prod-5',
        title: 'Automatic Touchless Motion Sensor Trash Can (14L)',
        price: 1950,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80',
        sku: 'GS-HOM-005'
      }
    ],
    subtotal: 1950,
    deliveryCharge: 60,
    discount: 0,
    total: 2010,
    paymentMethod: 'bkash',
    paymentStatus: 'paid',
    paymentNumber: '01644556677',
    trxId: 'BK9Q183Z88',
    status: 'pending',
    statusTimeline: [
      { status: 'pending', timestamp: '2026-08-20 01:45 PM', note: 'Order placed, awaiting admin verification' }
    ],
    createdAt: '2026-08-20 01:45 PM',
    updatedAt: '2026-08-20 01:45 PM',
    adminNotes: 'New order - please verify TrxID'
  }
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    productTitle: 'Multi-Functional Vegetable & Meat Chopper Pro',
    customerName: 'Sadia Rahman',
    rating: 5,
    comment: 'অসাধারণ কোয়ালিটি! পেঁয়াজ ও গাজর কাটতে এখন ২ মিনিটও লাগে না। ব্লেডগুলো খুব ধারালো। ধন্যবাদ গৃহসাজকে।',
    date: '2026-08-14',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'prod-3',
    productTitle: 'Smart Self-Wringing Flat Floor Mop with Dual Bucket',
    customerName: 'Imtiaz Hossain',
    rating: 5,
    comment: 'হাত না ভিজিয়েই মপ নিংড়ে নেওয়া যায়, বাকেটটি সত্যিই খুব ভালো কাজ করে। হোম ডেলিভারি মাত্র ২ দিনে পেয়েছি।',
    date: '2026-08-17',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    productTitle: 'Airtight Stackable Food Storage Container 6-Piece Set',
    customerName: 'Dr. Munira',
    rating: 5,
    comment: 'রান্নাঘরের তাকগুলো দেখতে এখন অনেক গুছানো লাগে। জারগুলো একদম এয়ারটাইট।',
    date: '2026-08-18',
    verifiedPurchase: true
  }
];
