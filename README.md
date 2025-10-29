# Sistem Verifikasi LAI (Laporan Auditor Independen)

Aplikasi web untuk verifikasi Laporan Auditor Independen yang terdaftar pada aplikasi Pelita di Direktorat Pembinaan dan Pengawasan Profesi Keuangan, Kementerian Keuangan Republik Indonesia.

## 🚀 Fitur

- **Verifikasi Publik**: Halaman verifikasi LAI dengan QR code atau kode unik
- **Admin Dashboard**: Interface lengkap untuk mengelola data LAI
- **CRUD Operations**: Tambah, edit, hapus, dan lihat semua record LAI
- **QR Code Generation**: Generate QR code untuk setiap LAI record
- **Authentication**: Sistem login admin dengan session-based auth
- **Responsive Design**: UI yang responsif dan modern menggunakan Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: SQLite with Prisma ORM
- **Authentication**: Cookie-based sessions with bcryptjs
- **QR Code**: qrcode library
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## 📋 Prerequisites

- Node.js 18+ dan npm
- Git (optional)

## ⚙️ Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

Database sudah dikonfigurasi menggunakan SQLite. Jalankan migrasi untuk membuat schema:

```bash
npx prisma migrate dev --name init
```

### 3. Seed Initial Data

Seed database dengan admin user dan contoh data LAI:

```bash
npx tsx prisma/seed.ts
```

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`
- Email: `admin@kemenkeu.go.id`

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
verifikasi-lai/
├── app/
│   ├── admin/
│   │   ├── dashboard/      # Admin dashboard page
│   │   └── login/          # Admin login page
│   ├── api/
│   │   ├── admin/
│   │   │   ├── lai/        # LAI CRUD endpoints
│   │   │   ├── login/      # Login endpoint
│   │   │   ├── logout/     # Logout endpoint
│   │   │   └── qrcode/     # QR code generation
│   │   └── verifikasi/
│   │       └── [code]/     # Public verification endpoint
│   ├── verifikasi/
│   │   └── [code]/         # Public verification page
│   ├── layout.tsx
│   ├── page.tsx            # Home page
│   └── globals.css
├── lib/
│   ├── auth.ts             # Authentication utilities
│   ├── prisma.ts           # Prisma client instance
│   └── session.ts          # Session management
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.ts             # Seed script
│   └── migrations/         # Database migrations
├── .env                    # Environment variables
└── package.json
```

## 🌐 Available Routes

### Public Routes
- `/` - Home page dengan navigasi
- `/verifikasi/[code]` - Halaman verifikasi LAI publik

### Admin Routes (Requires Authentication)
- `/admin/login` - Halaman login admin
- `/admin/dashboard` - Dashboard admin untuk CRUD LAI

### API Endpoints

**Public:**
- `GET /api/verifikasi/[code]` - Get LAI record by verification code

**Admin (Authenticated):**
- `GET /api/admin/lai` - Get all LAI records
- `POST /api/admin/lai` - Create new LAI record
- `PUT /api/admin/lai` - Update LAI record
- `DELETE /api/admin/lai?id=[id]` - Delete LAI record
- `GET /api/admin/qrcode?code=[code]` - Generate QR code
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout

## 💾 Database Schema

### LaiRecord
```prisma
model LaiRecord {
  id                String   @id @default(uuid())
  code              String   @unique
  namaKap           String
  namaKlien         String
  periodeStart      String
  periodeEnd        String
  noLai             String
  tglLai            String
  apPenanggungJawab String
  opini             String
  totalAset         String
  labaRugiBersih    String
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}
```

### Admin
```prisma
model Admin {
  id        String   @id @default(uuid())
  username  String   @unique
  password  String   # Hashed
  email     String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## 🔐 Environment Variables

File `.env` berisi:

```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"

# Admin credentials (for seeding)
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="admin123"
ADMIN_EMAIL="admin@kemenkeu.go.id"
```

⚠️ **Penting**: Ganti `NEXTAUTH_SECRET` dan password admin untuk production!

## 📝 Usage Guide

### Menambah LAI Record Baru

1. Login ke admin dashboard di `/admin/login`
2. Klik tombol "Tambah Record Baru"
3. Isi semua field yang diperlukan
4. Klik "Simpan"
5. Record akan muncul di tabel dengan kode verifikasi unik

### Membuat QR Code

1. Di admin dashboard, klik icon 📱 pada record yang diinginkan
2. QR code akan di-generate otomatis
3. Klik "Download QR Code" atau "Copy URL"

### Verifikasi LAI

1. Scan QR code atau buka URL verifikasi
2. Halaman akan menampilkan detail LAI dalam format resmi Kemenkeu
3. Data ditampilkan dengan disclaimer dan contact information

## 🚢 Production Deployment

### Build untuk Production

```bash
npm run build
npm start
```

### Environment Variables untuk Production

1. Set `NEXTAUTH_SECRET` dengan value yang kuat (gunakan: `openssl rand -base64 32`)
2. Update `NEXTAUTH_URL` dengan domain production
3. Ganti password admin default
4. Untuk production, consider menggunakan PostgreSQL instead of SQLite

### Deploy ke Vercel

```bash
# Push ke GitHub
git push origin main

# Import di Vercel Dashboard
# Set environment variables
# Deploy
```

## 🛡️ Security Notes

- Passwords di-hash menggunakan bcryptjs (10 rounds)
- Admin sessions menggunakan httpOnly cookies
- CSRF protection via SameSite cookies
- Input validation pada semua forms
- Authenticated routes protected dengan session check

## 📚 Prisma Commands

```bash
# Create migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Open Prisma Studio (DB GUI)
npx prisma studio

# Generate Prisma Client
npx prisma generate
```

## 🐛 Troubleshooting

**Database tidak terbuat?**
```bash
npx prisma migrate dev --name init
```

**Prisma Client error?**
```bash
npx prisma generate
```

**Admin tidak bisa login?**
```bash
npx tsx prisma/seed.ts
```

**Port 3000 sudah digunakan?**
```bash
npm run dev -- -p 3001
```

## 📞 Contact & Support

Untuk pertanyaan atau issue:
- Email: kemenkeu.prime@kemenkeu.go.id
- Phone: (021) 3505112

## 📄 License

Aplikasi ini dibuat untuk Kementerian Keuangan Republik Indonesia.

---

**Dibuat dengan ❤️ menggunakan Next.js**
