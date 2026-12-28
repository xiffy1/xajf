# Rostislav Hrubý — macOS CMD NetSec Portfolio (`xiffy1/xajf`)

Osobní portfolio pro oblast **síťové architektury a kybernetické bezpečnosti**, navržené jako obří interaktivní **macOS Terminál (`Terminal.app`) a Apple Ecosystem Command Center**.

- **Živý web:** https://xiffy1.github.io/xajf/
- **Stack:** React 19 · TypeScript 5.7 · Vite 6 · Tailwind CSS v4 · Motion · Lucide React · GitHub Actions Pages

## Hlavní funkce
- **Obří interaktivní macOS Terminál (`zsh`)**: funkční příkazový řádek s historií (`↑`/`↓`), doplňováním (`Tab`), `Ctrl+L` a rychlými klikacími příkazy (`help`, `whoami`, `projects`, `skills`, `topology`, `ping 1.1.1.1`, `traceroute`, `wg show`, `nmap --audit`, `bgp summary`, `experience`, `contact`, `theme`, `clear`).
- **Apple ekosystém & 4 profily vzhledu**: přepínání profilů **Sequoia Glass**, **Cupertino Frost (Light)**, **Homebrew Pro** a **Oceanic NOC**, horní macOS Menu Bar, funkční semafory okna (reset / minimalizace / fullscreen zoom), plovoucí Dock a vyhledávání **Spotlight (`⌘K` / `Ctrl+K`)**.
- **5 karet v okně Terminálu**: `zsh — terminál`, `netmap — topologie` (interaktivní Zero Trust mapa + přepínače mTLS/IDS/DDoS), `~/cases — projekty` (rozštěpený náhled případových studií a konfigurací), `sysinfo — arzenál & praxe`, `ssh/mail — kontakt`.

## Kde upravovat obsah
Veškeré osobní údaje, e-mail, síťové uzly, dovednosti, projekty a praxi najdete přehledně v souboru `src/data/portfolio.ts`.

## Lokální vývoj a publikace
```bash
npm install
npm run dev      # lokální náhled na http://localhost:5173/xajf/
npm run build    # TypeScript kontrola + produkční build do dist/
```

Každý push do větve `main` automaticky spustí workflow `.github/workflows/deploy.yml` a nasadí novou verzi na GitHub Pages.
