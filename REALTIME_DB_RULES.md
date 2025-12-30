# Firebase Realtime Database Rules Setup

## Tujuan
Mengatur izin akses Realtime Database sehingga:
- ✅ **Public** bisa baca/lihat SEMUA produk (realtime!)
- ✅ **Admin** bisa tulis/edit produk
- ❌ Public tidak bisa edit/hapus produk

## Rules JSON (Copy-Paste ke Firebase Console)

Buka: https://console.firebase.google.com/project/deinbuket/database

1. Pilih **Realtime Database**
2. Buka tab **Rules**
3. Copy-paste kode di bawah
4. Klik **Publish**

```json
{
  "rules": {
    "products": {
      ".read": true,
      ".write": "auth != null && root.child('admins').child(auth.uid).exists()",
      "$productId": {
        ".validate": "newData.hasChildren(['id', 'nama', 'harga', 'deskripsi'])"
      }
    },
    "orders": {
      ".read": "auth != null",
      ".write": "auth != null",
      "$orderId": {
        ".validate": "newData.hasChildren(['items', 'totalHarga', 'createdAt'])"
      }
    },
    "settings": {
      ".read": "auth != null",
      ".write": "auth != null && root.child('admins').child(auth.uid).exists()",
      "builderData": {},
      "cardOptions": {},
      "promoCodes": {}
    },
    "admins": {
      ".read": false,
      ".write": false
    },
    ".read": false,
    ".write": false
  }
}
```

## Penjelasan Rules

### `/products` - PUBLIC LIHAT, ADMIN EDIT
```javascript
"products": {
  ".read": true,              // SIAPA SAJA bisa baca produk
  ".write": "...",            // Hanya admin yang bisa edit
  "$productId": {
    ".validate": "newData.hasChildren([...])"  // Validasi field wajib
  }
}
```

### `/orders` - AUTHENTICATED USER
```javascript
"orders": {
  ".read": "auth != null",    // Hanya login users
  ".write": "auth != null",   // Hanya login users bisa buat order
}
```

### `/settings` - ADMIN ONLY
```javascript
"settings": {
  ".read": "auth != null",    // Hanya login
  ".write": "auth != null && root.child('admins').child(auth.uid).exists()",
}
```

## Cara Setup Admin Users

Setelah publish rules di atas, untuk membuat admin user:

### Option 1: Langsung di Firebase Console
1. Buka Database → Realtime Database
2. Klik **Create** atau **+**
3. Buat path `/admins`
4. Tambah user ID sebagai child:
   ```
   admins/
     {uid-dari-firebase}/true
   ```

### Option 2: Melalui Code (setelah login)
```javascript
// Di admin dashboard, jalankan satu kali:
const { auth, rtdb } = require('./firebase');
const { ref, set } = require('firebase/database');

const setAdminUser = async (uid) => {
  const adminRef = ref(rtdb, `admins/${uid}`);
  await set(adminRef, true);
};
```

## Testing Public Read Access

Test di browser console atau di file `firebaseTest.js`:

```javascript
import { getProductsRTDB } from './firebaseServices';

// Ini harus berhasil (public read)
const products = await getProductsRTDB();
console.log('Public bisa lihat produk:', products);
```

## Testing Admin Write Access

```javascript
import { auth } from './firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { addProductRTDB } from './firebaseServices';

// Login dulu
await signInWithEmailAndPassword(auth, 'admin@email.com', 'password123');

// Baru bisa tulis
const newProduct = {
  id: 'prod-001',
  nama: 'Produk Cantik',
  harga: 50000,
  deskripsi: 'Deskripsi produk'
};
await addProductRTDB(newProduct);
```

## Checklist Setup

- [ ] Copy rules JSON ke Firebase Console
- [ ] Publish rules (klik Publish button)
- [ ] Buat admin user di `/admins` path
- [ ] Test public read: `getProductsRTDB()` berhasil
- [ ] Test admin write: login dulu, baru bisa `addProductRTDB()`
- [ ] Setup Authentication di App.jsx (lihat FIREBASE_GUIDE.md)

## Troubleshoot

### "Permission denied" saat baca produk
- Cek: `.read: true` di `/products`
- Pastikan rules sudah di-publish

### "Permission denied" saat tambah produk
- Pastikan sudah login sebagai admin
- Pastikan UID ada di `/admins` path
- Check rules: `.write: "auth != null && root.child('admins')..."`

### Produk tidak update realtime
- Check: `subscribeToProductsRTDB()` berhasil connect
- Lihat console error

## Next Steps

1. ✅ Setup Realtime Database Rules (di sini!)
2. 🔄 Setup Authentication di App.jsx
3. 🔄 Ganti hardcoded admin credentials dengan Firebase Auth
4. 🔄 Test public & admin access

Dokumentasi lengkap: lihat `FIREBASE_GUIDE.md`
