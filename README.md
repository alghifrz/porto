# Feby Portfolio

Portfolio website untuk Feby Rasyada Zola - System Analyst & Business Digital Transformation Specialist.

## 🚀 Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: React Icons
- **Build Tool**: pnpm

## 📦 Setup & Installation

### Prerequisites

- Node.js 18+
- pnpm

### Installation

1. Clone repository ini:
```bash
git clone <repository-url>
cd feby-porto
```

2. Install dependencies:
```bash
pnpm install
```

3. Jalankan development server:
```bash
pnpm dev
```

4. Buka [http://localhost:3000](http://localhost:3000) di browser.

## 🏗️ Build & Production

### Build untuk production:
```bash
pnpm build
```

### Jalankan production build:
```bash
pnpm start
```

### Lint code:
```bash
pnpm lint
```

## 📁 Struktur Folder

```
feby-porto/
├── components/           # React components
│   ├── layout/          # Layout components (Nav, Footer, Shell)
│   ├── sections/        # Page sections (About, Projects, etc.)
│   └── icons/           # Icon components
├── lib/
│   └── site.ts          # Site data & configuration
├── pages/               # Next.js pages
│   ├── _app.tsx         # App wrapper
│   ├── _document.tsx    # Document wrapper
│   └── index.tsx        # Homepage
├── public/              # Static assets
│   ├── certification/   # Certificate images
│   ├── project/         # Project screenshots
│   └── *.jpg, *.png     # Other images
├── styles/
│   └── globals.css      # Global styles
├── package.json
├── tailwind.config.js
├── next.config.ts
└── tsconfig.json
```

## 📝 Cara Menambahkan Data

Semua data website disimpan di `lib/site.ts`. Edit file ini untuk menambah atau mengubah konten.

### Menambah Project

1. Buka `lib/site.ts`
2. Cari array `projects`
3. Tambahkan object baru dengan struktur:

```typescript
{
  title: "Nama Project",
  slug: "nama-project", // tanpa spasi, untuk URL
  description: "Deskripsi singkat project",
  detail: "Deskripsi lengkap project (opsional)",
  period: "Jan 2024",
  stack: ["React", "TypeScript", "Node.js"],
  links: {
    demo: "https://demo-url.com",
    repo: "https://github.com/username/repo"
  },
  photos: [
    "/project/nama-project/1.png",
    "/project/nama-project/2.png"
  ]
}
```

### Menambah Experience

1. Buka `lib/site.ts`
2. Cari array `experiences`
3. Tambahkan object baru:

```typescript
{
  period: "Jan 2024 — Present",
  periodBadge: "2024 — Present",
  title: "Job Title",
  org: "Company Name",
  location: "Location",
  bullets: [
    "Achievement 1",
    "Achievement 2"
  ],
  highlights: [
    "Key highlight 1",
    "Key highlight 2"
  ]
}
```

### Menambah Certification

1. Buka `lib/site.ts`
2. Cari array `certifications`
3. Tambahkan object baru:

```typescript
{
  title: "Certificate Name",
  detail: "Description",
  period: "Jan 2024",
  icon: "/certification/certificate.png"
}
```

## 📸 Cara Menempatkan Foto

### Foto Profil
- Letakkan di `public/poto.jpg` (atau sesuai `site.photoPath`)

### Foto Project
- Buat folder dengan nama slug project di `public/project/`
- Contoh: `public/project/tesProject/`
- Letakkan foto dengan nama `1.png`, `2.png`, `3.png`, dll.

```
public/
├── project/
│   └── tesProject/
│       ├── 1.png
│       ├── 2.png
│       └── 3.png
```

### Foto Certificate
- Letakkan di `public/certification/`
- Contoh: `public/certification/aws.png`

## 🎨 Customization

### Mengubah Tema Warna
- Edit Tailwind classes di components
- Warna utama menggunakan `neutral-950`, `neutral-600`, dll.

### Mengubah Layout
- Edit components di `components/sections/`
- Sesuaikan grid dan spacing

### Menambah Section Baru
1. Buat component baru di `components/sections/`
2. Import dan gunakan di `pages/index.tsx`
3. Tambahkan data di `lib/site.ts` jika diperlukan

## 🚀 Deployment

### Vercel (Recommended)
1. Push code ke GitHub
2. Connect ke Vercel
3. Deploy otomatis

### Manual Deploy
```bash
pnpm build
pnpm start
```

## 📄 License

This project is private and proprietary.

## 👤 Contact

Feby Rasyada Zola
- Email: feby.r.z08@gmail.com
- LinkedIn: [linkedin.com/in/febyrasyadazola](https://www.linkedin.com/in/febyrasyadazola)
- Portfolio: [bit.ly/Portfolio_Febyrz](https://bit.ly/Portfolio_Febyrz)
