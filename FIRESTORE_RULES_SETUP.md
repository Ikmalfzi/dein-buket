# 🔐 Setup Firestore Security Rules

## Langkah-Langkah Setup

### 1. Buka Firebase Console
Kunjungi: https://console.firebase.google.com/project/deinbuket

### 2. Navigasi ke Firestore
- Di sidebar, klik **"Firestore Database"**
- Klik tab **"Rules"**

### 3. Copy & Paste Rules Berikut

Untuk **Development** (Testing):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Buka akses penuh untuk testing
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

Tekan **"Publish"**

---

## Untuk Production (PENTING!)

Gunakan rules ini untuk keamanan:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // ============ PRODUCTS ============
    match /products/{docId} {
      // Public: Siapa saja bisa baca produk
      allow read: if true;
      // Admin: Hanya admin yang bisa edit/delete
      allow create, update, delete: if request.auth.uid in get(/databases/$(database)/documents/admins/list).data.users;
    }
    
    // ============ ORDERS ============
    match /orders/{docId} {
      // Public: Bisa buat pesanan baru
      allow create: if true;
      // Admin: Hanya admin yang bisa lihat & edit
      allow read, update: if request.auth.uid in get(/databases/$(database)/documents/admins/list).data.users;
    }
    
    // ============ SETTINGS ============
    match /settings/{docId} {
      // Public: Bisa baca settings (builder, cards, promo)
      allow read: if true;
      // Admin: Hanya admin yang bisa edit
      allow write: if request.auth.uid in get(/databases/$(database)/documents/admins/list).data.users;
    }
    
    // ============ ADMINS LIST ============
    match /admins/list {
      allow read: if true;
      allow write: if false; // Setup manual dari console
    }
  }
}
```

---

## Membuat Admin User

### Cara 1: Manual via Console

1. Buka Firestore Collection
2. Buat collection baru: **"admins"**
3. Buat document: **"list"**
4. Tambahkan field:
   ```
   users (Array):
     - "uid_user_1"
     - "uid_user_2"
   ```

### Cara 2: Via Firebase Console

Setelah setup Authentication, copy UID user admin ke list di atas.

---

## Struktur Data Minimal

Untuk rules bekerja, pastikan ini sudah ada:

```
deinbuket/
├── products/           (Collection, public read)
├── orders/             (Collection, public create)
├── settings/           (Collection, public read)
└── admins/
    └── list (Document)
        └── users: [...]
```

---

## Testing Rules

### Di Browser Console:

```javascript
// Test bisa baca products
testFirebase.testFirestoreConnection();

// Test bisa create order
testFirebase.testFirestoreWrite({
  customer: "Test User",
  total: 100000,
  items: []
});
```

---

## Troubleshooting

### Error: "Permission denied"
- Rules belum publish
- Reload browser (Ctrl+Shift+R)
- Cek apakah collection sudah ada

### Error: "Document not found"
- Admins collection belum dibuat
- Buat manual di Firebase Console

### Masih Error?
1. Clear browser cache
2. Coba incognito mode
3. Buat test collection kosong dulu
4. Kemudian setup rules

---

## Quick Setup Checklist

- [ ] Buka Firebase Console
- [ ] Pergi ke Firestore Database > Rules
- [ ] Paste rules untuk development
- [ ] Klik Publish
- [ ] Tunggu ~2 menit propagation
- [ ] Refresh aplikasi
- [ ] Test di browser console: `testFirebase.runAllTests()`

Jika semua ✅, Firebase sudah siap! 🎉
