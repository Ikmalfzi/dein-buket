# 📁 Struktur Project Dein Buket - Modularisasi Selesai

## 🎯 Overview
Project telah direfactor dari monolitik menjadi modular dengan pemisahan concerns yang jelas. Setiap bagian memiliki tanggung jawab spesifik.

---

## 📂 Struktur Folder

```
projek buket/
├── public/                    # Static assets
├── src/
│   ├── components/            # ✨ UI Components (Reusable)
│   │   ├── AdminView.jsx      # Admin dashboard (6 tabs)
│   │   ├── CartModal.jsx      # Checkout modal (2 langkah)
│   │   ├── CustomBuilder.jsx  # Bouquet builder wizard
│   │   ├── FlashSale.jsx      # Promo flash sale section
│   │   ├── Footer.jsx         # Footer dengan admin toggle
│   │   ├── Navbar.jsx         # Navigation bar responsif
│   │   ├── ProductCard.jsx    # Product card component
│   │   ├── Reviews.jsx        # Customer reviews section
│   │   └── StoreView.jsx      # 🔀 Container/Router utama
│   │
│   ├── pages/                 # 📄 Page Components (Halaman)
│   │   ├── AboutPage.jsx      # Halaman tentang & kontak
│   │   ├── BuilderPage.jsx    # Halaman builder
│   │   ├── CatalogPage.jsx    # Halaman katalog produk
│   │   └── HomePage.jsx       # Halaman utama
│   │
│   ├── utils/                 # 🔧 Utility Functions
│   │   └── helpers.js         # formatRupiah() & helpers lain
│   │
│   ├── data/                  # 📊 Data Awal & Constants
│   │   └── initialData.js     # Products, Builder, Cards, Promos, Reviews
│   │
│   ├── App.jsx                # 🌟 Root Component (State Management)
│   ├── main.jsx               # Entry point
│   ├── index.css              # Global styles
│   ├── firebase.js            # Firebase config
│   ├── firebaseServices.js    # Firebase CRUD services
│   ├── useAuth.js             # Auth custom hook
│   ├── useFirebase.js         # Products custom hook
│   ├── authService.js         # Auth helper functions
│   └── offlineHelper.js       # Offline support
│
├── App.jsx                    # Main entry (bisa dihapus, sudah di /src)
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## 🏗️ Arsitektur & Alur Data

### 1️⃣ **Root Component** (`App.jsx`)
**Tanggung Jawab:** State management utama, routing view
```
├── State Management:
│   ├── currentView (store/admin)
│   ├── isDarkMode
│   ├── cart[]
│   ├── orders[]
│   ├── products (dari Firebase)
│   └── Promo/Builder/Card config
│
├── Event Handlers:
│   ├── addToCart()
│   ├── updateQuantity()
│   ├── removeFromCart()
│   ├── handleAddOrder()
│   └── dan lainnya...
│
└── Pass ke:
    ├── StoreView (dengan semua props)
    └── AdminView (dengan semua props)
```

### 2️⃣ **StoreView** (Container Component)
**Tanggung Jawab:** Routing halaman, checkout orchestration
```
├── Routing (activePage state):
│   ├── 'home'    → HomePage
│   ├── 'catalog' → CatalogPage
│   ├── 'builder' → BuilderPage
│   └── 'about'   → AboutPage
│
├── UI Rendering:
│   ├── <Navbar />      - Navigation
│   ├── <Page />        - Active page
│   ├── <CartModal />   - Checkout modal
│   └── <Footer />      - Footer
│
└── Checkout Logic:
    ├── handleApplyPromo()
    ├── onCheckout() - WhatsApp integration
    └── Form state management (buyerName, address, dll)
