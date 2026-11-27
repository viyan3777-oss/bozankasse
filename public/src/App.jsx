import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingCart, Package, Mail, BookOpen, BarChart3, Settings, ShieldAlert,
  Search, Plus, Minus, Trash2, Edit3, Check, X, Printer, Send, DollarSign,
  Users, Lock, Unlock, LogOut, AlertTriangle, CheckCircle2, Camera, Upload,
  CreditCard, Banknote, UserPlus, FileText, RefreshCw, Sparkles, ArrowLeftRight
} from 'lucide-react';

// ==========================================
// FEST HINTERLEGTE SUPABASE-VERBINDUNG
// ==========================================
const DEFAULT_SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://zhwdxcqkncdsrluesjcp.supabase.co';
const DEFAULT_SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_Dm7Xfv9iDL2kT8-KPU8XKw_LQLWHDaj';

// ==========================================
// ÜBERSETZUNGEN (DE / AR / EN)
// ==========================================
const UI = {
  de: {
    pos: 'Kasse',
    inventory: 'Waren & Lager',
    post: 'Postfiliale',
    daftar: 'Anschreiben (Daftar)',
    cashbook: 'Kassenbuch & Z-Bon',
    reports: 'Monatsbericht',
    security: 'Chef-Überwachung',
    settings: 'Einstellungen',
    logout: 'Abmelden',
    searchPlaceholder: 'Barcode scannen oder Produkt suchen...',
    priceCheck: 'Preis-Check',
    priceCheckActive: 'Preis-Check AKTIV',
    quickKeys: 'Schnell-Tasten (Ohne Barcode)',
    cart: 'Warenkorb',
    emptyCart: 'Warenkorb ist leer – Artikel scannen oder antippen',
    discount: 'Rabatt (IQD)',
    total: 'Gesamt',
    payCash: 'Bar zahlen',
    payCard: 'Karte (EC)',
    payDaftar: 'Anschreiben (Daftar)',
    returnMode: 'Retoure',
    clearCart: 'Storno / Leeren',
    printReceipt: '80mm Bon drucken',
    close: 'Schließen',
    save: 'Speichern',
    cancel: 'Abbrechen',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    newProduct: '+ Neues Produkt',
    newCategory: '+ Warengruppe',
    stockIn: '+ Wareneingang',
    minStock: 'Mindestbestand',
    expiry: 'MHD',
    buyPrice: 'EK (IQD)',
    sellPrice: 'VK (IQD)',
    barcode: 'Barcode',
    category: 'Warengruppe',
    size: 'Gewicht / Größe',
    parcels: 'DHL & Pakete',
    newParcel: 'Paket annehmen',
    recipientName: 'Empfänger Name',
    recipientPhone: 'Telefonnummer',
    shelf: 'Regalplatz (z. B. 1A)',
    pickupStart: 'Abholung (Scan & Unterschrift)',
    whatsappNotify: 'WhatsApp senden',
    cashOut: 'Barentnahme / Ausgabe',
    amount: 'Betrag (IQD)',
    reason: 'Grund / Empfänger',
    scanReceipt: 'Beleg / Foto scannen',
    signature: 'Digitale Unterschrift',
    clearSig: 'Unterschrift löschen',
    zBonTitle: 'Z-Bon (Tagesabschluss)',
    createZBon: 'Z-Bon unwiderruflich erstellen',
    cashCounter: 'IQD-Scheinzähler (Kassensturz)',
    expectedCash: 'Soll-Bargeld in Kasse',
    countedCash: 'Gezähltes Bargeld',
    difference: 'Differenz'
  },
  ar: {
    pos: 'نقطة البيع',
    inventory: 'المخزن والمنتجات',
    post: 'مكتب البريد',
    daftar: 'الدفتر (آجل)',
    cashbook: 'الصندوق و Z-Bon',
    reports: 'التقرير الشهري',
    security: 'مراقبة المدير العام',
    settings: 'الإعدادات',
    logout: 'خروج',
    searchPlaceholder: 'امسح الباركود أو ابحث عن منتج...',
    priceCheck: 'فحص السعر',
    priceCheckActive: 'فحص السعر مفعل',
    quickKeys: 'أزرار سريعة (بدون باركود)',
    cart: 'سلة المشتريات',
    emptyCart: 'السلة فارغة - امسح الباركود أو اختر منتجاً',
    discount: 'خصم (د.ع)',
    total: 'المجموع',
    payCash: 'دفع نقدي',
    payCard: 'بطاقة (EC)',
    payDaftar: 'على الحساب (دفتر)',
    returnMode: 'مرتجع',
    clearCart: 'إلغاء السلة',
    printReceipt: 'طباعة فاتورة 80mm',
    close: 'إغلاق',
    save: 'حفظ',
    cancel: 'إلغاء',
    edit: 'تعديل',
    delete: 'حذف',
    newProduct: '+ منتج جديد',
    newCategory: '+ قسم جديد',
    stockIn: '+ إدخال بضاعة',
    minStock: 'الحد الأدنى',
    expiry: 'تاريخ الانتهاء',
    buyPrice: 'سعر الشراء',
    sellPrice: 'سعر البيع',
    barcode: 'الباركود',
    category: 'القسم',
    size: 'الوزن / الحجم',
    parcels: 'الطرود والبريد',
    newParcel: 'استلام طرد جديد',
    recipientName: 'اسم المستلم',
    recipientPhone: 'رقم الهاتف',
    shelf: 'رقم الرف (مثلاً 1A)',
    pickupStart: 'تسليم الطرد (مسح وتوقيع)',
    whatsappNotify: 'إرسال واتساب',
    cashOut: 'سحب نقدي / مصروفات',
    amount: 'المبلغ (د.ع)',
    reason: 'السبب / المستلم',
    scanReceipt: 'تصوير الفاتورة',
    signature: 'التوقيع الرقمي',
    clearSig: 'مسح التوقيع',
    zBonTitle: 'تقرير الإغلاق اليومي Z-Bon',
    createZBon: 'إصدار Z-Bon نهائي (غير قابل للإلغاء)',
    cashCounter: 'عدّاد العملة العراقية (جرد الصندوق)',
    expectedCash: 'النقد المفترض في الصندوق',
    countedCash: 'النقد المعدود فعلياً',
    difference: 'الفرق'
  },
  en: {
    pos: 'POS Register',
    inventory: 'Inventory & Products',
    post: 'Post Office',
    daftar: 'Credit Book (Daftar)',
    cashbook: 'Cashbook & Z-Bon',
    reports: 'Monthly Report',
    security: 'Owner Monitor',
    settings: 'Settings',
    logout: 'Logout',
    searchPlaceholder: 'Scan barcode or search product...',
    priceCheck: 'Price Check',
    priceCheckActive: 'Price Check ACTIVE',
    quickKeys: 'Quick Keys (No Barcode)',
    cart: 'Cart',
    emptyCart: 'Cart is empty – scan or tap item',
    discount: 'Discount (IQD)',
    total: 'Total',
    payCash: 'Pay Cash',
    payCard: 'Card (EC)',
    payDaftar: 'Credit (Daftar)',
    returnMode: 'Return',
    clearCart: 'Cancel / Clear',
    printReceipt: 'Print 80mm Receipt',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    newProduct: '+ New Product',
    newCategory: '+ Category',
    stockIn: '+ Stock In',
    minStock: 'Min Stock',
    expiry: 'Expiry',
    buyPrice: 'Buy (IQD)',
    sellPrice: 'Sell (IQD)',
    barcode: 'Barcode',
    category: 'Category',
    size: 'Weight / Size',
    parcels: 'Parcels & Post',
    newParcel: 'Accept Parcel',
    recipientName: 'Recipient Name',
    recipientPhone: 'Phone Number',
    shelf: 'Shelf (e.g. 1A)',
    pickupStart: 'Pickup (Scan & Sign)',
    whatsappNotify: 'Send WhatsApp',
    cashOut: 'Cash Withdrawal / Expense',
    amount: 'Amount (IQD)',
    reason: 'Reason / Recipient',
    scanReceipt: 'Scan Receipt Photo',
    signature: 'Digital Signature',
    clearSig: 'Clear Signature',
    zBonTitle: 'Z-Bon Daily Closing',
    createZBon: 'Create Final Z-Bon',
    cashCounter: 'IQD Bill Counter',
    expectedCash: 'Expected Cash',
    countedCash: 'Counted Cash',
    difference: 'Difference'
  }
};

// ==========================================
// INITIAL-DATEN
// ==========================================
const INITIAL_USERS = [
  { id: 'u1', name: 'Bozan (Chef DE)', role: 'owner', pin: '1234' },
  { id: 'u2', name: 'Tariq (GF Irak)', role: 'manager', pin: '5555' },
  { id: 'u3', name: 'Karim', role: 'staff', pin: '1111' },
  { id: 'u4', name: 'Sara', role: 'staff', pin: '2222' }
];

const INITIAL_CATEGORIES = [
  { id: 'cat-drinks', name: { de: 'Getränke', ar: 'مشروبات', en: 'Drinks' } },
  { id: 'cat-cigs', name: { de: 'Zigaretten & Tabak', ar: 'سجائر وتبغ', en: 'Cigarettes' } },
  { id: 'cat-food', name: { de: 'Lebensmittel', ar: 'مواد غذائية', en: 'Food' } },
  { id: 'cat-nonfood', name: { de: 'Non-Food & Kiosk', ar: 'مستلزمات عامة', en: 'Non-Food' } }
];

const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    barcode: '5449000000996',
    categoryId: 'cat-drinks',
    name: { de: 'Coca-Cola Dose', ar: 'كوكا كولا علبة', en: 'Coca-Cola Can' },
    size: '330ml',
    buyPrice: 500,
    sellPrice: 750,
    stock: 48,
    minStock: 15,
    expiry: '2027-05-10',
    image: '',
    quickKey: false
  },
  {
    id: 'p2',
    barcode: '7622210449283',
    categoryId: 'cat-cigs',
    name: { de: 'Marlboro Red', ar: 'مارلبورو أحمر', en: 'Marlboro Red' },
    size: '20 Stück',
    buyPrice: 2250,
    sellPrice: 3000,
    stock: 8,
    minStock: 10,
    expiry: '2027-12-01',
    image: '',
    quickKey: false
  },
  {
    id: 'p3',
    barcode: '6281007001122',
    categoryId: 'cat-food',
    name: { de: 'Basmati Reis Al-Waha', ar: 'رز بسمتي الواحة', en: 'Basmati Rice' },
    size: '5 kg',
    buyPrice: 8500,
    sellPrice: 11000,
    stock: 14,
    minStock: 10,
    expiry: '2026-12-15',
    image: '',
    quickKey: false
  },
  {
    id: 'p4',
    barcode: 'NO-BARCODE-SAMOON',
    categoryId: 'cat-food',
    name: { de: 'Frisches Samoon Brot (4 Stk)', ar: 'صمون عراقي طازج (4 قطع)', en: 'Fresh Samoon Bread' },
    size: '4 Stück',
    buyPrice: 500,
    sellPrice: 1000,
    stock: 50,
    minStock: 10,
    expiry: '2026-12-31',
    image: '',
    quickKey: true
  },
  {
    id: 'p5',
    barcode: 'NO-BARCODE-COPY',
    categoryId: 'cat-nonfood',
    name: { de: 'Kopie / Ausdruck A4', ar: 'استنساخ / طباعة ورقة', en: 'Copy / Print A4' },
    size: '1 Seite',
    buyPrice: 50,
    sellPrice: 500,
    stock: 500,
    minStock: 50,
    expiry: '2029-12-31',
    image: '',
    quickKey: true
  }
];

