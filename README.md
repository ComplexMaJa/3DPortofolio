<img width="1903" height="1062" alt="image" src="https://github.com/user-attachments/assets/4ba5237c-7018-45b6-9451-ec04f16f2949" />




 ## 🎨 3D Portfolio

![TypeScript](https://img.shields.io/badge/TypeScript-96.9%25-3178C6?style=flat-square&logo=typescript)
![React](https://img.shields.io/badge/React%2019-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite%207-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT%20%2B%20Attribution-blue?style=flat-square)

> ✨ A stunning, high-performance 3D portfolio built with **React**, **TypeScript**, and **Vite**.

---

## 🚀 Quick Start

### Prerequisites
- **pnpm** (recommended) or npm
- Node.js 18+

### Installation & Development

```bash
# Install dependencies
pnpm install

# Start development server 
pnpm run dev

# Open http://localhost:5173 in your browser
```

### Build for Production

```bash
pnpm build
```

---

## ✨ Features

- 🎯 **High Performance** – Optimized bundle size, fast HMR with SWC
- ⚡ **Modern Stack** – React 19, TypeScript, Vite 7 with SWC plugin
- 🎨 **Tailwind CSS** – Beautiful, utility-first styling
- 🔍 **Type-Safe** – Strict TypeScript configuration
- 📦 **Optimized Assets** – Efficient texture and media handling

---

## 📁 Project Structure

```
├── src/
│   ├── main.tsx              # Entry point
│   ├── App.tsx               # Main app component
│   ├── index.css             # Global styles
│   ├── components/           # Reusable React components
│   └── assets/               # SVGs, images, and media
├── index.html                # Vite entry HTML
├── vite.config.ts            # Vite configuration
├── tsconfig.app.json         # TypeScript app config
└── package.json              # Project dependencies & scripts
```

---

## 🎯 Development Workflow

### Adding a New Component

1. Create your component in `src/components/MyComponent.tsx`:
   ```typescript
   export default function MyComponent() {
     return <div>Hello World</div>;
   }
   ```

2. Import and use it in `src/App.tsx`

3. Run `pnpm dev` to see changes with HMR

### Using Tailwind CSS

Tailwind is already configured. Just use utility classes in your JSX:

```tsx
<div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
  {/* Your content */}
</div>
```

---

## ⚙️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 7 + SWC (Fast Refresh)
- **Styling**: Tailwind CSS + PostCSS
- **Linting**: ESLint with TypeScript support
- **Package Manager**: pnpm (`pnpm-lock.yaml`)

---

## 🎮 Performance Tips

✅ **Before submitting changes:**
- Run `pnpm build` to keep bundles lean
- Run `pnpm lint` to ensure code quality
- Test on mobile or throttled networks via DevTools
- Verify smooth 3D rendering on slower hardware

---

## 📝 Key Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite build configuration with SWC plugin |
| `tsconfig.app.json` | Strict TypeScript settings |
| `tailwind.config.js` | Tailwind CSS theme & utilities |
| `eslint.config.js` | Linting rules |

---

## 🤝 Contributing

I welcome contributions! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License & Attribution

Licensed under a **modified MIT License with mandatory attribution** — see [LICENSE](./LICENSE).

You are free to copy, fork, and modify the source code, **as long as you explicitly credit both places**:

1. **Your repository** (e.g. `README.md`): state that it is forked from [`ComplexMaJa/3DPortofolio`](https://github.com/ComplexMaJa/3DPortofolio).
2. **Your deployed website** (e.g. footer or credits section): display a visible link stating it is forked from [`maja.web.id`](https://maja.web.id).

```markdown
Forked from [MaJa.dev](https://maja.web.id) ([ComplexMaJa/3DPortofolio](https://github.com/ComplexMaJa/3DPortofolio))
```

Personal assets, certificates, and branding are excluded from reuse.

---

## 🌟 Show Your Support

Currently very W.I.P so expect alot more in the future!, consider ⭐'ing the repo if you found it useful :D 

<div align="center">
<img width="220" height="220" alt="image" src="https://media.tenor.com/xVZpEi-lU6kAAAAM/kasane-teto-teto-kasane.gif" />
</div>


