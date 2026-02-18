# LightningX

Ett React-projekt byggt med Vite och TypeScript.

## Kom igång

### Förutsättningar

- [Node.js](https://nodejs.org/) (version 18 eller senare)
- npm (följer med Node.js)

### Installation

```bash
npm install
```

### Utvecklingsserver

```bash
npm run dev
```

Öppna [http://localhost:5173](http://localhost:5173) i webbläsaren.

### Bygg för produktion

```bash
npm run build
```

### Förhandsgranska produktion

```bash
npm run preview
```

## Projektstruktur

```
LightningX/
├── public/          # Statiska filer
├── src/
│   ├── assets/      # Bilder och andra tillgångar
│   ├── App.tsx      # Huvudkomponent
│   ├── App.css
│   ├── main.tsx     # Applikationsingång
│   ├── index.css    # Globala stilar
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Tekniker

- **React 18** – UI-bibliotek
- **Vite 5** – Byggverktyg och dev-server
- **TypeScript** – Typat JavaScript