```

### 3️⃣ **Page Components** (Presentational)
Menerima props dari StoreView, hanya display:
- **HomePage.jsx**: Hero + Categories + FlashSale + Recommended + Reviews
- **CatalogPage.jsx**: Product grid dengan category filtering
- **BuilderPage.jsx**: Custom bouquet builder
- **AboutPage.jsx**: Company info & contact

### 4️⃣ **Reusable UI Components**
- **Navbar.jsx**: Header dengan mobile menu & dark mode toggle
- **CartModal.jsx**: Checkout modal 2-step flow
- **ProductCard.jsx**: Product card dengan image, price, cart button
- **FlashSale.jsx**: Countdown timer + featured products
- **Reviews.jsx**: Customer testimonials grid
- **Footer.jsx**: Footer dengan social links & admin access

### 5️⃣ **AdminView**
**Tanggung Jawab:** Dashboard admin dengan 6 tabs
```
├── Orders Tab        - View & manage orders
├── Products Tab      - CRUD products
├── Builder Tab       - Manage builder items
├── Cards Tab         - Manage card options
├── Promo Tab         - Manage promo codes
└── Flash Sale Tab    - Set flash sale timer
```

---

## 🔄 Data Flow

```
┌─────────────────────────────────────────────────────┐
│ App.jsx (Root State)                                │
│ - products, cart, orders, settings                  │
│ - handlers: addToCart, updateQuantity, etc          │
└─────────────────────────────────────────────────────┘
         ↓
    ┌────────────────────────────┐
    │ StoreView (Router)         │
    │ - Page routing             │
    │ - Checkout orchestration   │
    └────────────────────────────┘
    ↙ ↓ ↓ ↘
   ┌──────────────────────────────────────┐
   │  HomePage   CatalogPage  BuilderPage  AboutPage
   │  (Display)  (Display)    (Display)    (Display)
   └──────────────────────────────────────┘
         ↓
    ┌────────────────────────────┐
    │ Components                 │
    │ ProductCard, Navbar,       │
    │ CartModal, Footer          │
    └────────────────────────────┘
```

---

## 📝 Penjelasan File-File

### **Components (`/src/components/`)**

#### `AdminView.jsx` (380 lines)
Dashboard admin dengan tabbed interface untuk:
- Order management
- Product CRUD (create, read, update, delete)
- Builder item management
- Card options management
- Promo code management
- Flash sale timer setting

**Props yang diterima:**
```js
products, builderData, cardOptions, orders, promoCodes,
onAddProduct, onUpdateProduct, onDeleteProduct,
onUpdateBuilderData, onUpdateCardOptions, onUpdatePromo,
setFlashSaleTime, switchToStore
```

#### `CartModal.jsx` (340 lines)
Two-step checkout modal:
- **Step 1:** Review cart items (add/remove/quantity)
- **Step 2:** Delivery form + card selection + message + promo code

Features:
- Real-time total calculation with discount
- WhatsApp integration message formatting
- Promo code application
- Order summary

#### `Navbar.jsx` (140 lines)
Fixed header dengan:
- Logo & brand name
- Desktop navigation (Home, Catalog, Builder, About)
- Mobile hamburger menu
- Cart badge dengan item count
- Dark mode toggle

#### `CartModal.jsx`, `Footer.jsx`, `ProductCard.jsx`, dll
Lihat file masing-masing untuk detail.

### **Pages (`/src/pages/`)**

#### `HomePage.jsx` (190 lines)
Halaman utama dengan:
1. **Hero Banner** - CTA buttons
2. **Quick Categories** - 4 kategori shortcut
3. **Flash Sale Section** - Time-limited products
4. **Builder CTA** - Encourage custom builder
5. **Recommended Products** - Best sellers grid
6. **Reviews** - Customer testimonials

#### `CatalogPage.jsx` (70 lines)
Katalog produk dengan:
- 8 category filter buttons (Semua, Bunga, Snack, Uang, dll)
- Responsive product grid
- Empty state handling

#### `BuilderPage.jsx` (10 lines)
Simple wrapper untuk CustomBuilder component

#### `AboutPage.jsx` (80 lines)
Company info dengan:
- Company story/description
- Contact info (address, phone, Instagram)
- Feature highlights cards

### **Utilities (`/src/utils/`)**

#### `helpers.js`
```js
// Format Rupiah currency
formatRupiah(num) → "Rp 50.000"

