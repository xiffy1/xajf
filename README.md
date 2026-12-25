# Rostislav Hrubý — Osobní portfolio (v2)

Moderní osobní portfolio zaměřené na vizuální kvalitu, plynulý motion design a nejmodernější frontendový stack.

- **Živý web:** https://xiffy1.github.io/xajf/
- **Stack:** React 19 · TypeScript · Vite 6 · Tailwind CSS v4 · Motion · Lucide React · GitHub Actions CI/CD

## Hlavní prvky

- **Vizuální architektura & hloubka:** Skleněné karty se specular okraji, kurzorové spotlight osvětlení (`useMotionTemplate`), jemná filmová textura a přepínatelná barevná akcentová schémata (*Violet*, *Cyan*, *Emerald*, *Amber*) + tmavý / světlý režim.
- **Interaktivní 12-sloupcový Bento Grid:** Živý UI playground uvnitř karty, animovaný radar s živým pražským časem, přehled stacku a vizualizace spring fyziky.
- **Vizuální ukázky projektů:** Katalog s filtrováním podle kategorií, ručně stavěnými interaktivními UI mockupy přímo v kartách a detailním modalem případové studie.
- **Příkazová paleta (`Ctrl+K` / `⌘K`):** Okamžitá navigace, kopírování e-mailu a přepínání barevných akcentů i motivu.

## Jak upravit vlastní obsah

Všechny texty, projekty, zkušenosti, stack a kontakty najdeš přehledně v jednom typovaném souboru:

- [`src/data/portfolio.ts`](./src/data/portfolio.ts)

Po jakékoli úpravě a uložení změny do větve `main` (klidně přímo v prohlížeči na GitHubu) se automaticky spustí workflow **GitHub Actions** (`.github/workflows/deploy.yml`), který projekt sestaví přes Vite a nasadí na GitHub Pages.

## Lokální vývoj

```bash
npm install
npm run dev
```
