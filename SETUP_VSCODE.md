# 💻 Panduan Setup CetakFotoYuuu di VS Code

## 🎯 Langkah Lengkap Pindah ke VS Code

### Metode 1: Download Semua File dari Figma Make

#### Step 1: Download Project
1. **Di Figma Make**, cari tombol **Download** atau **Export**
2. Pilih **Download Source Code** atau **Export Project**
3. Save file ZIP ke komputer Anda
4. Extract ZIP file ke folder pilihan (misal: `D:/Projects/cetakfotoyuuu`)

#### Step 2: Buka di VS Code
```bash
# Buka VS Code
# Pilih: File → Open Folder
# Atau via terminal:
cd D:/Projects/cetakfotoyuuu
code .
```

#### Step 3: Install Dependencies
Di VS Code, buka **Terminal** (`Ctrl + ~` atau View → Terminal):

```bash
# Install semua dependencies
npm install
# atau jika pakai pnpm:
pnpm install

# Tunggu sampai selesai (1-2 menit)
```

#### Step 4: Jalankan Development Server
```bash
npm run dev
# atau
pnpm dev
```

Buka browser: `http://localhost:5173` 🎉

---

### Metode 2: Copy Manual File by File (Jika Download Tidak Tersedia)

#### Step 1: Buat Project React Baru

```bash
# Buka terminal/command prompt
# Pilih folder tempat project (misal: D:/Projects)
cd D:/Projects

# Buat project baru dengan Vite
npm create vite@latest cetakfotoyuuu -- --template react-ts

cd cetakfotoyuuu
```

#### Step 2: Install Dependencies

```bash
# Install dependencies dasar
npm install

# Install UI libraries
npm install lucide-react motion
npm install @radix-ui/react-accordion @radix-ui/react-slot
npm install class-variance-authority clsx tailwind-merge

# Install Tailwind CSS v4
npm install -D tailwindcss@next @tailwindcss/vite postcss autoprefixer
```

#### Step 3: Buka di VS Code
```bash
code .
```

#### Step 4: Copy File-file Penting

**Dari Figma Make, copy isi file-file ini:**

##### 📄 `src/App.tsx`
Ganti isi file `src/App.tsx` dengan kode lengkap dari Figma Make.

##### 📄 `src/styles/theme.css`
Buat folder `src/styles/` lalu buat file `theme.css`

##### 📄 `src/styles/fonts.css`
Buat file `fonts.css` di folder `src/styles/`

##### 📄 `src/styles/tailwind.css`
Buat file `tailwind.css`:
```css
@import "tailwindcss";
@import "./theme.css";
@import "./fonts.css";
```

##### 📄 `src/styles/index.css`
Buat file `index.css` (jika diperlukan)

##### 📁 `src/components/`
Copy seluruh folder `components/` dari Figma Make

##### 📄 `vite.config.ts`
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

##### 📄 `postcss.config.mjs`
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

##### 📄 `src/main.tsx`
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

##### 📄 `tsconfig.json`
Tambahkan di `compilerOptions`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

#### Step 5: Jalankan Project
```bash
npm run dev
```

---

## 📦 Struktur File Akhir

```
cetakfotoyuuu/
├── node_modules/
├── public/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── components/
│   │       ├── ui/
│   │       │   ├── accordion.tsx
│   │       │   ├── button.tsx
│   │       │   ├── card.tsx
│   │       │   ├── input.tsx
│   │       │   └── badge.tsx
│   │       └── figma/
│   │           └── ImageWithFallback.tsx
│   ├── styles/
│   │   ├── fonts.css
│   │   ├── tailwind.css
│   │   ├── theme.css
│   │   └── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

---

## 🔧 VS Code Extensions (Recommended)

Install extensions ini untuk pengalaman development terbaik:

1. **ES7+ React/Redux/React-Native snippets** - Shortcuts React
2. **Tailwind CSS IntelliSense** - Autocomplete Tailwind
3. **Prettier - Code formatter** - Auto format code
4. **ESLint** - Code quality
5. **Auto Rename Tag** - Rename HTML tags otomatis
6. **GitLens** - Git visualization

Install via:
- `Ctrl + Shift + X` → Search extension → Install

---

## ⚙️ VS Code Settings (Optional)

Buat file `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cn\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'lucide-react'"
```bash
npm install lucide-react
```

### Error: "Cannot find module '@/components/ui/button'"
Pastikan `vite.config.ts` sudah ada alias `@` dan path sudah benar.

### Tailwind CSS tidak muncul
1. Cek `src/main.tsx` import `./styles/tailwind.css`
2. Cek `vite.config.ts` ada plugin `tailwindcss`
3. Restart dev server: `Ctrl + C` lalu `npm run dev`

### Port 5173 sudah dipakai
```bash
# Ganti port
npm run dev -- --port 3000
```

---

## 🚀 Quick Commands di VS Code

| Shortcut | Fungsi |
|----------|--------|
| `Ctrl + ~` | Buka Terminal |
| `Ctrl + P` | Quick file search |
| `Ctrl + Shift + F` | Search in files |
| `Ctrl + B` | Toggle sidebar |
| `Alt + Shift + F` | Format document |
| `Ctrl + /` | Comment/uncomment |
| `Ctrl + D` | Select next occurrence |

---

## ✅ Checklist Setup Sukses

- [ ] VS Code terinstall
- [ ] Node.js terinstall (cek: `node -v`)
- [ ] Project dibuka di VS Code
- [ ] Dependencies terinstall (`npm install` sukses)
- [ ] Dev server running (`npm run dev`)
- [ ] Website buka di browser (localhost:5173)
- [ ] Tailwind CSS styling muncul
- [ ] Tidak ada error di console

---

## 📝 Next Steps Setelah Setup

1. **Customize konten** (nomor WA, email, alamat)
2. **Tambah gambar produk** ke `public/images/`
3. **Test responsiveness** (resize browser)
4. **Setup Git**: `git init` → commit → push
5. **Deploy ke Vercel** (lihat DEPLOYMENT_GUIDE.md)

---

**Stuck? Error?** 
Kirim screenshot error message-nya, saya bantu troubleshoot! 💪