// Bisa tambah helper lain di sini
```

### **Data (`/src/data/`)**

#### `initialData.js`
```js
export const initialProducts = [...]        // 3 sample products
export const initialBuilderData = {         // Flowers, wraps, ribbons
  flowers: [...],
  wrappings: [...],
  ribbons: [...],
  addons: [...]
}
export const initialCardOptions = [...]     // Card types & prices
export const initialPromos = [...]          // Discount codes
export const customerReviews = [...]        // 3 reviews
```

---

## 🔗 Import Paths Reference

```js
// Components
import AdminView from './src/components/AdminView'
import Navbar from './src/components/Navbar'
import CartModal from './src/components/CartModal'

// Pages
import HomePage from '../pages/HomePage'
import CatalogPage from '../pages/CatalogPage'

// Utilities
import { formatRupiah } from '../utils/helpers'

// Data
import { initialProducts } from '../data/initialData'

// Custom Hooks
import { useProducts } from './src/useFirebase'
import { useAuth } from './src/useAuth'
```

---

## ✅ Keuntungan Struktur Baru

| Aspek | Sebelum | Sesudah |
|-------|---------|---------|
| **Lines per file** | 1,238 (monolitik) | 50-380 (modular) |
| **Reusability** | Sulit | Mudah |
| **Maintenance** | Kompleks | Simple |
| **Testing** | Whole file | Individual components |
| **Scalability** | Limited | Extensible |
| **Debugging** | Hard (besar) | Easy (kecil) |
| **Collaboration** | Conflict-prone | Parallel work friendly |

---

## 🚀 Cara Menambah Fitur

### 1. Halaman Baru
```js
// 1. Buat /src/pages/NewPage.jsx
export default function NewPage({ props }) {
  return <div>...</div>
}

// 2. Import di StoreView.jsx
import NewPage from '../pages/NewPage'

// 3. Add state & routing
const [activePage, setActivePage] = useState('newpage')
{activePage === 'newpage' && <NewPage {...props} />}

// 4. Add button di Navbar
<button onClick={() => setActivePage('newpage')}>New Page</button>
```

### 2. Reusable Component
```js
// 1. Buat /src/components/MyComponent.jsx
export default function MyComponent({ props }) {
  return <div>...</div>
}

// 2. Import di mana saja
import MyComponent from '../components/MyComponent'

// 3. Gunakan
<MyComponent {...props} />
```

### 3. Utility Helper
```js
// 1. Tambah ke /src/utils/helpers.js
export function myHelper(data) {
  return processed
}

// 2. Import di mana saja
import { myHelper } from '../utils/helpers'

// 3. Gunakan
const result = myHelper(data)
```

---

## 📦 Dependencies

**Main:**
- React 18+
- Vite (build tool)
- Tailwind CSS (styling)
- Lucide React (icons)
- Firebase (backend)

**Dev:**
- @vitejs/plugin-react
- tailwindcss
- postcss
- autoprefixer

---

## 🔍 Checklist Verifikasi

✅ Semua imports benar  
✅ Tidak ada syntax errors  
✅ Dev server berjalan lancar di http://localhost:5173/  
✅ Folder structure sesuai best practices  
✅ Separation of concerns tercapai  
✅ File lama sudah dihapus  

---

## 📚 File Dokumentasi Lain

- `README.md` - Project overview
- `QUICK_START.md` - Cara mulai
- `FIREBASE_GUIDE.md` - Firebase setup
- `AUTH_SETUP.md` - Authentication guide

---

**Last Updated:** December 30, 2025  
**Status:** ✅ Modularisasi Selesai - Ready for Development

