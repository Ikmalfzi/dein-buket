# 🎯 QUICK REFERENCE - Modularisasi Dein Buket

## 📍 Lokasi File-File Penting

```
PROJECT ROOT
├── /src/pages/
│   ├── HomePage.jsx      → Halaman utama
│   ├── CatalogPage.jsx   → Daftar produk
│   ├── BuilderPage.jsx   → Custom builder
│   └── AboutPage.jsx     → Tentang kami
│
├── /src/components/
│   ├── StoreView.jsx     → Main router (PENTING!)
│   ├── AdminView.jsx     → Dashboard admin
│   ├── Navbar.jsx        → Header/navigation
│   ├── CartModal.jsx     → Checkout modal
│   ├── Footer.jsx        → Footer
│   ├── ProductCard.jsx   → Kartu produk
│   ├── CustomBuilder.jsx → Builder wizard
│   ├── FlashSale.jsx     → Promo section
│   └── Reviews.jsx       → Testimonial
│
├── /src/utils/
│   └── helpers.js        → formatRupiah()
│
├── /src/data/
│   └── initialData.js    → Semua data awal
│
├── App.jsx               → Root component (state mgmt)
└── main.jsx              → Entry point
```

---

## 🔄 Bagaimana Data Mengalir?

```
User clicks "Add to Cart"
       ↓
ProductCard component
       ↓
Call addToCart() dari App.jsx props
       ↓
App.jsx update cart state
       ↓
Cart badge di Navbar update otomatis
CartModal re-render dengan item baru
```

---

## ✏️ Cara Edit & Tambah Fitur

### Kasus 1: Edit halaman HomePage
```
1. Buka /src/pages/HomePage.jsx
2. Edit styling di className (Tailwind)
3. Simpan & browser akan auto-reload
4. Done!
```

### Kasus 2: Tambah kategori produk baru
```
1. Buka /src/data/initialData.js
2. Tambah produk baru ke initialProducts array
3. Buka /src/pages/CatalogPage.jsx
4. Tambah button kategori di quickCategories array
5. Simpan
```

### Kasus 3: Ubah styling dark mode
```
1. Search "isDarkMode" di file component
2. Ubah className dengan kondisi dark
3. Contoh: className={isDarkMode ? 'bg-gray-900' : 'bg-white'}
4. Simpan
```

### Kasus 4: Ubah WhatsApp number
```
1. Buka /src/components/StoreView.jsx
2. Cari "wa.me/6289527189651"
3. Ganti dengan nomor WhatsApp Anda
4. Simpan
```

---

## 🚀 Common Tasks

### ❓ Bagaimana cart ditambah ke checkout?
```
StoreView.jsx → 
onCheckout() function → 
Create newOrder object → 
handleAddOrder() di App.jsx → 
orders array updated
```

### ❓ Bagaimana dark mode bekerja?
```
App.jsx → isDarkMode state
       ↓
Pass ke StoreView
       ↓
StoreView pass ke semua pages & components
       ↓
Setiap component conditionally render: 
   className={isDarkMode ? 'dark' : 'light'}
```

### ❓ Di mana data produk awal disimpan?
```
/src/data/initialData.js → initialProducts array
```

### ❓ Bagaimana admin login?
```
AdminView.jsx → handleLogin() → 
Check username/password → 
setIsLoggedIn(true)
```

---

## 🐛 Troubleshooting

### Dev server tidak jalan?
```bash
# Kill process lama
Get-Process node | Stop-Process

# Start ulang
npm run dev
```

### Import error "Cannot find module"?
```
Pastikan path relative benar:
❌ import x from '/src/components/...'
✅ import x from '../components/...'
```

### Component tidak update?
```
Kemungkinan: Lupa pass props
Solusi: Check App.jsx, pastikan semua props di-pass ke StoreView
```

### Dark mode tidak konsisten?
```
Kemungkinan: className conditional salah
Solusi: 
✅ isDarkMode ? 'dark-class' : 'light-class'
❌ isDarkMode && 'dark-class'
```

---

## 📊 File Size Reference

| File | Ukuran | Purpose |
|------|--------|---------|
| App.jsx | ~120 lines | Root state |
| StoreView.jsx | ~220 lines | Router/container |
| HomePage.jsx | ~190 lines | Home page |
| AdminView.jsx | ~380 lines | Admin dashboard |
| CartModal.jsx | ~340 lines | Checkout modal |
| Navbar.jsx | ~140 lines | Navigation |
| Others | ~100-200 lines | Specific components |

---

## 🎨 Styling Convention

```js
// Dark mode pattern di semua components:
className={`
  ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}
  other classes...
`}
```

---

## 🔑 Key Props Passed

```js
// Dari App.jsx ke StoreView
products              // Dari Firebase
cart                  // Items dalam cart
isDarkMode            // Dark/light theme
totalItems            // Jumlah barang di cart
totalAmount           // Total harga
flashSaleEndTime      // Timer flash sale
builderData           // Custom builder options
cardOptions           // Greeting card types
availablePromos       // Promo codes

// Dari StoreView ke Pages
setActivePage         // Ubah halaman
addToCart             // Tambah ke cart
products              // Data produk
```

---

## 💾 Local Storage Keys

Data yang disimpan di browser (persist):
- `builderData` - Builder options
- `orders` - Orders history
- `cardOptions` - Card choices
- `promoCodes` - Discount codes
- `flashSaleEnd` - Flash sale timer

---

## 📱 Responsive Design

Semua components support:
- **Mobile** (< 640px)
- **Tablet** (640px - 1024px)  
- **Desktop** (> 1024px)

Breakpoints Tailwind yang digunakan:
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
```

---

## 🔐 Firebase Integration

- **useProducts()** hook - Get/manage products
- **useAuth()** hook - Admin authentication
- **firebaseServices.js** - CRUD functions

Jangan edit tanpa understanding Firebase!

---

## 🎯 Performance Tips

1. **Images** - Compress before upload
2. **Bundle** - Check npm run build size
3. **Re-renders** - Use React DevTools profiler
4. **Lazy loading** - Load pages on demand (future)

---

## 📞 Contact for Issues

Jika ada yang error:
1. Check browser console (F12)
2. Check terminal untuk build errors
3. Search in documentation files
4. Check similar implementation di file lain

---

**Happy Coding! 🚀**

*Dokumentasi ini dibuat untuk quick reference. Untuk detail lengkap, baca STRUKTUR_PROJECT.md*