const INITIAL_PARCELS = [
  {
    id: 'DHL-994821',
    barcode: 'DHL-994821',
    recipientName: 'Sarmed Hanna',
    recipientPhone: '9647501234567',
    shelf: 'Regal 1A',
    status: 'stored',
    createdAt: new Date().toISOString(),
    createdBy: 'Karim'
  }
];

const INITIAL_DAFTAR = [
  {
    id: 'd1',
    name: 'Abu Rami (Nachbar)',
    phone: '9647509876543',
    balance: 14000,
    history: [
      {
        id: 'dh1',
        type: 'purchase',
        date: '2026-11-25 14:20',
        amount: 14000,
        staff: 'Karim',
        items: [
          { nameAr: 'رز بسمتي الواحة', qty: 1, price: 11000 },
          { nameAr: 'مارلبورو أحمر', qty: 1, price: 3000 }
        ]
      }
    ]
  }
];

const INITIAL_SETTINGS = {
  shopName: 'Bozan Markt Pro',
  shopNameAr: 'بوزان ماركت برو',
  address: 'Alqosh Hauptstraße, Ninive, Irak',
  addressAr: 'ألقوش - الشارع العام - نينوى - العراق',
  phone: '+964 750 000 0000',
  hoursAr: 'أوقات الدوام: يومياً من 07:00 صباحاً حتى 11:00 ليلاً',
  footerAr: 'شكراً لتسوقكم معنا - أهلاً وسهلاً بكم',
  logo: '',
  usdRate: 1690,
  ownerWhatsapp: '491700000000',
  ecTerminalUrl: 'http://localhost:8000',
  supabaseUrl: DEFAULT_SUPABASE_URL,
  supabaseKey: DEFAULT_SUPABASE_KEY
};

const IQD_DENOMINATIONS = [50000, 25000, 10000, 5000, 1000, 500, 250];

// ==========================================
// UNTERSCHRIFTEN-PAD KOMPONENTE
// ==========================================
function SignaturePad({ value, onChange, label, clearLabel }) {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (value) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = value;
    }
  }, []);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const start = (e) => {
    e.preventDefault();
    setDrawing(true);
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0f172a';
  };

  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const end = () => {
    if (!drawing) return;
    setDrawing(false);
    onChange(canvasRef.current.toDataURL('image/png'));
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    onChange('');
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <span>{label}</span>
        <button type="button" onClick={clear} className="text-red-600 hover:underline">
          {clearLabel}
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={400}
        height={130}
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={move}
        onTouchEnd={end}
        className="w-full h-28 border-2 border-dashed border-slate-300 rounded-xl bg-white touch-none cursor-crosshair"
      />
    </div>
  );
}

