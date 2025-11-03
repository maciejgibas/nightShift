# NewPrompt Night Shift — Edycja 1

Front-end projektu promującego nocną edycję warsztatów NewPrompt Night Shift. Motyw bazuje na neonowym, cyberpunkowym klimacie z animacjami GSAP i tłem canvas.

## Wymagania

- Nowoczesna przeglądarka obsługująca moduły ES, IntersectionObserver oraz canvas.
- Brak dodatkowych instalacji — projekt działa statycznie.

## Uruchomienie lokalne

1. Sklonuj lub pobierz repozytorium.
2. Otwórz plik `index.html` bezpośrednio w przeglądarce (dwuklik lub `File → Open`).

> **Tip:** Aby uniknąć ograniczeń CORS w bardziej restrykcyjnych przeglądarkach, możesz uruchomić prosty serwer, np. `python3 -m http.server 8000` i wejść na `http://localhost:8000`.

## Personalizacja

- **Adres formularza zgłoszeniowego:** w pliku `js/app.js` zamień wartość stałej `GOOGLE_FORMS_URL` na docelowy link do Google Forms.
- **Logo:** podmień plik `assets/logo.png` własną wersją (najlepiej z ciemnym tłem i przezroczystością). Utrzymaj rozsądny rozmiar (np. 512×512 px).
- **Ikony:** w katalogu `assets/icons/` możesz umieścić własne SVG i podlinkować je w HTML.

## Struktura katalogów

```
newprompt-nightshift/
├─ index.html
├─ styles/
│  └─ style.css
├─ js/
│  ├─ app.js
│  ├─ scroll-reveal.js
│  └─ bg-canvas.js
└─ assets/
   ├─ logo.png
   └─ icons/
```

## Publikacja na GitHub Pages

1. Utwórz nowe repozytorium i prześlij zawartość katalogu `newprompt-nightshift/`.
2. W ustawieniach repo wybierz **Pages** i wskaż gałąź (np. `main`) oraz katalog główny (`/`).
3. Po kilku minutach strona będzie dostępna pod adresem `https://twoja-nazwa.github.io/nazwa-repo/`.

## Technologie i funkcje

- Neonowy dark mode z wykorzystaniem custom properties, `clamp()` i `prefers-reduced-motion`.
- Sticky nawigacja z menu mobilnym oraz CTA kierujące do formularza.
- Canvasowe tło z efektem cząsteczek (pauzowane dla preferencji ograniczonego ruchu).
- GSAP (CDN) do animacji hero i parallaxu CTA.
- Scroll reveal na IntersectionObserver oraz akordeony FAQ oparte na `<details>`.

## Licencja

Projekt przeznaczony jako materiał startowy dla wydarzenia NewPrompt Night Shift. Przed dalszym udostępnianiem sprawdź wewnętrzne wytyczne marki.
