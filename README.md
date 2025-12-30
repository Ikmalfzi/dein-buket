# 🌸 Dein Buket - Toko Bunga Online

Aplikasi e-commerce untuk toko bunga dengan fitur custom builder, admin dashboard, dan integrasi Firebase.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Development Server
```bash
npm run dev
```

Aplikasi akan terbuka di `http://localhost:5173/`

### 3. Build untuk Production
```bash
npm run build
```

## 🎯 Fitur Utama

### 👥 Customer View
- ✨ Home dengan hero section dan promo
- 🏪 Katalog produk lengkap dengan filter kategori
- 🎨 Custom Builder - rakit buket sesuai keinginan
- 🛒 Shopping Cart dengan discount codes
- 📱 WhatsApp Integration untuk checkout
- 🌙 Dark Mode support

### 🔧 Admin Dashboard
- 📦 Kelola Produk (Add, Edit, Delete)
- 🎨 Kelola Builder Items (Bunga, Kertas, Pita, Addon)
- 🎫 Kelola Desain Kartu Ucapan
- 🏷️ Kelola Promo Codes
- ⚡ Flash Sale Timer
- 📊 Riwayat Pesanan

## 🔐 Login Admin

**Username**: `admin`  
**Password**: `123`

> ⚠️ PENTING: Ganti password ini untuk production!

## 🔥 Firebase Integration

### Konfigurasi Sudah Siap
```
Project ID: deinbuket
Auth Domain: deinbuket.firebaseapp.com
Storage: Firebase Storage + Firestore
```

### File Firebase
- `src/firebase.js` - Konfigurasi Firebase
- `src/firebaseServices.js` - CRUD operations
- `src/useFirebase.js` - Custom React Hooks
- `FIREBASE_GUIDE.md` - Dokumentasi lengkap

## 📁 Struktur Project

```
d:\projek buket/
├── src/
│   ├── firebase.js              # Firebase config
│   ├── firebaseServices.js      # Firebase operations
│   ├── useFirebase.js           # Custom hooks
│   └── App.jsx                  # Main app component
├── public/
│   └── 404.html
├── index.html                   # Entry point
├── main.jsx                     # React entry
├── index.css                    # Global styles
├── package.json                 # Dependencies
├── vite.config.js              # Vite config
├── tailwind.config.js          # Tailwind CSS
├── postcss.config.js           # PostCSS config
├── .env                        # Environment variables
└── FIREBASE_GUIDE.md           # Firebase docs
```

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Firebase (Firestore, Auth, Storage)
- **State Management**: React Hooks
- **Build Tool**: Vite

## 📱 Features Demo

### 1. Tampilkan Katalog
- Klik "Lihat Katalog" di homepage
- Filter berdasarkan kategori
- Lihat detail produk dan gambar

### 2. Rakit Buket Custom
- Klik "Rakit Sendiri"
- Pilih bunga, kertas, pita, dan addon
- Lihat harga real-time
- Tambah ke keranjang

### 3. Checkout
- Buka keranjang
- Isi data pembeli & alamat pengiriman
- Pilih kartu ucapan
- Masukkan promo code (opsional)
- Kirim pesanan via WhatsApp

### 4. Admin Panel
- Klik icon gembok di footer
- Login dengan admin/123
- Kelola semua aspek toko

## 🌐 Hosted Versions

Aplikasi bisa di-deploy ke:
- Firebase Hosting
- Vercel
- Netlify
- GitHub Pages

## 📊 Data Persistence

### Pilihan 1: Local Storage (Default)
- Data tersimpan di browser
- Tidak perlu internet setelah pertama kali load
- Data hilang jika browser di-clear

### Pilihan 2: Firebase (Recommended)
- Data tersimpan di cloud
- Real-time sync across devices
- Aman dan reliable
- Lihat `FIREBASE_GUIDE.md` untuk setup

## 🚀 Deployment

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

### Vercel
```bash
npm install -g vercel
vercel
```

## 🐛 Troubleshooting

### Port 5173 sudah terpakai
```bash
npm run dev -- --port 3000
```

### Error: "Cannot find module"
```bash
rm -rf node_modules
npm install
```

### Firebase errors
Lihat `FIREBASE_GUIDE.md` untuk troubleshooting

## 🎨 Customization

### Ubah Warna Brand
Edit di `tailwind.config.js` atau ubah class `rose-*` menjadi warna yang diinginkan

### Ubah Contact Info
Edit di `StoreView` component bagian "About"

### Ubah Data Awal
Edit `initialProducts`, `initialBuilderData`, dll di `App.jsx`

## 📞 Contact & Support

**Toko**: Dein Buket  
**Alamat**: Jl. Warung Jaud, Kota Serang, Banten  
**WhatsApp**: 0895-2718-9651  
**Instagram**: @deinbuket

## 📄 License

MIT License - Bebas digunakan untuk project komersial dan non-komersial

## 🙏 Credits

Built with ❤️ untuk Dein Buket

---

**Version**: 1.0.0  
**Last Updated**: December 29, 2025
