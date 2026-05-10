This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## Exercici 1 – Pràctica S13

### On és?

La pràctica es troba dins d'aquest mateix repositori, sota el prefix de rutes `/practica/`:

| Ruta | Descripció |
|---|---|
| `/practica` | Pàgina d'inici de la secció pràctica |
| `/practica/partidos` | Llistat de partits històrics de futbol |
| `/practica/partidos/[slug]` | Pàgina de detall de cada partit |

### Tema

**Partits històrics del futbol** – una col·lecció de partits llegendaris amb descripció detallada de cada trobada. Els continguts i el domini són completament originals i independents del blog de classe (mosquits).

### Estructura de fitxers rellevant

```
src/
├── lib/
│   ├── blog.js          # Dades del blog de classe (mosquits)
│   └── partidos.js      # Dades de la pràctica (partits de futbol)
└── app/
    ├── blog/            # Blog de classe (S13 original)
    │   ├── page.js
    │   └── [slug]/page.js
    └── practica/        # Exercici 1 – pràctica S13
        ├── layout.js
        ├── page.js
        └── partidos/
            ├── page.js
            └── [slug]/page.js
```

### Com executar-lo

```bash
npm install
npm run dev
```

Navega a [http://localhost:3000/practica](http://localhost:3000/practica) o fes clic a l'enllaç **Práctica** del navbar.

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
