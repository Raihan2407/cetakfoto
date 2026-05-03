# 🚀 Panduan Deploy CetakFotoYuuu ke Vercel

## Metode 1: Deploy Langsung dari Figma Make (Tercepat)

### Langkah 1: Export Project
1. Di Figma Make, klik tombol **Export** atau **Download**
2. Pilih format **Source Code** atau **React Project**
3. Download file ZIP project

### Langkah 2: Persiapan Lokal
```bash
# Extract file ZIP
# Buka terminal/command prompt di folder project

# Install dependencies
npm install
# atau
pnpm install

# Test di lokal
npm run dev
```

### Langkah 3: Push ke GitHub
```bash
# Initialize Git (jika belum)
git init

# Add semua file
git add .

# Commit
git commit -m "Initial commit: CetakFotoYuuu website"

# Buat repository di GitHub (https://github.com/new)
# Lalu connect:
git remote add origin https://github.com/USERNAME/cetakfotoyuuu.git
git branch -M main
git push -u origin main
```

### Langkah 4: Deploy ke Vercel

#### Via Vercel Dashboard (Paling Mudah):
1. Buka [vercel.com](https://vercel.com)
2. Klik **Sign Up** atau **Login** (bisa pakai GitHub)
3. Klik **Add New Project**
4. Import repository GitHub Anda
5. Vercel akan auto-detect settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build` atau `pnpm build`
   - **Output Directory**: `dist`
6. Klik **Deploy**
7. Tunggu 1-2 menit - selesai! 🎉

#### Via Vercel CLI (Alternatif):
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Untuk production
vercel --prod
```

---

## Metode 2: Manual Setup (Jika Export Tidak Tersedia)

### Langkah 1: Buat Project React Baru

```bash
# Buat project baru dengan Vite
npm create vite@latest cetakfotoyuuu -- --template react-ts

cd cetakfotoyuuu

# Install dependencies yang dibutuhkan
npm install lucide-react motion
npm install -D tailwindcss@next @tailwindcss/vite postcss autoprefixer
npm install @radix-ui/react-accordion @radix-ui/react-slot
npm install class-variance-authority clsx tailwind-merge
```

### Langkah 2: Copy File-file Penting

Copy dari Figma Make project ke project baru:
- `src/app/App.tsx` → `src/App.tsx`
- `src/app/components/**` → `src/components/**`
- `src/styles/**` → `src/styles/**`
- `postcss.config.mjs`
- `package.json` (sesuaikan dependencies)

### Langkah 3: Setup Tailwind CSS v4

**vite.config.ts:**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**src/main.tsx:**
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/tailwind.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### Langkah 4: Push ke GitHub & Deploy
(Sama seperti Metode 1, Langkah 3-4)

---

## 🔧 Troubleshooting

### Error: "Module not found"
```bash
# Install ulang dependencies
rm -rf node_modules package-lock.json
npm install
```

### Build Error di Vercel
Pastikan di `package.json`:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Tailwind CSS Tidak Muncul
Pastikan di `src/styles/tailwind.css`:
```css
@import "tailwindcss";
@import "./theme.css";
@import "./fonts.css";
```

---

## 📱 Custom Domain (Opsional)

Setelah deploy sukses:
1. Buka project di Vercel Dashboard
2. Settings → Domains
3. Tambah domain Anda (contoh: `cetakfotoyuuu.com`)
4. Update DNS settings di provider domain Anda
5. Tunggu propagasi DNS (5-48 jam)

---

## ✅ Checklist Sebelum Deploy

- [ ] Semua gambar sudah diupload atau pakai placeholder
- [ ] Link WhatsApp sudah diganti dengan nomor asli
- [ ] Email & kontak info sudah benar
- [ ] Test di browser lokal (`npm run dev`)
- [ ] Build berhasil lokal (`npm run build`)
- [ ] Repository GitHub sudah public atau Vercel punya akses

---

## 🎯 Hasil Akhir

Website Anda akan live di:
- **Free domain**: `cetakfotoyuuu.vercel.app`
- **Custom domain**: `www.cetakfotoyuuu.com` (jika sudah setup)

**Deployment otomatis**: Setiap kali push ke GitHub, Vercel auto-deploy! 🚀

---

## 💡 Tips Pro

1. **Environment Variables**: Untuk API keys, gunakan Vercel Environment Variables
2. **Analytics**: Enable Vercel Analytics untuk tracking pengunjung
3. **Performance**: Vercel otomatis optimize gambar dan performance
4. **SSL**: HTTPS otomatis terinstall (gratis!)

---

**Butuh bantuan?** Reply dengan error message yang Anda dapat dan saya akan bantu troubleshoot! 💪
