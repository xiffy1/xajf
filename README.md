# Rostislav Hrubý — Network & Cybersecurity Portfolio

Moderní osobní portfolio zaměřené na **síťovou architekturu a kybernetickou bezpečnost**, postavené na nejmodernějším frontendovém stacku s automatickým nasazováním na **GitHub Pages**.

- **Živý web:** https://xiffy1.github.io/xajf/
- **Stack:** React 19 · TypeScript · Vite 6 · Tailwind CSS v4 · Motion · Lucide React · GitHub Actions CI/CD

## Hlavní prvky rozhraní

- **Interaktivní NetSec Bento Grid:** Živá SecOps & Firewall konzole (`Firewall` / `Topologie` / `Pravidla`), NOC/SOC uzel s živým pražským časem (`PRG · CET`), technologický arzenál a vizualizace L3–L7 filtrace provozu.
- **Katalog síťových & bezpečnostních projektů:** Filtrovatelné případové studie (`Síťová architektura`, `Kyberbezpečnost`, `Automatizace & SecOps`) s vlastními vizuálními mockupy (Zero Trust topologie, SIEM telemetrie, CIS audit, Ansible NetDevOps) a detailním modalem.
- **Vizuální hloubka & `Ctrl+K` paleta:** Kurzorové spotlight karty, přepínatelné barevné akcenty (*Cyber Cyan*, *Emerald SOC*, *Violet Nebula*, *Amber Threat*), tmavý / světlý režim a okamžitá klávesová navigace.

## Jak upravit vlastní obsah

Veškeré texty, projekty, zkušenosti, technologie a kontakty najdeš v jednom typovaném souboru:

- [`src/data/portfolio.ts`](./src/data/portfolio.ts)

Po úpravě a uložení změny do větve `main` (klidně přímo na GitHubu) se automaticky spustí workflow **GitHub Actions** (`.github/workflows/deploy.yml`), který projekt sestaví a nasadí na GitHub Pages.
