import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_SETTINGS, INITIAL_REVIEWS } from './src/data/initialData';
import { Product, Order, StoreSettings, CustomerReview, NotificationLog } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store with file persistence fallback
let products: Product[] = [...INITIAL_PRODUCTS];
let orders: Order[] = [...INITIAL_ORDERS];
let settings: StoreSettings = { ...INITIAL_SETTINGS };
let reviews: CustomerReview[] = [...INITIAL_REVIEWS];
let notificationLogs: NotificationLog[] = [
  {
    id: 'notif-1',
    type: 'whatsapp',
    recipient: '+8801739169846',
    subjectOrTitle: 'New Order Received: GS-90824',
    body: 'New order from ফারহানা ইসলাম (01644556677). Total: ৳2010. Method: bKash (TrxID: BK9Q183Z88)',
    orderId: 'GS-90824',
    timestamp: '2026-08-20 01:45 PM',
    status: 'sent',
    directLink: 'https://wa.me/8801739169846?text=New%20Order%20GS-90824'
  },
  {
    id: 'notif-2',
    type: 'email',
    recipient: 'mh.masum2543@gmail.com',
    subjectOrTitle: '🛒 New GrihoShaj Order Alert - GS-90824',
    body: 'Customer ফারহানা ইসলাম placed order GS-90824. Items: Automatic Touchless Motion Sensor Trash Can (14L) x 1. Total: ৳2010.',
    orderId: 'GS-90824',
    timestamp: '2026-08-20 01:45 PM',
    status: 'delivered'
  }
];

// Helper to save data to disk if needed
const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'store_backup.json');

function tryLoadBackup() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
      if (data.products) products = data.products;
      if (data.orders) orders = data.orders;
      if (data.settings) settings = data.settings;
      if (data.reviews) reviews = data.reviews;
      if (data.notificationLogs) notificationLogs = data.notificationLogs;
    }
  } catch (e) {
    console.error('Could not load local backup, using defaults', e);
  }
}

function trySaveBackup() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify({ products, orders, settings, reviews, notificationLogs }, null, 2),
      'utf-8'
    );
  } catch (e) {
    console.error('Backup save error (non-fatal)', e);
  }
}

tryLoadBackup();

// --- API ROUTES ---

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Products
app.get('/api/products', (req: Request, res: Response) => {
  res.json(products);
});

app.post('/api/products', (req: Request, res: Response) => {
  const newProduct: Product = {
    ...req.body,
    id: req.body.id || `prod-${Date.now()}`,
    createdDate: new Date().toISOString().split('T')[0]
  };
  products.unshift(newProduct);
  trySaveBackup();
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req: Request, res: Response) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  products[index] = { ...products[index], ...req.body };
  trySaveBackup();
  res.json(products[index]);
});

app.delete('/api/products/:id', (req: Request, res: Response) => {
  products = products.filter((p) => p.id !== req.params.id);
  trySaveBackup();
  res.json({ success: true, id: req.params.id });
});

// Orders
app.get('/api/orders', (req: Request, res: Response) => {
  res.json(orders);
});

app.get('/api/orders/track/:query', (req: Request, res: Response) => {
  const query = req.params.query.trim().toLowerCase();
  const matched = orders.filter(
    (o) =>
      o.id.toLowerCase() === query ||
      o.phone.replace(/\D/g, '').includes(query.replace(/\D/g, '')) ||
      (o.trxId && o.trxId.toLowerCase() === query)
  );
  res.json(matched);
});

app.post('/api/orders', (req: Request, res: Response) => {
  const orderData = req.body;
  const orderNumber = Math.floor(10000 + Math.random() * 90000);
  const now = new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const newOrder: Order = {
    ...orderData,
    id: orderData.id || `GS-${orderNumber}`,
    status: orderData.status || 'pending',
    statusTimeline: [
      {
        status: orderData.status || 'pending',
        timestamp: now,
        note: `Order placed via ${orderData.paymentMethod?.toUpperCase() || 'COD'}`
      }
    ],
    createdAt: now,
    updatedAt: now
  };

  // Automated Inventory Deduction
  if (newOrder.items && newOrder.items.length > 0) {
    newOrder.items.forEach((item) => {
      const prodIndex = products.findIndex((p) => p.id === item.productId);
      if (prodIndex !== -1) {
        products[prodIndex].stock = Math.max(0, products[prodIndex].stock - (item.quantity || 1));
      }
    });
  }

  orders.unshift(newOrder);

  // Generate automated WhatsApp & Email notification logs
  const adminWhatsApp = settings.adminAlertWhatsApp || settings.whatsappNumber || '+8801712345678';
  const adminEmail = settings.adminAlertEmail || 'Mh.masum2543@gmail.com';

  const waText = encodeURIComponent(
    `🚨 *NEW ORDER ALERT - ${newOrder.id}*\n` +
      `👤 Customer: ${newOrder.customerName}\n` +
      `📞 Phone: ${newOrder.phone}\n` +
      `📍 Address: ${newOrder.deliveryAddress}, ${newOrder.district}\n` +
      `📦 Items: ${newOrder.items.map((i) => `${i.title} (x${i.quantity})`).join(', ')}\n` +
      `💳 Payment: ${newOrder.paymentMethod.toUpperCase()}${newOrder.trxId ? ` | TrxID: ${newOrder.trxId}` : ''}\n` +
      `💰 Total: ৳${newOrder.total}\n` +
      `🕒 Time: ${now}`
  );

  const waLog: NotificationLog = {
    id: `notif-${Date.now()}-wa`,
    type: 'whatsapp',
    recipient: adminWhatsApp,
    subjectOrTitle: `New Order: ${newOrder.id} (৳${newOrder.total})`,
    body: `Order from ${newOrder.customerName} (${newOrder.phone}). Total: ৳${newOrder.total}. Payment: ${newOrder.paymentMethod.toUpperCase()}`,
    orderId: newOrder.id,
    timestamp: now,
    status: 'sent',
    directLink: `https://wa.me/${adminWhatsApp.replace(/\D/g, '')}?text=${waText}`
  };

  const emailLog: NotificationLog = {
    id: `notif-${Date.now()}-em`,
    type: 'email',
    recipient: adminEmail,
    subjectOrTitle: `📦 New GrihoShaj Order Received: #${newOrder.id}`,
    body: `A new order has been placed by ${newOrder.customerName} for ৳${newOrder.total}. Items: ${newOrder.items.map((i) => i.title).join(', ')}. Delivery Address: ${newOrder.deliveryAddress}, ${newOrder.district}.`,
    orderId: newOrder.id,
    timestamp: now,
    status: 'delivered'
  };

  notificationLogs.unshift(waLog, emailLog);

  trySaveBackup();
  res.status(201).json({ order: newOrder, waNotificationLink: waLog.directLink, notificationLogs: [waLog, emailLog] });
});

