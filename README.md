# Portfolio Projektów (Astro + Tailwind CSS)

Twoja osobista baza projektów. Każdy projekt to osobny plik Markdown w katalogu `src/content/projects/`.

## Uruchomienie lokalnie

```bash
npm install
npm run dev
```

Strona będzie dostępna pod adresem `http://localhost:4321`.

## Dodawanie nowego projektu

1. Utwórz plik `.md` w folderze `src/content/projects/` (np. `moj-nowy-projekt.md`).
2. Wklej nagłówek (Frontmatter):

```markdown
---
title: "Tytuł Projektu"
description: "Krótki opis (1-2 zdania) wyświetlany na karcie."
tags: ["Python", "Docker", "React"]
githubUrl: "https://github.com/twoj-nick/projekt"
liveUrl: "https://demo.twojadomena.pl"
featured: true
order: 1
year: "2026"
status: "ukończony"
---
```

## Darmowy Hosting (Vercel / Cloudflare Pages)

1. Wrzuć ten folder jako repozytorium na GitHuba.
2. Zaloguj się na [Vercel](https://vercel.com) lub [Cloudflare Pages](https://pages.cloudflare.com) przez konto GitHub.
3. Wybierz swoje repozytorium — framework **Astro** zostanie wykryty automatycznie (`npm run build`, katalog wyjściowy `dist`).
