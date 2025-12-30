# 📚 Panduan Integrasi Firebase untuk Dein Buket

## ✅ Status Integrasi

Firebase sudah berhasil dikonfigurasi dengan detail project Anda:
- **Project ID**: deinbuket
- **Auth Domain**: deinbuket.firebaseapp.com
- **Database**: Firestore + Realtime Database
- **Storage**: Firebase Storage (untuk upload gambar)

## 🔧 Setup yang Sudah Dilakukan

### 1. File Konfigurasi
- `src/firebase.js` - Konfigurasi Firebase dengan kredensial Anda
- `src/firebaseServices.js` - Helper functions untuk operasi Firestore
- `src/useFirebase.js` - Custom React hooks untuk kemudahan penggunaan

### 2. Dependencies Terinstal
```bash
npm install firebase
```

## 📖 Cara Menggunakan

### Di Admin Dashboard (Menyimpan Produk)

```javascript
import { useProducts } from './src/useFirebase';

function AdminPanel() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();

  // Menambah produk
  const handleAddProduct = async (product) => {
    try {
      await addProduct(product);
      alert('Produk berhasil disimpan ke Firebase!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  // Update produk
  const handleUpdate = async (id, data) => {
    await updateProduct(id, data);
  };

  // Hapus produk
  const handleDelete = async (id) => {
    await deleteProduct(id);
  };

  return (
    // UI Anda...
  );
}
```

### Untuk Pesanan (Orders)

```javascript
import { useOrders } from './src/useFirebase';

function OrderHistory() {
  const { orders, addOrder } = useOrders();

  const handleNewOrder = async (order) => {
    await addOrder({
      customer: order.customer,
      address: order.address,
      items: order.items,
      total: order.total,
      status: 'Pending',
      date: new Date().toISOString()
    });
  };

  return (
    // Tampilkan orders...
  );
}
```

### Untuk Builder Data

```javascript
import { useBuilderData } from './src/useFirebase';

function BuilderSettings() {
  const { builderData, updateBuilderData } = useBuilderData();

  const handleUpdateFlowers = async (flowers) => {
    await updateBuilderData('flowers', flowers);
  };

  return (
    // UI untuk edit builder items...
  );
}
```

## 🗄️ Struktur Database Firestore

```
deinbuket (Project)
├── products/
│   ├── [docId]
│   │   ├── name: "Mawar Merah"
│   │   ├── price: 50000
│   │   ├── images: [...]
│   │   └── createdAt: "2024-12-29..."
│   └── [docId]...
│
├── orders/
│   ├── [docId]
│   │   ├── customer: "Nama Pembeli"
│   │   ├── items: [...]
│   │   ├── total: 150000
│   │   └── createdAt: "2024-12-29..."
│   └── [docId]...
│
└── settings/
    ├── builderData
    │   ├── flowers: [...]
    │   ├── wrappings: [...]
    │   ├── ribbons: [...]
    │   └── addons: [...]
    ├── cardOptions
    │   └── items: [...]
    └── promoCodes
        └── items: [...]
```

## 🔐 Firestore Rules (Security)

Untuk development, gunakan rules ini (buka akses penuh):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

> ⚠️ **PENTING**: Jangan gunakan ini di production! Gunakan authentication yang proper.

## 📊 Local Storage vs Firebase

Aplikasi sekarang bisa menggunakan **KEDUANYA**:

### Opsi 1: Gunakan Local Storage (Development)
```javascript
const [products, setProducts] = useState(() => 
  JSON.parse(localStorage.getItem('products')) || []
);
```

### Opsi 2: Gunakan Firebase (Production)
```javascript
const { products } = useProducts();
```

### Opsi 3: Hybrid (Fallback)
```javascript
const { products } = useProducts();
const [localProducts, setLocalProducts] = useState(() => 
  JSON.parse(localStorage.getItem('products')) || []
);

// Gunakan products dari Firebase, jika error fallback ke local
```

## 🚀 Migrasi Ke Firebase (Langkah Optional)

Jika ingin migrasi data lama dari localStorage ke Firebase:

```javascript
async function migrateData() {
  // Ambil dari localStorage
  const oldProducts = JSON.parse(localStorage.getItem('products')) || [];
  
  // Upload ke Firebase
  for (const product of oldProducts) {
    await addProduct(product);
  }
  
  // Hapus dari localStorage setelah selesai
  localStorage.removeItem('products');
}
```

## 🐛 Troubleshooting

### Error: "Permission denied"
- Pastikan Firestore Rules sudah benar
- Reload browser setelah mengubah rules

### Error: "Document not found"
- Beberapa collection mungkin belum ada
- Buat document pertama melalui Firebase Console

### Data tidak tampil
- Cek console untuk error messages
- Pastikan internet connection stabil
- Restart dev server: `npm run dev`

## 📞 Kontak Firebase Support

Jika ada masalah:
1. Kunjungi: https://firebase.google.com/support
2. Buka Firebase Console: https://console.firebase.google.com/project/deinbuket
3. Lihat logs di "Firestore" > "Logs"

## ✨ Next Steps

1. **Update App.jsx** untuk menggunakan hooks Firebase
2. **Test** dengan menambah produk di admin panel
3. **Monitor** Firestore Console untuk memastikan data tersimpan
4. **Setup Authentication** untuk keamanan lebih
5. **Deploy** ke Hosting Firebase

---

Selamat! Firebase sudah siap digunakan! 🎉