app.patch('/api/orders/:id', (req: Request, res: Response) => {
  const index = orders.findIndex((o) => o.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const existingOrder = orders[index];
  const updates = req.body;
  const now = new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const timeline = [...(existingOrder.statusTimeline || [])];
  if (updates.status && updates.status !== existingOrder.status) {
    timeline.push({
      status: updates.status,
      timestamp: now,
      note: updates.statusNote || `Status updated to ${updates.status}`
    });

    // If order is cancelled, optionally restore stock
    if (updates.status === 'cancelled' && existingOrder.status !== 'cancelled') {
      existingOrder.items.forEach((item) => {
        const prod = products.find((p) => p.id === item.productId);
        if (prod) prod.stock += item.quantity || 1;
      });
    }
  }

  orders[index] = {
    ...existingOrder,
    ...updates,
    statusTimeline: timeline,
    updatedAt: now
  };

  trySaveBackup();
  res.json(orders[index]);
});

app.delete('/api/orders/:id', (req: Request, res: Response) => {
  orders = orders.filter((o) => o.id !== req.params.id);
  trySaveBackup();
  res.json({ success: true, id: req.params.id });
});

// Settings & CMS
app.get('/api/settings', (req: Request, res: Response) => {
  res.json(settings);
});

app.put('/api/settings', (req: Request, res: Response) => {
  settings = { ...settings, ...req.body };
  trySaveBackup();
  res.json(settings);
});

// Reviews
app.get('/api/reviews', (req: Request, res: Response) => {
  res.json(reviews);
});

app.post('/api/reviews', (req: Request, res: Response) => {
  const newRev: CustomerReview = {
    ...req.body,
    id: `rev-${Date.now()}`,
    date: new Date().toISOString().split('T')[0]
  };
  reviews.unshift(newRev);

  // Update product review stats
  const prod = products.find((p) => p.id === newRev.productId);
  if (prod) {
    const prodRevs = reviews.filter((r) => r.productId === prod.id);
    const avgRating = prodRevs.reduce((acc, r) => acc + r.rating, 0) / prodRevs.length;
    prod.rating = parseFloat(avgRating.toFixed(1));
    prod.reviewsCount = prodRevs.length;
  }

  trySaveBackup();
  res.status(201).json(newRev);
});

// Notification Logs
app.get('/api/notifications', (req: Request, res: Response) => {
  res.json(notificationLogs);
});

// Advanced Analytics API
app.get('/api/analytics', (req: Request, res: Response) => {
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled' && o.status !== 'refunded')
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === 'delivered').length;
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'confirmed').length;
  const cancelledOrders = orders.filter((o) => o.status === 'cancelled').length;

  const paymentBreakdown = {
    bkash: orders.filter((o) => o.paymentMethod === 'bkash').length,
    nagad: orders.filter((o) => o.paymentMethod === 'nagad').length,
    rocket: orders.filter((o) => o.paymentMethod === 'rocket').length,
    cod: orders.filter((o) => o.paymentMethod === 'cod').length,
    card: orders.filter((o) => o.paymentMethod === 'card').length
  };

  const paymentRevenue = {
    bkash: orders.filter((o) => o.paymentMethod === 'bkash' && o.status !== 'cancelled').reduce((s, o) => s + o.total, 0),
    nagad: orders.filter((o) => o.paymentMethod === 'nagad' && o.status !== 'cancelled').reduce((s, o) => s + o.total, 0),
    cod: orders.filter((o) => o.paymentMethod === 'cod' && o.status !== 'cancelled').reduce((s, o) => s + o.total, 0)
  };

  const lowStockProducts = products.filter((p) => p.stock <= 20);

  res.json({
    totalRevenue,
    totalOrders,
    completedOrders,
    pendingOrders,
    cancelledOrders,
    averageOrderValue: totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0,
    paymentBreakdown,
    paymentRevenue,
    lowStockCount: lowStockProducts.length,
    productsCount: products.length
  });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GrihoShaj Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