// ==========================================
// HAUPT-APP: BOZAN MARKT PRO (VERSION 4.0)
// ==========================================
export default function App() {
  const [lang, setLang] = useState('de');
  const t = UI[lang];

  // Persistenter State
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('bmp_users')) || INITIAL_USERS);
  const [categories, setCategories] = useState(() => JSON.parse(localStorage.getItem('bmp_cats')) || INITIAL_CATEGORIES);
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('bmp_products')) || INITIAL_PRODUCTS);
  const [sales, setSales] = useState(() => JSON.parse(localStorage.getItem('bmp_sales')) || []);
  const [expenses, setExpenses] = useState(() => JSON.parse(localStorage.getItem('bmp_expenses')) || []);
  const [zBons, setZBons] = useState(() => JSON.parse(localStorage.getItem('bmp_zbons')) || []);
  const [parcels, setParcels] = useState(() => JSON.parse(localStorage.getItem('bmp_parcels')) || INITIAL_PARCELS);
  const [daftar, setDaftar] = useState(() => JSON.parse(localStorage.getItem('bmp_daftar')) || INITIAL_DAFTAR);
  const [securityLogs, setSecurityLogs] = useState(() => JSON.parse(localStorage.getItem('bmp_seclogs')) || []);
  const [cashCounts, setCashCounts] = useState(() => JSON.parse(localStorage.getItem('bmp_cashcounts')) || []);
  const [settings, setSettings] = useState(() => ({
    ...INITIAL_SETTINGS,
    ...(JSON.parse(localStorage.getItem('bmp_settings')) || {})
  }));

  // Login & Navigation
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedLoginUser, setSelectedLoginUser] = useState(INITIAL_USERS[0].id);
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('pos');

  // POS State
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [priceCheckMode, setPriceCheckMode] = useState(false);
  const [priceCheckProduct, setPriceCheckProduct] = useState(null);
  const [returnMode, setReturnMode] = useState(false);
  const [returnRestock, setReturnRestock] = useState(true);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [discountRequestVal, setDiscountRequestVal] = useState('');
  const [discountApproverPin, setDiscountApproverPin] = useState('');
  const [usdGiven, setUsdGiven] = useState('');
  const [iqdGiven, setIqdGiven] = useState('');
  const [showDaftarCheckout, setShowDaftarCheckout] = useState(false);
  const [selectedDaftarId, setSelectedDaftarId] = useState('');
  const [newDaftarNameQuick, setNewDaftarNameQuick] = useState('');
  const [newDaftarPhoneQuick, setNewDaftarPhoneQuick] = useState('');
  const [ecProcessing, setEcProcessing] = useState(false);
  const [unknownBarcodeAlert, setUnknownBarcodeAlert] = useState('');

  // Beleg / Druck State
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [activeZBonPrint, setActiveZBonPrint] = useState(null);
  const [activeDaftarStatement, setActiveDaftarStatement] = useState(null);

  // Lager Modals
  const [editingProduct, setEditingProduct] = useState(null);
  const [stockInModal, setStockInModal] = useState(null);
  const [stockInQty, setStockInQty] = useState('10');
  const [editingCategory, setEditingCategory] = useState(null);

  // Postfiliale State
  const [parcelSearch, setParcelSearch] = useState('');
  const [newParcelForm, setNewParcelForm] = useState({ barcode: '', recipientName: '', recipientPhone: '', shelf: '' });
  const [pickupModal, setPickupModal] = useState(null);
  const [pickupScanInput, setPickupScanInput] = useState('');
  const [pickupSig, setPickupSig] = useState('');
  const [editingParcel, setEditingParcel] = useState(null);

  // Daftar Modals
  const [editingDaftarCustomer, setEditingDaftarCustomer] = useState(null);
  const [daftarPayModal, setDaftarPayModal] = useState(null);
  const [daftarPayAmount, setDaftarPayAmount] = useState('');

  // Kassenbuch & Scheinzähler
  const [expenseForm, setExpenseForm] = useState({ amount: '', reason: '', receiptImg: '', signature: '' });
  const [billCounts, setBillCounts] = useState({ 50000: 0, 25000: 0, 10000: 0, 5000: 0, 1000: 0, 500: 0, 250: 0 });

  // Cloud Sync Ref
  const isInitialMount = useRef(true);
  const scannerBuffer = useRef('');
  const scannerTimer = useRef(null);

  // ==========================================
  // LOKALES SPEICHERN & SUPABASE CLOUD-SYNC
  // ==========================================
  useEffect(() => {
    localStorage.setItem('bmp_users', JSON.stringify(users));
    localStorage.setItem('bmp_cats', JSON.stringify(categories));
    localStorage.setItem('bmp_products', JSON.stringify(products));
    localStorage.setItem('bmp_sales', JSON.stringify(sales));
    localStorage.setItem('bmp_expenses', JSON.stringify(expenses));
    localStorage.setItem('bmp_zbons', JSON.stringify(zBons));
    localStorage.setItem('bmp_parcels', JSON.stringify(parcels));
    localStorage.setItem('bmp_daftar', JSON.stringify(daftar));
    localStorage.setItem('bmp_seclogs', JSON.stringify(securityLogs));
    localStorage.setItem('bmp_cashcounts', JSON.stringify(cashCounts));
    localStorage.setItem('bmp_settings', JSON.stringify(settings));

    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const pushToSupabase = async () => {
      if (!settings.supabaseUrl || !settings.supabaseKey) return;
      try {
        await fetch(`${settings.supabaseUrl}/rest/v1/bozan_store`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: settings.supabaseKey,
            Authorization: `Bearer ${settings.supabaseKey}`,
            Prefer: 'resolution=merge-duplicates'
          },
          body: JSON.stringify({
            id: 'main_store',
            payload: {
              users, categories, products, sales, expenses, zBons, parcels, daftar, securityLogs, cashCounts, settings
            },
            updated_at: new Date().toISOString()
          })
        });
      } catch (err) {
        // Offline-Puffer bleibt automatisch in localStorage
      }
    };
    const timer = setTimeout(pushToSupabase, 800);
    return () => clearTimeout(timer);
  }, [users, categories, products, sales, expenses, zBons, parcels, daftar, securityLogs, cashCounts, settings]);

  // Beim Start Cloud-Daten laden
  useEffect(() => {
    const pullFromSupabase = async () => {
      if (!settings.supabaseUrl || !settings.supabaseKey) return;
      try {
        const res = await fetch(`${settings.supabaseUrl}/rest/v1/bozan_store?id=eq.main_store&select=payload`, {
          headers: {
            apikey: settings.supabaseKey,
            Authorization: `Bearer ${settings.supabaseKey}`
          }
        });
        const rows = await res.json();
        if (rows && rows[0] && rows[0].payload) {
          const p = rows[0].payload;
          if (p.users) setUsers(p.users);
          if (p.categories) setCategories(p.categories);
          if (p.products) setProducts(p.products);
          if (p.sales) setSales(p.sales);
          if (p.expenses) setExpenses(p.expenses);
          if (p.zBons) setZBons(p.zBons);
          if (p.parcels) setParcels(p.parcels);
          if (p.daftar) setDaftar(p.daftar);
          if (p.securityLogs) setSecurityLogs(p.securityLogs);
          if (p.cashCounts) setCashCounts(p.cashCounts);
          if (p.settings) setSettings((prev) => ({ ...prev, ...p.settings }));
        }
      } catch (e) {}
    };
    pullFromSupabase();
  }, []);

  // ==========================================
  // GLOBALER HARDWARE-HANDSCANNER LISTENER
  // ==========================================
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!currentUser) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Enter') {
        const code = scannerBuffer.current.trim();
        scannerBuffer.current = '';
        if (code.length >= 3) {
          handleScannedBarcode(code);
        }
        return;
      }

      if (e.key.length === 1) {
        scannerBuffer.current += e.key;
        clearTimeout(scannerTimer.current);
        scannerTimer.current = setTimeout(() => {
          scannerBuffer.current = '';
        }, 120);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentUser, products, priceCheckMode, activeTab]);

  const handleScannedBarcode = (code) => {
    const found = products.find((p) => p.barcode.toLowerCase() === code.toLowerCase());
    if (found) {
      setUnknownBarcodeAlert('');
      if (priceCheckMode) {
        setPriceCheckProduct(found);
      } else {
        addToCart(found);
      }
    } else {
      setUnknownBarcodeAlert(code);
    }
  };

  // ==========================================
  // SICHERHEITS- & STORNO-MONITOR
  // ==========================================
  const addSecurityLog = (type, message) => {
    const entry = {
      id: 'sec-' + Date.now(),
      date: new Date().toLocaleString('de-DE'),
      today: new Date().toISOString().slice(0, 10),
      type,
      user: currentUser?.name || 'System',
      message
    };
    setSecurityLogs((prev) => [entry, ...prev]);
  };

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayCancellations = securityLogs.filter((l) => l.today === todayStr && l.type === 'cancel').length;

  const sendWhatsappAlertToOwner = () => {
    const text = `⚠️ WARNUNG (${settings.shopName}): Heute bereits ${todayCancellations} Stornierungen oder Auffälligkeiten im Laden! Letzter Mitarbeiter: ${currentUser?.name}. Bitte App prüfen.`;
    window.open(`https://wa.me/${settings.ownerWhatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  // ==========================================
  // WARENKORB & CHECKOUT FUNKTIONEN
  // ==========================================
  const addToCart = (product) => {
    if (priceCheckMode) {
      setPriceCheckProduct(product);
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.product.id === productId ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleCancelCart = () => {
    if (cart.length === 0) return;
    addSecurityLog('cancel', `Warenkorb storniert (${cart.length} Positionen, Summe: ${cartTotal.toLocaleString()} IQD)`);
    setCart([]);
    setDiscountAmount(0);
    setReturnMode(false);
  };

  const rawCartSum = cart.reduce((sum, item) => sum + item.product.sellPrice * item.qty, 0);
  const cartTotal = Math.max(0, rawCartSum - discountAmount);

  const approveDiscount = () => {
    const val = Number(discountRequestVal);
    const approver = users.find(
      (u) => (u.role === 'owner' || u.role === 'manager') && u.pin === discountApproverPin
    );
    if (!approver) {
      alert('Ungültige Chef- oder Geschäftsführer-PIN!');
      return;
    }
    if (val > 0) {
      setDiscountAmount(val);
      addSecurityLog('discount', `Rabatt ${val.toLocaleString()} IQD freigegeben durch ${approver.name}`);
    }
    setShowDiscountModal(false);
    setDiscountRequestVal('');
    setDiscountApproverPin('');
  };

  const completeSale = async (paymentMethod, daftarCustomer = null) => {
    if (cart.length === 0) return;

    if (paymentMethod === 'card') {
      setEcProcessing(true);
      try {
        await fetch(`${settings.ecTerminalUrl}/pay`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: cartTotal, currency: 'IQD' })
        }).catch(() => {});
      } finally {
        setTimeout(() => setEcProcessing(false), 600);
      }
    }

    const isReturn = returnMode;
    const finalTotal = isReturn ? -cartTotal : cartTotal;

    const saleRecord = {
      id: 'BON-' + Date.now().toString().slice(-6),
      date: new Date().toLocaleString('de-DE'),
      dateIso: todayStr,
      staff: currentUser.name,
      paymentMethod: isReturn ? 'return' : paymentMethod,
      daftarCustomerName: daftarCustomer ? daftarCustomer.name : '',
      discount: discountAmount,
      total: finalTotal,
      items: cart.map((c) => ({
        productId: c.product.id,
        categoryId: c.product.categoryId,
        nameDe: c.product.name.de,
        nameAr: c.product.name.ar || c.product.name.de,
        nameEn: c.product.name.en || c.product.name.de,
        qty: c.qty,
        price: c.product.sellPrice,
        buyPrice: c.product.buyPrice
      }))
    };

    // Lagerbestand anpassen
    setProducts((prev) =>
      prev.map((p) => {
        const inCart = cart.find((c) => c.product.id === p.id);
        if (!inCart) return p;
        if (isReturn) {
          return returnRestock ? { ...p, stock: p.stock + inCart.qty } : p;
        }
        return { ...p, stock: Math.max(0, p.stock - inCart.qty) };
      })
    );

    // Falls Daftar (Anschreiben)
    if (paymentMethod === 'daftar' && daftarCustomer) {
      setDaftar((prev) =>
        prev.map((cust) => {
          if (cust.id !== daftarCustomer.id) return cust;
          return {
            ...cust,
            balance: cust.balance + cartTotal,
            history: [
              {
                id: 'dh-' + Date.now(),
                type: 'purchase',
                date: new Date().toLocaleString('de-DE'),
                amount: cartTotal,
                staff: currentUser.name,
                items: saleRecord.items
              },
              ...cust.history
            ]
          };
        })
      );
    }

    setSales((prev) => [saleRecord, ...prev]);
    setActiveReceipt(saleRecord);
    setCart([]);
    setDiscountAmount(0);
    setUsdGiven('');
    setIqdGiven('');
    setReturnMode(false);
    setShowDaftarCheckout(false);
  };

  // ==========================================
  // WARNUNGEN (MHD < 30 TAGE & MINDESTBESTAND)
  // ==========================================
  const lowStockProducts = products.filter((p) => p.stock <= p.minStock);
  const expiringProducts = products.filter((p) => {
    if (!p.expiry) return false;
    const diffDays = (new Date(p.expiry) - new Date()) / (1000 * 60 * 60 * 24);
    return diffDays <= 30;
  });

  // ==========================================
  // Z-BON & KASSENSTAND BERECHNUNG
  // ==========================================
  const openSales = sales.filter((s) => !s.zBonId);
  const openExpenses = expenses.filter((e) => !e.zBonId);

  const cashSalesSum = openSales
    .filter((s) => s.paymentMethod === 'cash')
    .reduce((sum, s) => sum + s.total, 0);
  const cardSalesSum = openSales
    .filter((s) => s.paymentMethod === 'card')
    .reduce((sum, s) => sum + s.total, 0);
  const daftarSalesSum = openSales
    .filter((s) => s.paymentMethod === 'daftar')
    .reduce((sum, s) => sum + s.total, 0);
  const returnsSum = openSales
    .filter((s) => s.paymentMethod === 'return')
    .reduce((sum, s) => sum + Math.abs(s.total), 0);
  const openExpensesSum = openExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const expectedDrawerCash = cashSalesSum - returnsSum - openExpensesSum;

  const countedDrawerCash = IQD_DENOMINATIONS.reduce(
    (sum, denom) => sum + denom * (Number(billCounts[denom]) || 0),
    0
  );

  const generateZBon = () => {
    if (openSales.length === 0 && openExpenses.length === 0) {
      alert('Keine offenen Buchungen für einen Z-Bon vorhanden.');
      return;
    }
    const catBreakdown = categories.map((cat) => {
      const catTotal = openSales.reduce((sum, sale) => {
        const itemsSum = sale.items
          .filter((i) => i.categoryId === cat.id)
          .reduce((s, i) => s + i.price * i.qty * (sale.paymentMethod === 'return' ? -1 : 1), 0);
        return sum + itemsSum;
      }, 0);
      return { id: cat.id, nameAr: cat.name.ar || cat.name.de, nameDe: cat.name.de, total: catTotal };
    });

    const zId = 'Z-' + Date.now().toString().slice(-6);
    const newZBon = {
      id: zId,
      date: new Date().toLocaleString('de-DE'),
      createdBy: currentUser.name,
      cashTotal: cashSalesSum,
      cardTotal: cardSalesSum,
      daftarTotal: daftarSalesSum,
      returnsTotal: returnsSum,
      expensesTotal: openExpensesSum,
      expectedCash: expectedDrawerCash,
      categories: catBreakdown
    };

    setSales((prev) => prev.map((s) => (!s.zBonId ? { ...s, zBonId: zId } : s)));
    setExpenses((prev) => prev.map((e) => (!e.zBonId ? { ...e, zBonId: zId } : e)));
    setZBons((prev) => [newZBon, ...prev]);
    setActiveZBonPrint(newZBon);
  };

  // ==========================================
  // BILD-UPLOAD HELPER (LOGO / PRODUKT / BELEG)
  // ==========================================
  const handleImageUpload = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => callback(e.target.result);
    reader.readAsDataURL(file);
  };

  // ==========================================
  // LOGIN BILDSCHIRM
  // ==========================================
  if (!currentUser) {
    const targetUser = users.find((u) => u.id === selectedLoginUser) || users[0];
    const handlePinSubmit = (e) => {
      e.preventDefault();
      if (targetUser && targetUser.pin === pinInput) {
        setCurrentUser(targetUser);
        setPinInput('');
        setLoginError('');
        setActiveTab('pos');
      } else {
        setLoginError('Falsche PIN! Bitte erneut versuchen.');
        setPinInput('');
      }
    };

    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 space-y-6">
          <div className="flex justify-center gap-2">
            {['de', 'ar', 'en'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  lang === l ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="text-center space-y-2">
            {settings.logo ? (
              <img src={settings.logo} alt="Logo" className="w-20 h-20 mx-auto rounded-2xl object-cover shadow" />
            ) : (
              <div className="w-16 h-16 mx-auto bg-emerald-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg">
                BM
              </div>
            )}
            <h1 className="text-2xl font-black text-slate-900">{settings.shopName}</h1>
            <p className="text-sm text-slate-500 font-arabic">{settings.shopNameAr}</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {users.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setSelectedLoginUser(u.id);
                  setLoginError('');
                }}
                className={`p-3 rounded-2xl border-2 text-left transition ${
                  selectedLoginUser === u.id
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-bold text-sm text-slate-900 truncate">{u.name}</div>
                <div className="text-xs text-slate-500 capitalize">
                  {u.role === 'owner' ? 'Chef (DE)' : u.role === 'manager' ? 'Geschäftsführer' : 'Mitarbeiter'}
                </div>
              </button>
            ))}
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                PIN für {targetUser?.name}
              </label>
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full text-center text-2xl tracking-widest font-bold border-2 border-slate-200 rounded-2xl py-3 focus:border-emerald-600 outline-none"
                autoFocus
              />
            </div>
            {loginError && <p className="text-red-600 text-xs font-bold text-center">{loginError}</p>}
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl shadow-lg transition"
            >
              Anmelden / دخول
            </button>
          </form>
        </div>
      </div>
    );
  }

  const isOwner = currentUser.role === 'owner';
  const isManagerOrOwner = currentUser.role === 'owner' || currentUser.role === 'manager';

  // ==========================================
  // HAUPT-OBERFLÄCHE NACH LOGIN
  // ==========================================
  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-100 flex flex-col">
      {/* KOPFZEILE (SAUBER & AUFGERÄUMT) */}
      <header className="no-print bg-slate-900 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          {settings.logo ? (
            <img src={settings.logo} alt="Logo" className="w-10 h-10 rounded-xl object-cover bg-white" />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center font-black text-lg">
              BM
            </div>
          )}
          <div>
            <div className="font-black text-lg leading-tight">{settings.shopName}</div>
            <div className="text-xs text-slate-400">
              {currentUser.name} • {settings.address}
            </div>
          </div>
        </div>

        {/* WARN-BADGES (MHD, MINDESTBESTAND, CHEF-ALARM) */}
        <div className="flex flex-wrap items-center gap-2">
          {todayCancellations >= 3 && (
            <button
              onClick={sendWhatsappAlertToOwner}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 animate-pulse"
            >
              <ShieldAlert className="w-4 h-4" />
              {todayCancellations}x Storno-Alarm! (WhatsApp Chef)
            </button>
          )}
          {lowStockProducts.length > 0 && (
            <button
              onClick={() => setActiveTab('inventory')}
              className="bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {lowStockProducts.length} Mindestbestand
            </button>
          )}
          {expiringProducts.length > 0 && (
            <button
              onClick={() => setActiveTab('inventory')}
              className="bg-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {expiringProducts.length} MHD &lt; 30 Tage
            </button>
          )}

          {/* SPRACHUMSCHALTER */}
          <div className="flex bg-slate-800 rounded-xl p-1">
            {['de', 'ar', 'en'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase ${
                  lang === l ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentUser(null)}
            className="bg-slate-800 hover:bg-red-600 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="no-print bg-white border-b border-slate-200 px-4 py-2 flex gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('pos')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'pos' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ShoppingCart className="w-4 h-4" /> {t.pos}
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'inventory' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" /> {t.inventory}
        </button>
        <button
          onClick={() => setActiveTab('post')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'post' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Mail className="w-4 h-4" /> {t.post} ({parcels.filter((p) => p.status === 'stored').length})
        </button>
        <button
          onClick={() => setActiveTab('daftar')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'daftar' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" /> {t.daftar}
        </button>
        <button
          onClick={() => setActiveTab('cashbook')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'cashbook' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" /> {t.cashbook}
        </button>
        {isOwner && (
          <>
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'reports' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <BarChart3 className="w-4 h-4" /> {t.reports}
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'security' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ShieldAlert className="w-4 h-4" /> {t.security}
            </button>
          </>
        )}
        {isManagerOrOwner && (
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'settings' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Settings className="w-4 h-4" /> {t.settings}
          </button>
        )}
      </nav>

      {/* ==========================================
          TAB 1: KASSE (POS)
         ========================================== */}
      {activeTab === 'pos' && (
        <main className="no-print flex-1 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* LINKE SEITE: PRODUKTE & SCHNELL-TASTEN */}
          <div className="lg:col-span-7 space-y-4">
            {/* SUCHE + PREIS-CHECK LUPE */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      handleScannedBarcode(searchQuery.trim());
                      setSearchQuery('');
                    }
                  }}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 bg-white font-medium shadow-sm focus:border-emerald-600 outline-none"
                />
              </div>
              <button
                onClick={() => {
                  setPriceCheckMode(!priceCheckMode);
                  setPriceCheckProduct(null);
                }}
                className={`px-4 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-sm transition ${
                  priceCheckMode
                    ? 'bg-blue-600 text-white ring-4 ring-blue-200'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Search className="w-5 h-5" />
                {priceCheckMode ? t.priceCheckActive : t.priceCheck}
              </button>
            </div>

            {/* UNBEKANNTER BARCODE HINWEIS */}
            {unknownBarcodeAlert && (
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 flex items-center justify-between">
                <span className="text-sm font-bold text-amber-900">
                  Barcode <code className="bg-white px-2 py-0.5 rounded">{unknownBarcodeAlert}</code> nicht gefunden!
                </span>
                {isManagerOrOwner && (
                  <button
                    onClick={() => {
                      setEditingProduct({
                        id: 'p-' + Date.now(),
                        barcode: unknownBarcodeAlert,
                        categoryId: categories[0]?.id || '',
                        name: { de: '', ar: '', en: '' },
                        size: '',
                        buyPrice: 0,
                        sellPrice: 0,
                        stock: 10,
                        minStock: 5,
                        expiry: '2027-01-01',
                        image: '',
                        quickKey: false
                      });
                      setUnknownBarcodeAlert('');
                      setActiveTab('inventory');
                    }}
                    className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl"
                  >
                    + Jetzt anlegen
                  </button>
                )}
              </div>
            )}

            {/* PREIS-CHECK ANZEIGE */}
            {priceCheckMode && priceCheckProduct && (
              <div className="bg-blue-600 text-white rounded-2xl p-5 shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {priceCheckProduct.image && (
                    <img src={priceCheckProduct.image} alt="" className="w-16 h-16 rounded-xl object-cover bg-white" />
                  )}
                  <div>
                    <div className="text-xs uppercase tracking-wider text-blue-200 font-bold">Preis-Info</div>
                    <div className="text-xl font-black">
                      {priceCheckProduct.name[lang] || priceCheckProduct.name.de} ({priceCheckProduct.size})
                    </div>
                    <div className="text-xs text-blue-100">Bestand: {priceCheckProduct.stock} Stück</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black">{priceCheckProduct.sellPrice.toLocaleString()} IQD</div>
                  <div className="text-sm text-blue-200">
                    ≈ ${(priceCheckProduct.sellPrice / settings.usdRate).toFixed(2)} USD
                  </div>
                </div>
              </div>
            )}

            {/* SCHNELL-TASTEN (OHNE BARCODE) */}
            {products.some((p) => p.quickKey) && (
              <div className="bg-white p-3 rounded-2xl border border-slate-200">
                <div className="text-xs font-bold text-slate-400 uppercase mb-2">{t.quickKeys}</div>
                <div className="flex flex-wrap gap-2">
                  {products
                    .filter((p) => p.quickKey)
                    .map((p) => (
                      <button
                        key={p.id}
                        onClick={() => addToCart(p)}
                        className="bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-2 rounded-xl text-xs font-bold text-slate-800 flex items-center gap-2"
                      >
                        <span>{p.name[lang] || p.name.de}</span>
                        <span className="text-emerald-700">{p.sellPrice.toLocaleString()} IQD</span>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* WARENGRUPPEN FILTER */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              <button
                onClick={() => setSelectedCat('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${
                  selectedCat === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                Alle ({products.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${
                    selectedCat === cat.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  {cat.name[lang] || cat.name.de}
                </button>
              ))}
            </div>

            {/* PRODUKT-KACHELN (VISUELL MIT BILD) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {products
                .filter((p) => selectedCat === 'all' || p.categoryId === selectedCat)
                .filter((p) => {
                  if (!searchQuery.trim()) return true;
                  const q = searchQuery.toLowerCase();
                  return (
                    p.barcode.toLowerCase().includes(q) ||
                    p.name.de.toLowerCase().includes(q) ||
                    (p.name.ar && p.name.ar.includes(q)) ||
                    (p.name.en && p.name.en.toLowerCase().includes(q))
                  );
                })
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => addToCart(p)}
                    className="bg-white hover:border-emerald-500 border-2 border-transparent rounded-2xl p-3 shadow-sm text-left flex flex-col justify-between transition"
                  >
                    <div>
                      {p.image ? (
                        <img src={p.image} alt="" className="w-full h-24 object-cover rounded-xl mb-2 bg-slate-100" />
                      ) : (
                        <div className="w-full h-20 rounded-xl mb-2 bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-lg">
                          {(p.name[lang] || p.name.de).slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="font-bold text-sm text-slate-900 line-clamp-2">
                        {p.name[lang] || p.name.de}
                      </div>
                      <div className="text-xs text-slate-400">{p.size}</div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-black text-emerald-700 text-sm">
                        {p.sellPrice.toLocaleString()} IQD
                      </span>
                      <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                        p.stock <= p.minStock ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {p.stock}x
                      </span>
                    </div>
                  </button>
                ))}
            </div>
          </div>

          {/* RECHTE SEITE: WARENKORB & CHECKOUT */}
          <div className="lg:col-span-5 bg-white rounded-3xl shadow-sm border border-slate-200 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="font-black text-lg flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-emerald-600" />
                  {t.cart}
                </h2>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setReturnMode(!returnMode)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 ${
                      returnMode ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" /> {t.returnMode}
                  </button>
                  {cart.length > 0 && (
                    <button
                      onClick={handleCancelCart}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-red-50 text-red-600 hover:bg-red-100"
                    >
                      {t.clearCart}
                    </button>
                  )}
                </div>
              </div>

              {returnMode && (
                <div className="mt-2 bg-amber-50 border border-amber-300 rounded-xl p-2.5 text-xs flex items-center justify-between">
                  <span className="font-bold text-amber-900">RETOURE-MODUS AKTIV</span>
                  <label className="flex items-center gap-1.5 font-semibold text-amber-900">
                    <input
                      type="checkbox"
                      checked={returnRestock}
                      onChange={(e) => setReturnRestock(e.target.checked)}
                    />
                    Zurück ins Lager (sonst Bruch)
                  </label>
                </div>
              )}

              {/* POSITIONEN */}
              <div className="my-3 space-y-2 max-h-72 overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-sm">{t.emptyCart}</div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between bg-slate-50 p-2.5 rounded-2xl"
                    >
                      <div className="flex-1 pr-2">
                        <div className="font-bold text-sm text-slate-900">
                          {item.product.name[lang] || item.product.name.de}
                        </div>
                        <div className="text-xs text-slate-500">
                          {item.product.sellPrice.toLocaleString()} IQD x {item.qty}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateCartQty(item.product.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-black text-sm w-6 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateCartQty(item.product.id, 1)}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <div className="w-20 text-right font-black text-sm">
                          {(item.product.sellPrice * item.qty).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* SUMME & ZAHLUNGSARTEN */}
            <div className="border-t border-slate-200 pt-3 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <button
                  onClick={() => setShowDiscountModal(true)}
                  className="text-indigo-600 font-bold hover:underline flex items-center gap-1"
                >
                  <Lock className="w-3.5 h-3.5" /> {t.discount} (GF/Chef-PIN)
                </button>
                {discountAmount > 0 && (
                  <span className="font-bold text-red-600">-{discountAmount.toLocaleString()} IQD</span>
                )}
              </div>

              <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 uppercase font-bold">{t.total}</div>
                  <div className="text-xs text-emerald-400">
                    ≈ ${(cartTotal / settings.usdRate).toFixed(2)} USD (Kurs: {settings.usdRate})
                  </div>
                </div>
                <div className="text-3xl font-black text-emerald-400">
                  {returnMode ? '-' : ''}
                  {cartTotal.toLocaleString()} <span className="text-sm">IQD</span>
                </div>
              </div>

              {/* WECHSELGELD-RECHNER (IQD + USD) */}
              {cart.length > 0 && !returnMode && (
                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-2xl text-xs">
                  <div>
                    <label className="font-bold text-slate-500">Gegeben IQD</label>
                    <input
                      type="number"
                      value={iqdGiven}
                      onChange={(e) => setIqdGiven(e.target.value)}
                      placeholder="z. B. 25000"
                      className="w-full mt-1 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-500">Gegeben USD ($)</label>
                    <input
                      type="number"
                      value={usdGiven}
                      onChange={(e) => setUsdGiven(e.target.value)}
                      placeholder="z. B. 20"
                      className="w-full mt-1 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white font-bold"
                    />
                  </div>
                  {(Number(iqdGiven) > 0 || Number(usdGiven) > 0) && (
                    <div className="col-span-2 flex justify-between font-black text-sm pt-1 text-emerald-700">
                      <span>Rückgeld (IQD):</span>
                      <span>
                        {Math.max(
                          0,
                          (Number(iqdGiven) || 0) + (Number(usdGiven) || 0) * settings.usdRate - cartTotal
                        ).toLocaleString()}{' '}
                        IQD
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* BEZAHL-BUTTONS */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  disabled={cart.length === 0}
                  onClick={() => completeSale('cash')}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold py-3.5 rounded-2xl flex flex-col items-center justify-center gap-1 shadow"
                >
                  <Banknote className="w-5 h-5" />
                  <span className="text-xs">{t.payCash}</span>
                </button>
                <button
                  disabled={cart.length === 0 || ecProcessing}
                  onClick={() => completeSale('card')}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold py-3.5 rounded-2xl flex flex-col items-center justify-center gap-1 shadow"
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="text-xs">{ecProcessing ? 'EC Terminal...' : t.payCard}</span>
                </button>
                <button
                  disabled={cart.length === 0 || returnMode}
                  onClick={() => setShowDaftarCheckout(true)}
                  className="bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 font-bold py-3.5 rounded-2xl flex flex-col items-center justify-center gap-1 shadow"
                >
                  <BookOpen className="w-5 h-5" />
                  <span className="text-xs">{t.payDaftar}</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==========================================
          TAB 2: WAREN & LAGER
         ========================================== */}
      {activeTab === 'inventory' && (
        <main className="no-print flex-1 p-4 max-w-6xl mx-auto w-full space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-3xl shadow-sm">
            <h2 className="text-xl font-black">{t.inventory}</h2>
            {isManagerOrOwner && (
              <div className="flex gap-2">
                <button
                  onClick={() => setEditingCategory({ id: 'cat-' + Date.now(), name: { de: '', ar: '', en: '' }, isNew: true })}
                  className="bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-bold"
                >
                  {t.newCategory}
                </button>
                <button
                  onClick={() =>
                    setEditingProduct({
                      id: 'p-' + Date.now(),
                      barcode: '',
                      categoryId: categories[0]?.id || '',
                      name: { de: '', ar: '', en: '' },
                      size: '',
                      buyPrice: 0,
                      sellPrice: 0,
                      stock: 0,
                      minStock: 10,
                      expiry: '2027-01-01',
                      image: '',
                      quickKey: false,
                      isNew: true
                    })
                  }
                  className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold"
                >
                  {t.newProduct}
                </button>
              </div>
            )}
          </div>

          {/* WARENGRUPPEN VERWALTEN (BEARBEITEN & LÖSCHEN) */}
          <div className="bg-white p-4 rounded-3xl shadow-sm space-y-2">
            <div className="text-xs font-bold text-slate-400 uppercase">{t.category}</div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold">
                  <span>{cat.name[lang] || cat.name.de}</span>
                  {isManagerOrOwner && (
                    <>
                      <button onClick={() => setEditingCategory(cat)} className="text-blue-600">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Warengruppe wirklich löschen?')) {
                            setCategories((prev) => prev.filter((c) => c.id !== cat.id));
                          }
                        }}
                        className="text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* PRODUKTLISTE */}
          <div className="bg-white rounded-3xl shadow-sm overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
                <tr>
                  <th className="p-3">Produkt</th>
                  <th className="p-3">Barcode</th>
                  {isManagerOrOwner && <th className="p-3">{t.buyPrice}</th>}
                  <th className="p-3">{t.sellPrice}</th>
                  <th className="p-3">Bestand / Min</th>
                  <th className="p-3">{t.expiry}</th>
                  <th className="p-3 text-right">Aktionen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => {
                  const isLow = p.stock <= p.minStock;
                  const daysLeft = p.expiry ? Math.ceil((new Date(p.expiry) - new Date()) / (1000 * 60 * 60 * 24)) : 999;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-3 flex items-center gap-3">
                        {p.image ? (
                          <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs">
                            {(p.name[lang] || p.name.de).slice(0, 2)}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-slate-900">{p.name[lang] || p.name.de}</div>
                          <div className="text-xs text-slate-400">
                            {p.name.ar} • {p.size}
                          </div>
                        </div>
                      </td>
                      <td className="p-3 font-mono text-xs">{p.barcode}</td>
                      {isManagerOrOwner && <td className="p-3">{p.buyPrice.toLocaleString()} IQD</td>}
                      <td className="p-3 font-black text-emerald-700">{p.sellPrice.toLocaleString()} IQD</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-bold ${
                            isLow ? 'bg-red-100 text-red-700' : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {p.stock} / Min {p.minStock}
                        </span>
                      </td>
                      <td className="p-3">
                        <span
                          className={`text-xs font-bold ${
                            daysLeft <= 30 ? 'text-rose-600' : 'text-slate-600'
                          }`}
                        >
                          {p.expiry} {daysLeft <= 30 && `(${daysLeft}d)`}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => {
                            setStockInModal(p);
                            setStockInQty('10');
                          }}
                          className="bg-emerald-50 text-emerald-700 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                        >
                          + Ware
                        </button>
                        {isManagerOrOwner && (
                          <>
                            <button
                              onClick={() => setEditingProduct(p)}
                              className="bg-blue-50 text-blue-700 p-1.5 rounded-lg inline-flex"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm('Produkt wirklich komplett löschen?')) {
                                  setProducts((prev) => prev.filter((item) => item.id !== p.id));
                                }
                              }}
                              className="bg-red-50 text-red-600 p-1.5 rounded-lg inline-flex"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </main>
      )}

      {/* ==========================================
          TAB 3: POSTFILIALE (DHL & PAKETE)
         ========================================== */}
      {activeTab === 'post' && (
        <main className="no-print flex-1 p-4 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* PAKET ANNAHME */}
          <div className="lg:col-span-4 bg-white p-5 rounded-3xl shadow-sm space-y-3 h-fit">
            <h2 className="font-black text-lg flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-500" /> {t.newParcel}
            </h2>
            <input
              type="text"
              placeholder="Paket-Barcode scannen / eingeben"
              value={newParcelForm.barcode}
              onChange={(e) => setNewParcelForm({ ...newParcelForm, barcode: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
            />
            <input
              type="text"
              placeholder={t.recipientName}
              value={newParcelForm.recipientName}
              onChange={(e) => setNewParcelForm({ ...newParcelForm, recipientName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="tel"
              placeholder="Telefon (z. B. 964750...)"
              value={newParcelForm.recipientPhone}
              onChange={(e) => setNewParcelForm({ ...newParcelForm, recipientPhone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              placeholder={t.shelf}
              value={newParcelForm.shelf}
              onChange={(e) => setNewParcelForm({ ...newParcelForm, shelf: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
            />
            <button
              onClick={() => {
                if (!newParcelForm.recipientName || !newParcelForm.shelf) return;
                const code = newParcelForm.barcode || 'DHL-' + Date.now().toString().slice(-6);
                const created = {
                  id: 'pkg-' + Date.now(),
                  barcode: code,
                  recipientName: newParcelForm.recipientName,
                  recipientPhone: newParcelForm.recipientPhone,
                  shelf: newParcelForm.shelf,
                  status: 'stored',
                  createdAt: new Date().toLocaleString('de-DE'),
                  createdBy: currentUser.name
                };
                setParcels((prev) => [created, ...prev]);
                setNewParcelForm({ barcode: '', recipientName: '', recipientPhone: '', shelf: '' });
              }}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 rounded-2xl"
            >
              + Paket einlagern
            </button>
          </div>

          {/* PAKET SUCHE & AUSGABE */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white p-4 rounded-3xl shadow-sm">
              <input
                type="text"
                value={parcelSearch}
                onChange={(e) => setParcelSearch(e.target.value)}
                placeholder="Kundenname, Telefonnummer oder Paket-Barcode eingeben..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-300 font-medium"
              />
            </div>

            <div className="space-y-3">
              {parcels
                .filter((p) => {
                  if (!parcelSearch.trim()) return true;
                  const q = parcelSearch.toLowerCase();
                  return (
                    p.recipientName.toLowerCase().includes(q) ||
                    p.recipientPhone.includes(q) ||
                    p.barcode.toLowerCase().includes(q)
                  );
                })
                .map((p) => (
                  <div
                    key={p.id}
                    className={`bg-white p-4 rounded-3xl shadow-sm border-2 flex flex-wrap items-center justify-between gap-3 ${
                      p.status === 'stored' ? 'border-amber-300' : 'border-slate-200 opacity-75'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-lg text-slate-900">{p.recipientName}</span>
                        <span className="bg-amber-100 text-amber-900 font-black px-3 py-0.5 rounded-full text-sm">
                          {p.shelf}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Tel: {p.recipientPhone} • Barcode: <span className="font-mono">{p.barcode}</span>
                      </div>
                      {p.status === 'picked_up' && (
                        <div className="text-xs text-emerald-700 font-bold mt-1">
                          ✓ Abgeholt am {p.pickedUpAt} (Ausgegeben von {p.pickedUpBy})
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {p.status === 'stored' && (
                        <>
                          <button
                            onClick={() => {
                              const msg = `مرحباً ${p.recipientName}، طردك (${p.barcode}) قد وصل وهو جاهز للاستلام في ${settings.shopNameAr} (${settings.addressAr}).`;
                              window.open(`https://wa.me/${p.recipientPhone}?text=${encodeURIComponent(msg)}`, '_blank');
                            }}
                            className="bg-emerald-50 text-emerald-700 px-3 py-2 rounded-xl text-xs font-bold"
                          >
                            WhatsApp
                          </button>
                          <button
                            onClick={() => {
                              setPickupModal(p);
                              setPickupScanInput('');
                              setPickupSig('');
                            }}
                            className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold"
                          >
                            {t.pickupStart}
                          </button>
                        </>
                      )}
                      {isManagerOrOwner && (
                        <>
                          <button
                            onClick={() => setEditingParcel(p)}
                            className="bg-blue-50 text-blue-700 p-2 rounded-xl"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm('Paket-Eintrag wirklich löschen?')) {
                                setParcels((prev) => prev.filter((item) => item.id !== p.id));
                              }
                            }}
                            className="bg-red-50 text-red-600 p-2 rounded-xl"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </main>
      )}

      {/* ==========================================
          TAB 4: ANSCHREIBEBUCH (DAFTAR)
         ========================================== */}
      {activeTab === 'daftar' && (
        <main className="no-print flex-1 p-4 max-w-6xl mx-auto w-full space-y-4">
          <div className="bg-white p-4 rounded-3xl shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">{t.daftar}</h2>
              <p className="text-xs text-slate-500">
                Gesamte offene Außenstände:{' '}
                <strong className="text-red-600">
                  {daftar.reduce((s, c) => s + c.balance, 0).toLocaleString()} IQD
                </strong>
              </p>
            </div>
            <button
              onClick={() => setEditingDaftarCustomer({ id: 'd-' + Date.now(), name: '', phone: '', balance: 0, history: [], isNew: true })}
              className="bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold"
            >
              + Neuer Stammkunde
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {daftar.map((cust) => (
              <div key={cust.id} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-200 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-black text-lg">{cust.name}</div>
                    <div className="text-xs text-slate-500">{cust.phone}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400">Offene Schulden</div>
                    <div className="text-2xl font-black text-red-600">{cust.balance.toLocaleString()} IQD</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setDaftarPayModal(cust);
                      setDaftarPayAmount(String(cust.balance));
                    }}
                    className="bg-emerald-600 text-white px-3 py-2 rounded-xl text-xs font-bold"
                  >
                    Zahlung annehmen
                  </button>
                  <button
                    onClick={() => setActiveDaftarStatement(cust)}
                    className="bg-slate-900 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1"
                  >
                    <Printer className="w-3.5 h-3.5" /> Gesamtabrechnung (80mm)
                  </button>
                  {isManagerOrOwner && (
                    <>
                      <button
                        onClick={() => setEditingDaftarCustomer(cust)}
                        className="bg-blue-50 text-blue-700 px-3 py-2 rounded-xl text-xs font-bold"
                      >
                        Bearbeiten
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Kunde "${cust.name}" inklusive Schulden wirklich löschen?`)) {
                            addSecurityLog('daftar_delete', `Daftar-Kunde "${cust.name}" (${cust.balance.toLocaleString()} IQD) gelöscht`);
                            setDaftar((prev) => prev.filter((c) => c.id !== cust.id));
                          }
                        }}
                        className="bg-red-50 text-red-600 px-3 py-2 rounded-xl text-xs font-bold"
                      >
                        Kunde löschen
                      </button>
                    </>
                  )}
                </div>

                {/* HISTORIE DER EINKÄUFE */}
                <div className="space-y-1.5 max-h-48 overflow-y-auto pt-2">
                  {cust.history.map((h) => (
                    <div key={h.id} className="bg-slate-50 p-2.5 rounded-xl text-xs flex items-center justify-between">
                      <div>
                        <span className="font-bold">{h.date}</span> •{' '}
                        <span className={h.type === 'payment' ? 'text-emerald-700 font-bold' : 'text-slate-700'}>
                          {h.type === 'payment'
                            ? `Einzahlung: -${h.amount.toLocaleString()} IQD`
                            : `Einkauf (${h.items?.length || 0} Artikel): +${h.amount.toLocaleString()} IQD`}
                        </span>
                      </div>
                      {isManagerOrOwner && (
                        <button
                          onClick={() => {
                            if (window.confirm('Diesen Eintrag aus der Liste löschen?')) {
                              const delta = h.type === 'payment' ? h.amount : -h.amount;
                              setDaftar((prev) =>
                                prev.map((c) =>
                                  c.id === cust.id
                                    ? {
                                        ...c,
                                        balance: Math.max(0, c.balance + delta),
                                        history: c.history.filter((item) => item.id !== h.id)
                                      }
                                    : c
                                )
                              );
                            }
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ==========================================
          TAB 5: KASSENBUCH, SCHEINZÄHLER & Z-BON
         ========================================== */}
      {activeTab === 'cashbook' && (
        <main className="no-print flex-1 p-4 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* BARENTNAHME MIT BELEG-SCAN & UNTERSCHRIFT */}
          <div className="lg:col-span-5 bg-white p-5 rounded-3xl shadow-sm space-y-3 h-fit">
            <h2 className="font-black text-lg">{t.cashOut}</h2>
            <input
              type="number"
              placeholder={t.amount}
              value={expenseForm.amount}
              onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
            />
            <input
              type="text"
              placeholder="z. B. -500.000 IQD Alqosh Großhandel / Vorschuss Karim"
              value={expenseForm.reason}
              onChange={(e) => setExpenseForm({ ...expenseForm, reason: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <label className="block border-2 border-dashed border-slate-300 rounded-xl p-3 text-center text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-50">
              <Camera className="w-5 h-5 mx-auto mb-1 text-slate-400" />
              {expenseForm.receiptImg ? '✓ Beleg-Foto gespeichert' : t.scanReceipt}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) =>
                  handleImageUpload(e.target.files[0], (img) => setExpenseForm({ ...expenseForm, receiptImg: img }))
                }
              />
            </label>
            <SignaturePad
              value={expenseForm.signature}
              onChange={(sig) => setExpenseForm({ ...expenseForm, signature: sig })}
              label={t.signature}
              clearLabel={t.clearSig}
            />
            <button
              onClick={() => {
                if (!expenseForm.amount || !expenseForm.reason) return;
                const entry = {
                  id: 'exp-' + Date.now(),
                  date: new Date().toLocaleString('de-DE'),
                  amount: Number(expenseForm.amount),
                  reason: expenseForm.reason,
                  receiptImg: expenseForm.receiptImg,
                  signature: expenseForm.signature,
                  staff: currentUser.name
                };
                if (!expenseForm.receiptImg && !expenseForm.signature) {
                  addSecurityLog('cash_no_proof', `Barentnahme ${entry.amount.toLocaleString()} IQD ohne Beleg/Unterschrift (${entry.reason})`);
                }
                setExpenses((prev) => [entry, ...prev]);
                setExpenseForm({ amount: '', reason: '', receiptImg: '', signature: '' });
              }}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-3 rounded-2xl"
            >
              Entnahme speichern
            </button>
          </div>

          {/* Z-BON & IQD SCHEINZÄHLER */}
          <div className="lg:col-span-7 space-y-4">
            {/* Z-BON BOX */}
            <div className="bg-white p-5 rounded-3xl shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-black text-lg">{t.zBonTitle}</h2>
                {isManagerOrOwner && (
                  <button
                    onClick={generateZBon}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-bold"
                  >
                    {t.createZBon}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="bg-emerald-50 p-3 rounded-2xl">
                  <div className="text-slate-500">Bar-Umsatz</div>
                  <div className="font-black text-base text-emerald-700">{cashSalesSum.toLocaleString()}</div>
                </div>
                <div className="bg-blue-50 p-3 rounded-2xl">
                  <div className="text-slate-500">Karte (EC)</div>
                  <div className="font-black text-base text-blue-700">{cardSalesSum.toLocaleString()}</div>
                </div>
                <div className="bg-red-50 p-3 rounded-2xl">
                  <div className="text-slate-500">Ausgaben</div>
                  <div className="font-black text-base text-red-600">-{openExpensesSum.toLocaleString()}</div>
                </div>
                <div className="bg-slate-900 text-white p-3 rounded-2xl">
                  <div className="text-slate-400">Soll-Bargeld</div>
                  <div className="font-black text-base text-emerald-400">{expectedDrawerCash.toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* IQD SCHEINZÄHLER (KASSENSTURZ) */}
            <div className="bg-white p-5 rounded-3xl shadow-sm space-y-3">
              <h3 className="font-black text-base">{t.cashCounter}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {IQD_DENOMINATIONS.map((denom) => (
                  <div key={denom} className="bg-slate-50 p-2 rounded-xl flex items-center justify-between">
                    <span className="text-xs font-bold">{denom.toLocaleString()}</span>
                    <input
                      type="number"
                      min="0"
                      value={billCounts[denom] || ''}
                      onChange={(e) => setBillCounts({ ...billCounts, [denom]: Number(e.target.value) })}
                      placeholder="0"
                      className="w-16 text-right px-2 py-1 rounded-lg border border-slate-300 text-xs font-black bg-white"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between pt-2 border-t text-sm font-black">
                <span>
                  {t.countedCash}: {countedDrawerCash.toLocaleString()} IQD
                </span>
                <span className={countedDrawerCash - expectedDrawerCash === 0 ? 'text-emerald-600' : 'text-red-600'}>
                  {t.difference}: {(countedDrawerCash - expectedDrawerCash).toLocaleString()} IQD
                </span>
                <button
                  onClick={() => {
                    const diff = countedDrawerCash - expectedDrawerCash;
                    const entry = {
                      id: 'cc-' + Date.now(),
                      date: new Date().toLocaleString('de-DE'),
                      staff: currentUser.name,
                      expected: expectedDrawerCash,
                      counted: countedDrawerCash,
                      diff
                    };
                    if (diff !== 0) {
                      addSecurityLog('cash_diff', `Kassensturz-Differenz: ${diff.toLocaleString()} IQD (Mitarbeiter: ${currentUser.name})`);
                    }
                    setCashCounts((prev) => [entry, ...prev]);
                    alert('Kassensturz protokolliert!');
                  }}
                  className="bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold"
                >
                  Kassensturz speichern
                </button>
              </div>
            </div>

            {/* ARCHIVIERTE Z-BONS & AUSGABEN */}
            <div className="bg-white p-5 rounded-3xl shadow-sm space-y-2">
              <h3 className="font-black text-sm">Archivierte Z-Bons & Kassenbuch</h3>
              {zBons.map((z) => (
                <div key={z.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl text-xs">
                  <div>
                    <span className="font-black">{z.id}</span> • {z.date} • Soll-Bar:{' '}
                    <strong>{z.expectedCash.toLocaleString()} IQD</strong>
                  </div>
                  <button
                    onClick={() => setActiveZBonPrint(z)}
                    className="bg-slate-900 text-white px-3 py-1.5 rounded-lg font-bold"
                  >
                    80mm drucken
                  </button>
                </div>
              ))}
              {expenses.map((exp) => (
                <div key={exp.id} className="flex items-center justify-between bg-red-50/60 p-3 rounded-xl text-xs">
                  <div>
                    <span className="font-bold text-red-700">-{exp.amount.toLocaleString()} IQD</span> • {exp.reason} ({exp.staff})
                  </div>
                  {isManagerOrOwner && (
                    <button
                      onClick={() => {
                        if (window.confirm('Ausgabe löschen?')) {
                          setExpenses((prev) => prev.filter((item) => item.id !== exp.id));
                        }
                      }}
                      className="text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* ==========================================
          TAB 6: MONATSBERICHT (NUR CHEF DE)
         ========================================== */}
      {activeTab === 'reports' && isOwner && (
        <main className="no-print flex-1 p-4 max-w-5xl mx-auto w-full space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
            <h2 className="text-xl font-black">Monatsübersicht & Reingewinn (Exklusiv Chef)</h2>
            {(() => {
              const totalRevenue = sales.reduce((s, x) => s + x.total, 0);
              const totalCOGS = sales.reduce(
                (s, sale) =>
                  s +
                  sale.items.reduce(
                    (is, i) => is + (i.buyPrice || 0) * i.qty * (sale.paymentMethod === 'return' ? -1 : 1),
                    0
                  ),
                0
              );
              const totalExp = expenses.reduce((s, e) => s + Number(e.amount), 0);
              const netProfit = totalRevenue - totalCOGS - totalExp;

              return (
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <div className="text-xs text-slate-500">Gesamtumsatz</div>
                    <div className="text-2xl font-black text-slate-900">{totalRevenue.toLocaleString()} IQD</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <div className="text-xs text-slate-500">Wareneinsatz (EK)</div>
                    <div className="text-2xl font-black text-amber-600">{totalCOGS.toLocaleString()} IQD</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <div className="text-xs text-slate-500">Betriebsausgaben</div>
                    <div className="text-2xl font-black text-red-600">{totalExp.toLocaleString()} IQD</div>
                  </div>
                  <div className="bg-emerald-600 text-white p-4 rounded-2xl">
                    <div className="text-xs text-emerald-100">Reingewinn</div>
                    <div className="text-2xl font-black">{netProfit.toLocaleString()} IQD</div>
                  </div>
                </div>
              );
            })()}
          </div>
        </main>
      )}

      {/* ==========================================
          TAB 7: CHEF-ÜBERWACHUNG (NUR CHEF DE)
         ========================================== */}
      {activeTab === 'security' && isOwner && (
        <main className="no-print flex-1 p-4 max-w-5xl mx-auto w-full space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black flex items-center gap-2">
                <ShieldAlert className="w-6 h-6 text-red-600" /> Sicherheits- & Anti-Fraud-Protokoll
              </h2>
              <button
                onClick={sendWhatsappAlertToOwner}
                className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                Bericht an WhatsApp (+{settings.ownerWhatsapp})
              </button>
            </div>
            <div className="space-y-2">
              {securityLogs.length === 0 ? (
                <p className="text-sm text-slate-400">Keine Auffälligkeiten vorhanden.</p>
              ) : (
                securityLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl text-xs">
                    <div>
                      <span className="font-bold text-slate-900">{log.date}</span> •{' '}
                      <span className="font-bold text-red-600">[{log.user}]</span> {log.message}
                    </div>
                    <button
                      onClick={() => setSecurityLogs((prev) => prev.filter((l) => l.id !== log.id))}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      )}

      {/* ==========================================
          TAB 8: EINSTELLUNGEN, TEAM & BACKUP
         ========================================== */}
      {activeTab === 'settings' && isManagerOrOwner && (
        <main className="no-print flex-1 p-4 max-w-5xl mx-auto w-full space-y-4">
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
            <h2 className="text-xl font-black">Laden-Einstellungen, Logo & Bons</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="font-bold text-xs text-slate-500">App- & Ladenname (Oben)</label>
                <input
                  type="text"
                  value={settings.shopName}
                  onChange={(e) => setSettings({ ...settings, shopName: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300 font-bold"
                />
              </div>
              <div>
                <label className="font-bold text-xs text-slate-500">Ladenname (Arabisch für Bon)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={settings.shopNameAr}
                  onChange={(e) => setSettings({ ...settings, shopNameAr: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300 font-arabic"
                />
              </div>
              <div>
                <label className="font-bold text-xs text-slate-500">Adresse (Arabisch für Bon)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={settings.addressAr}
                  onChange={(e) => setSettings({ ...settings, addressAr: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300 font-arabic"
                />
              </div>
              <div>
                <label className="font-bold text-xs text-slate-500">Telefonnummer auf Bon</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="font-bold text-xs text-slate-500">Öffnungszeiten (Arabisch für Bon)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={settings.hoursAr}
                  onChange={(e) => setSettings({ ...settings, hoursAr: e.target.value })}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300 font-arabic"
                />
              </div>
              <div>
                <label className="font-bold text-xs text-slate-500">USD Wechselkurs (1 USD in IQD)</label>
                <input
                  type="number"
                  value={settings.usdRate}
                  onChange={(e) => setSettings({ ...settings, usdRate: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300 font-bold"
                />
              </div>
              {isOwner && (
                <div>
                  <label className="font-bold text-xs text-slate-500">Chef WhatsApp-Nummer (z. B. 49170...)</label>
                  <input
                    type="text"
                    value={settings.ownerWhatsapp}
                    onChange={(e) => setSettings({ ...settings, ownerWhatsapp: e.target.value })}
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              )}
              <div>
                <label className="font-bold text-xs text-slate-500">Shop-Logo aus Galerie hochladen</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files[0], (img) => setSettings({ ...settings, logo: img }))}
                  className="w-full mt-1 text-xs"
                />
              </div>
            </div>
          </div>

          {/* TEAM & PINS (NUR CHEF) */}
          {isOwner && (
            <div className="bg-white p-6 rounded-3xl shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-lg">Mitarbeiter & PINs verwalten</h3>
                <button
                  onClick={() => {
                    const name = prompt('Name des Mitarbeiters:');
                    const pin = prompt('4-stellige PIN:');
                    if (name && pin) {
                      setUsers((prev) => [...prev, { id: 'u-' + Date.now(), name, role: 'staff', pin }]);
                    }
                  }}
                  className="bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold"
                >
                  + Mitarbeiter
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {users.map((u) => (
                  <div key={u.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl text-xs">
                    <div>
                      <span className="font-bold">{u.name}</span> • PIN: <span className="font-mono">{u.pin}</span>
                    </div>
                    {u.role !== 'owner' && (
                      <button
                        onClick={() => setUsers((prev) => prev.filter((item) => item.id !== u.id))}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==========================================
          MODALS (PRODUKT, DAFTAR CHECKOUT, PAKET ABHOLUNG)
         ========================================== */}
      {/* PRODUKT ANLEGEN / BEARBEITEN MODAL */}
      {editingProduct && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-3 max-h-[90vh] overflow-y-auto">
            <h3 className="font-black text-lg">{editingProduct.isNew ? t.newProduct : t.edit}</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <input
                placeholder="Name (Deutsch)"
                value={editingProduct.name.de}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: { ...editingProduct.name, de: e.target.value } })}
                className="px-3 py-2 rounded-xl border"
              />
              <input
                dir="rtl"
                placeholder="الاسم بالعربي (للفاتورة)"
                value={editingProduct.name.ar}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: { ...editingProduct.name, ar: e.target.value } })}
                className="px-3 py-2 rounded-xl border font-arabic"
              />
              <input
                placeholder="Name (English)"
                value={editingProduct.name.en}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: { ...editingProduct.name, en: e.target.value } })}
                className="px-3 py-2 rounded-xl border"
              />
              <input
                placeholder="Gewicht / Größe (z. B. 330ml)"
                value={editingProduct.size}
                onChange={(e) => setEditingProduct({ ...editingProduct, size: e.target.value })}
                className="px-3 py-2 rounded-xl border"
              />
              <input
                placeholder="Barcode scannen"
                value={editingProduct.barcode}
                onChange={(e) => setEditingProduct({ ...editingProduct, barcode: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
                className="px-3 py-2 rounded-xl border font-mono"
              />
              <select
                value={editingProduct.categoryId}
                onChange={(e) => setEditingProduct({ ...editingProduct, categoryId: e.target.value })}
                className="px-3 py-2 rounded-xl border"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name.de}</option>
                ))}
              </select>
              <div>
                <label className="text-slate-400">EK (IQD)</label>
                <input
                  type="number"
                  value={editingProduct.buyPrice}
                  onChange={(e) => setEditingProduct({ ...editingProduct, buyPrice: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border"
                />
              </div>
              <div>
                <label className="text-slate-400">VK (IQD)</label>
                <input
                  type="number"
                  value={editingProduct.sellPrice}
                  onChange={(e) => setEditingProduct({ ...editingProduct, sellPrice: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border font-bold"
                />
              </div>
              <div>
                <label className="text-slate-400">Bestand</label>
                <input
                  type="number"
                  value={editingProduct.stock}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border"
                />
              </div>
              <div>
                <label className="text-slate-400">Mindestbestand</label>
                <input
                  type="number"
                  value={editingProduct.minStock}
                  onChange={(e) => setEditingProduct({ ...editingProduct, minStock: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border"
                />
              </div>
              <div>
                <label className="text-slate-400">MHD</label>
                <input
                  type="date"
                  value={editingProduct.expiry}
                  onChange={(e) => setEditingProduct({ ...editingProduct, expiry: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border"
                />
              </div>
              <div>
                <label className="text-slate-400">Produktbild</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files[0], (img) => setEditingProduct({ ...editingProduct, image: img }))}
                  className="w-full text-xs"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs font-bold">
              <input
                type="checkbox"
                checked={editingProduct.quickKey}
                onChange={(e) => setEditingProduct({ ...editingProduct, quickKey: e.target.checked })}
              />
              Als Schnell-Taste an der Kasse anzeigen (Ohne Barcode)
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setEditingProduct(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  const clean = {
                    ...editingProduct,
                    name: {
                      de: editingProduct.name.de || editingProduct.name.ar || 'Artikel',
                      ar: editingProduct.name.ar || editingProduct.name.de || 'منتج',
                      en: editingProduct.name.en || editingProduct.name.de || 'Item'
                    }
                  };
                  delete clean.isNew;
                  setProducts((prev) =>
                    prev.some((p) => p.id === clean.id)
                      ? prev.map((p) => (p.id === clean.id ? clean : p))
                      : [clean, ...prev]
                  );
                  setEditingProduct(null);
                }}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WARENEINGANG MODAL */}
      {stockInModal && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4">
            <h3 className="font-black text-lg">Wareneingang: {stockInModal.name.de}</h3>
            <input
              type="number"
              value={stockInQty}
              onChange={(e) => setStockInQty(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border text-lg font-bold"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setStockInModal(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  setProducts((prev) =>
                    prev.map((p) => (p.id === stockInModal.id ? { ...p, stock: p.stock + Number(stockInQty) } : p))
                  );
                  setStockInModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                + Buchen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WARENGRUPPE MODAL */}
      {editingCategory && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-3">
            <h3 className="font-black text-lg">{t.category}</h3>
            <input
              placeholder="Name Deutsch"
              value={editingCategory.name.de}
              onChange={(e) => setEditingCategory({ ...editingCategory, name: { ...editingCategory.name, de: e.target.value } })}
              className="w-full px-3 py-2 rounded-xl border text-sm"
            />
            <input
              dir="rtl"
              placeholder="الاسم بالعربي"
              value={editingCategory.name.ar}
              onChange={(e) => setEditingCategory({ ...editingCategory, name: { ...editingCategory.name, ar: e.target.value } })}
              className="w-full px-3 py-2 rounded-xl border text-sm font-arabic"
            />
            <input
              placeholder="Name English"
              value={editingCategory.name.en}
              onChange={(e) => setEditingCategory({ ...editingCategory, name: { ...editingCategory.name, en: e.target.value } })}
              className="w-full px-3 py-2 rounded-xl border text-sm"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setEditingCategory(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  const clean = { ...editingCategory };
                  delete clean.isNew;
                  setCategories((prev) =>
                    prev.some((c) => c.id === clean.id)
                      ? prev.map((c) => (c.id === clean.id ? clean : c))
                      : [...prev, clean]
                  );
                  setEditingCategory(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RABATT FREIGABE MODAL */}
      {showDiscountModal && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-3">
            <h3 className="font-black text-lg">Rabatt freigeben (GF / Chef)</h3>
            <input
              type="number"
              placeholder="Rabattbetrag in IQD"
              value={discountRequestVal}
              onChange={(e) => setDiscountRequestVal(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border text-sm font-bold"
            />
            <input
              type="password"
              placeholder="Geschäftsführer- oder Chef-PIN"
              value={discountApproverPin}
              onChange={(e) => setDiscountApproverPin(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border text-sm"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowDiscountModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button onClick={approveDiscount} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
                Freigeben
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DAFTAR CHECKOUT MODAL AN DER KASSE */}
      {showDaftarCheckout && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-black text-lg">Auf Konto anschreiben (Daftar)</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {daftar.map((cust) => (
                <button
                  key={cust.id}
                  onClick={() => completeSale('daftar', cust)}
                  className="w-full text-left p-3 rounded-2xl border hover:border-amber-500 flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-sm">{cust.name}</div>
                    <div className="text-xs text-slate-400">{cust.phone}</div>
                  </div>
                  <div className="text-xs font-black text-red-600">Aktuell: {cust.balance.toLocaleString()} IQD</div>
                </button>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2">
              <div className="text-xs font-bold text-slate-500">Oder neuen Kunden direkt anlegen & anschreiben:</div>
              <input
                placeholder="Kundenname"
                value={newDaftarNameQuick}
                onChange={(e) => setNewDaftarNameQuick(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-xs"
              />
              <input
                placeholder="Telefonnummer"
                value={newDaftarPhoneQuick}
                onChange={(e) => setNewDaftarPhoneQuick(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-xs"
              />
              <button
                onClick={() => {
                  if (!newDaftarNameQuick.trim()) return;
                  const newCust = {
                    id: 'd-' + Date.now(),
                    name: newDaftarNameQuick,
                    phone: newDaftarPhoneQuick,
                    balance: 0,
                    history: []
                  };
                  setDaftar((prev) => [newCust, ...prev]);
                  completeSale('daftar', newCust);
                  setNewDaftarNameQuick('');
                  setNewDaftarPhoneQuick('');
                }}
                className="w-full bg-amber-500 text-slate-950 font-black py-2.5 rounded-xl text-xs"
              >
                Anlegen & Beleg drucken
              </button>
            </div>
            <button onClick={() => setShowDaftarCheckout(false)} className="w-full py-2 text-xs text-slate-500 font-bold">
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      {/* DAFTAR KUNDE BEARBEITEN / ZAHLUNG MODAL */}
      {editingDaftarCustomer && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-3">
            <h3 className="font-black text-lg">Stammkunde (Daftar)</h3>
            <input
              placeholder="Name"
              value={editingDaftarCustomer.name}
              onChange={(e) => setEditingDaftarCustomer({ ...editingDaftarCustomer, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm"
            />
            <input
              placeholder="Telefonnummer"
              value={editingDaftarCustomer.phone}
              onChange={(e) => setEditingDaftarCustomer({ ...editingDaftarCustomer, phone: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm"
            />
            {isManagerOrOwner && (
              <div>
                <label className="text-xs text-slate-500">Kontostand / Schulden (IQD)</label>
                <input
                  type="number"
                  value={editingDaftarCustomer.balance}
                  onChange={(e) => setEditingDaftarCustomer({ ...editingDaftarCustomer, balance: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border text-sm font-bold"
                />
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button onClick={() => setEditingDaftarCustomer(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  const clean = { ...editingDaftarCustomer };
                  delete clean.isNew;
                  setDaftar((prev) =>
                    prev.some((c) => c.id === clean.id)
                      ? prev.map((c) => (c.id === clean.id ? clean : c))
                      : [clean, ...prev]
                  );
                  setEditingDaftarCustomer(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {daftarPayModal && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-3">
            <h3 className="font-black text-lg">Zahlung von {daftarPayModal.name}</h3>
            <input
              type="number"
              value={daftarPayAmount}
              onChange={(e) => setDaftarPayAmount(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border text-lg font-black"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setDaftarPayModal(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  const paid = Number(daftarPayAmount);
                  if (paid <= 0) return;
                  setDaftar((prev) =>
                    prev.map((c) =>
                      c.id === daftarPayModal.id
                        ? {
                            ...c,
                            balance: Math.max(0, c.balance - paid),
                            history: [
                              {
                                id: 'dh-' + Date.now(),
                                type: 'payment',
                                date: new Date().toLocaleString('de-DE'),
                                amount: paid,
                                staff: currentUser.name
                              },
                              ...c.history
                            ]
                          }
                        : c
                    )
                  );
                  setDaftarPayModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                Einzahlung buchen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAKET ABHOLUNG (BARCODE SCAN & UNTERSCHRIFT) */}
      {pickupModal && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-black text-lg">Paket-Ausgabe: {pickupModal.recipientName}</h3>
            <div className="bg-amber-50 p-3 rounded-2xl text-sm font-bold text-amber-900">
              Lagerort: {pickupModal.shelf} • Soll-Barcode: <span className="font-mono">{pickupModal.barcode}</span>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500">1. Paket-Barcode zur Sicherheit scannen:</label>
              <input
                type="text"
                value={pickupScanInput}
                onChange={(e) => setPickupScanInput(e.target.value)}
                placeholder="Barcode scannen oder eintippen..."
                className="w-full mt-1 px-3 py-2.5 rounded-xl border font-mono text-sm"
                autoFocus
              />
            </div>
            <SignaturePad
              value={pickupSig}
              onChange={setPickupSig}
              label="2. Kunden-Unterschrift (Finger oder EC-Pad):"
              clearLabel={t.clearSig}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setPickupModal(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  if (pickupScanInput.trim().toLowerCase() !== pickupModal.barcode.toLowerCase()) {
                    alert('Achtung: Der gescannte Barcode stimmt NICHT mit diesem Paket überein!');
                    return;
                  }
                  if (!pickupSig) {
                    alert('Bitte Kunden-Unterschrift erfassen!');
                    return;
                  }
                  setParcels((prev) =>
                    prev.map((p) =>
                      p.id === pickupModal.id
                        ? {
                            ...p,
                            status: 'picked_up',
                            pickedUpAt: new Date().toLocaleString('de-DE'),
                            pickedUpBy: currentUser.name,
                            signature: pickupSig
                          }
                        : p
                    )
                  );
                  setPickupModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                ✓ Ausgabe abschließen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAKET BEARBEITEN MODAL */}
      {editingParcel && (
        <div className="no-print fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-3">
            <h3 className="font-black text-lg">Paket bearbeiten</h3>
            <input
              value={editingParcel.recipientName}
              onChange={(e) => setEditingParcel({ ...editingParcel, recipientName: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm"
            />
            <input
              value={editingParcel.recipientPhone}
              onChange={(e) => setEditingParcel({ ...editingParcel, recipientPhone: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm"
            />
            <input
              value={editingParcel.shelf}
              onChange={(e) => setEditingParcel({ ...editingParcel, shelf: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border text-sm font-bold"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setEditingParcel(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  setParcels((prev) => prev.map((p) => (p.id === editingParcel.id ? editingParcel : p)));
                  setEditingParcel(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          80MM DRUCK-ANSICHTEN (IMMER ARABISCH RTL)
         ========================================== */}
      {/* 1. KUNDENBON 80MM */}
      {activeReceipt && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 space-y-4">
            <div dir="rtl" className="print-only-80mm font-arabic text-black text-xs space-y-2 border p-4 rounded-2xl">
              <div className="text-center space-y-1 border-b border-dashed border-black pb-2">
                {settings.logo && <img src={settings.logo} alt="" className="w-12 h-12 mx-auto object-contain" />}
                <div className="text-base font-black">{settings.shopNameAr}</div>
                <div>{settings.addressAr}</div>
                <div>هاتف: {settings.phone}</div>
              </div>
              <div className="flex justify-between text-[11px]">
                <span>رقم الفاتورة: {activeReceipt.id}</span>
                <span>{activeReceipt.date}</span>
              </div>
              <div className="border-y border-dashed border-black py-2 space-y-1">
                {activeReceipt.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>
                      {item.nameAr} × {item.qty}
                    </span>
                    <span className="font-bold">{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              {activeReceipt.discount > 0 && (
                <div className="flex justify-between">
                  <span>الخصم:</span>
                  <span>-{activeReceipt.discount.toLocaleString()} د.ع</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-black pt-1">
                <span>المجموع الكلي:</span>
                <span>{activeReceipt.total.toLocaleString()} د.ع</span>
              </div>
              <div className="bg-slate-100 p-1.5 text-center font-bold rounded">
                طريقة الدفع:{' '}
                {activeReceipt.paymentMethod === 'cash'
                  ? 'نقداً'
                  : activeReceipt.paymentMethod === 'card'
                  ? 'بطاقة مصرفية (EC)'
                  : activeReceipt.paymentMethod === 'daftar'
                  ? `على الحساب (آجل / دفتر) - ${activeReceipt.daftarCustomerName}`
                  : 'مرتجع'}
              </div>
              <div className="text-center text-[10px] pt-2 border-t border-dashed border-black space-y-0.5">
                <div>{settings.hoursAr}</div>
                <div>{settings.footerAr}</div>
              </div>
            </div>

            <div className="no-print flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-emerald-600 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> {t.printReceipt}
              </button>
              <button
                onClick={() => setActiveReceipt(null)}
                className="px-4 py-3 rounded-2xl bg-slate-100 font-bold text-xs"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Z-BON 80MM */}
      {activeZBonPrint && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 space-y-4">
            <div dir="rtl" className="print-only-80mm font-arabic text-black text-xs space-y-2 border p-4 rounded-2xl">
              <div className="text-center border-b border-dashed border-black pb-2">
                <div className="text-base font-black">{settings.shopNameAr}</div>
                <div className="font-bold">تقرير الإغلاق اليومي (Z-Bon)</div>
                <div>{activeZBonPrint.date}</div>
              </div>
              <div className="space-y-1 border-b border-dashed border-black pb-2">
                <div className="font-bold">المبيعات حسب الأقسام:</div>
                {activeZBonPrint.categories.map((c) => (
                  <div key={c.id} className="flex justify-between">
                    <span>{c.nameAr}</span>
                    <span>{c.total.toLocaleString()} د.ع</span>
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>مبيعات نقدية:</span>
                  <span>{activeZBonPrint.cashTotal.toLocaleString()} د.ع</span>
                </div>
                <div className="flex justify-between">
                  <span>مبيعات البطاقة:</span>
                  <span>{activeZBonPrint.cardTotal.toLocaleString()} د.ع</span>
                </div>
                <div className="flex justify-between">
                  <span>المصروفات والسحوبات:</span>
                  <span>-{activeZBonPrint.expensesTotal.toLocaleString()} د.ع</span>
                </div>
                <div className="flex justify-between text-sm font-black border-t border-black pt-1">
                  <span>النقد الواجب توفره بالصندوق:</span>
                  <span>{activeZBonPrint.expectedCash.toLocaleString()} د.ع</span>
                </div>
              </div>
            </div>
            <div className="no-print flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> 80mm Z-Bon drucken
              </button>
              <button onClick={() => setActiveZBonPrint(null)} className="px-4 py-3 rounded-2xl bg-slate-100 font-bold text-xs">
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. DAFTAR GESAMTABRECHNUNG (كشف حساب 80MM) */}
      {activeDaftarStatement && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            <div dir="rtl" className="print-only-80mm font-arabic text-black text-xs space-y-2 border p-4 rounded-2xl">
              <div className="text-center border-b border-dashed border-black pb-2">
                <div className="text-base font-black">{settings.shopNameAr}</div>
                <div className="font-bold">كشف حساب الزبون (الدفتر)</div>
                <div className="text-sm font-black mt-1">{activeDaftarStatement.name}</div>
                <div>{activeDaftarStatement.phone}</div>
              </div>
              <div className="space-y-2 border-b border-dashed border-black pb-2">
                {activeDaftarStatement.history.map((h) => (
                  <div key={h.id} className="border-b border-dotted border-slate-400 pb-1">
                    <div className="flex justify-between font-bold">
                      <span>{h.date}</span>
                      <span>
                        {h.type === 'payment'
                          ? `دفعة: -${h.amount.toLocaleString()}`
                          : `${h.amount.toLocaleString()} د.ع`}
                      </span>
                    </div>
                    {h.items &&
                      h.items.map((it, i) => (
                        <div key={i} className="flex justify-between text-[11px] text-slate-700 pr-2">
                          <span>
                            • {it.nameAr} × {it.qty}
                          </span>
                          <span>{(it.price * it.qty).toLocaleString()}</span>
                        </div>
                      ))}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm font-black pt-1">
                <span>المجموع الكلي المتبقي:</span>
                <span>{activeDaftarStatement.balance.toLocaleString()} د.ع</span>
              </div>
            </div>
            <div className="no-print flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-emerald-600 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> 80mm Abrechnung drucken
              </button>
              <button
                onClick={() => setActiveDaftarStatement(null)}
                className="px-4 py-3 rounded-2xl bg-slate-100 font-bold text-xs"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
