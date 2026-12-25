# Rostislav Hrubý — Osobní portfolio

Minimalistické, moderní a extrémně rychlé osobní portfolio nasazené na **GitHub Pages**.

- **Živý web:** https://xiffy1.github.io/xajf/
- **Architektura:** Jeden statický dokument `index.html` + `.nojekyll` (0 externích závislostí, 0 externích fontů, okamžité vykreslení).

## Hlavní prvky rozhraní

- **Maximální výkon:** Jediný HTTP požadavek (~6 KB po kompresi), nulové blokující skripty i styly a nulový posun layoutu (CLS 0.00).
- **Rychlá příkazová paleta (`Ctrl+K` / `⌘K`):** Okamžitá navigace a akce přímo z klávesnice.
- **Tmavý a světlý režim (`T`):** Automatická detekce systémového motivu bez probliknutí a ruční přepínač.
- **Přístupnost (WCAG AAA):** Sémantické HTML5, vysoký kontrast a plná ovladatelnost z klávesnice.

## Jak si obsah upravit podle sebe

Veškerý obsah je přehledně označen komentáři `<!-- UPRAV: ... -->` přímo v souboru [`index.html`](./index.html):

1. **Úvod a bio** — text představení, zaměření a stav dostupnosti.
2. **Vybrané projekty** — názvy, popisy, roky, technologie a odkazy.
3. **Zkušenosti a technologie** — časová osa a seznam dovedností.
4. **Kontakt** — vlastní e-mailová adresa (`rostislav.hruby@email.cz` ve všech výskytech včetně `mailto:` a `data-copy`) a sociální odkazy.

Po uložení změn (**Commit changes**) do větve `main` se web na GitHub Pages automaticky aktualizuje během několika desítek sekund.
