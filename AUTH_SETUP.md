# Firebase Authentication Setup untuk Admin

## Tujuan
- Admin login pakai email/password dari Firebase Auth
- Ganti hardcoded credentials (`admin`/`123`)
- Tetap login walaupun refresh page (persistence)
- Secure access ke admin panel

## Setup Steps

### Step 1: Enable Authentication di Firebase Console

1. Buka: https://console.firebase.google.com/project/deinbuket/authentication
2. Klik **Get Started**
3. Pilih **Email/Password**
4. Toggle **Enable** → ON
5. Toggle **Email link (passwordless sign-in)** → OFF (tidak perlu)
6. Klik **Save**

### Step 2: Buat Admin User

#### Option A: Di Firebase Console (Recommended)
1. Di Authentication page, buka tab **Users**
2. Klik **Add user**
3. Isi:
   - **Email**: `admin@deinbuket.com` (atau email Anda)
   - **Password**: `Password123!` (atau password yang kuat)
4. Klik **Add user**
5. Copy **User UID** (penting untuk rules!)

#### Option B: Programmatically (tidak perlu, gunakan console)
```javascript
// Jangan jalankan ini di production!
import { createAdminAccount } from './authService';

const setup = async () => {
  const result = await createAdminAccount('admin@deinbuket.com', 'Password123!');
  if (result.success) {
    console.log('Admin created:', result.user.uid);
  }
};
```

### Step 3: Setup Realtime Database Rules

Lihat: `REALTIME_DB_RULES.md`

Penting: Admin perlu ditambah ke `/admins` path untuk bisa edit produk.

```json
// Di Realtime Database Rules, path /admins:
"admins": {
  "user-uid-dari-step-2-di-sini": true
}
```

### Step 4: Update App.jsx untuk pakai Firebase Auth

Ganti hardcoded login dengan `useAuth()` hook:

```jsx
// SEBELUM (hardcoded)
const [isAdmin, setIsAdmin] = useState(false);
const handleLogin = (password) => {
  if (password === '123') setIsAdmin(true);
};

// SESUDAH (Firebase Auth)
import { useAuth } from './useAuth';

const { isAuthenticated, user, login, logout, loading } = useAuth();

const handleLogin = async (email, password) => {
  const result = await login(email, password);
  if (result.success) {
    // Auto login jika password benar
  }
};
```

## Testing

### Test 1: Public lihat produk (tidak perlu login)
```javascript
// Di browser console atau component
import { getProductsRTDB } from './src/firebaseServices';

const products = await getProductsRTDB();
console.log('Public bisa lihat:', products);
// ✅ Harus berhasil tanpa login
```

### Test 2: Admin bisa edit produk (perlu login)
```javascript
import { loginAdmin } from './src/authService';
import { addProductRTDB } from './src/firebaseServices';

// 1. Login dulu
const loginResult = await loginAdmin('admin@deinbuket.com', 'Password123!');
if (loginResult.success) {
  // 2. Baru bisa tambah produk
  const newProduct = {
    id: 'test-product',
    nama: 'Produk Test',
    harga: 100000,
    deskripsi: 'Test produk'
  };
  await addProductRTDB(newProduct);
  console.log('✅ Produk ditambah');
}
```

### Test 3: Public tidak bisa edit produk (harus denial)
```javascript
// Tanpa login, coba edit produk
import { addProductRTDB } from './src/firebaseServices';

try {
  await addProductRTDB({ /* ... */ });
  console.log('❌ MASALAH: Public bisa edit!');
} catch (error) {
  console.log('✅ Benar: Public ditolak -', error.message);
}
```

## Key Features

### ✅ Persistence (Auto-login pada reload)
- Admin tidak perlu login lagi setelah refresh
- Config: `setPersistence(auth, browserLocalPersistence)`

### ✅ Real-time Sync
- Produk update instantly ke semua pengunjung
- Pakai `subscribeToProductsRTDB()`

### ✅ Secure Rules
- Public hanya bisa **read** `/products`
- Admin hanya bisa **write** kalau ada di `/admins`
- Order hanya **write** by authenticated users

### ✅ Error Handling
- Email tidak ditemukan
- Password salah
- Email tidak valid
- Akun sudah nonaktif

## File Changes

### Created Files:
- `src/authService.js` - Login/logout functions
- `src/useAuth.js` - useAuth hook
- `REALTIME_DB_RULES.md` - Database rules setup
- `AUTH_SETUP.md` - Dokumentasi ini

### Updated Files:
- `src/firebaseServices.js` - Gunakan RTDB bukan Firestore
- `src/useFirebase.js` - Update imports untuk RTDB functions
- `src/firebase.js` - Clarified comments

## Struktur Code

```
src/
├── firebase.js                (Firebase config)
├── firebaseServices.js        (CRUD untuk RTDB)
├── useFirebase.js            (Hooks: useProducts, useOrders, etc)
├── authService.js            (NEW: Login/logout functions)
├── useAuth.js                (NEW: useAuth hook)
├── firebaseTest.js           (Testing utilities)
└── offlineHelper.js          (Offline support)
```

## Troubleshoot

### "User not found"
- Check email sudah terdaftar di Firebase Authentication
- Case-sensitive! Pastikan email benar

### "Wrong password"
- Check password ketika membuat user
- Case-sensitive

### "Permission denied" saat admin edit
- Check user UID sudah di `/admins` path di Realtime Database
- Check Realtime Database Rules sudah di-publish

### Admin logout tapi masih login
- Check: `setPersistence()` di `authService.js` aktif
- Reload page, harus logout

## Next Steps

1. ✅ Realtime Database Rules setup (`REALTIME_DB_RULES.md`)
2. ✅ Authentication setup (dokumen ini)
3. 🔄 **Update App.jsx** - Ganti hardcoded login dengan `useAuth()`
4. 🔄 Update App.jsx - Pakai `useProducts()` untuk realtime produk
5. 🔄 Test public & admin access

Lihat: `FIREBASE_GUIDE.md` untuk overview lengkap.
