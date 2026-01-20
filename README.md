# IPI Akademija - Projekat: Personal Life Dashboard

Ovo je moj projekat za IPI Akademiju.
Aplikacija služi kao lični dashboard gdje studenti mogu pratiti svoje obaveze, navike i zabaviti se.

## Šta aplikacija radi?

Aplikacija ima dva dijela:
1. **Javni dio**: Tu se mogu vidjeti osnovne informacije o kursevima, raspored i kontakt.
2. **Privatni dio (nakon logina)**: Kada se korisnik prijavi, dobija pristup "Student Fun Zone" i "My Trackers".

### Glavne mogućnosti:
*   **Login/Register**: Jednostavna prijava i registracija korisnika.
*   **My Trackers**: Dio za praćenje raznih aktivnosti. Imamo 8 trackera:
    *   Water Tracker (za unos vode)
    *   Sleep Tracker (za spavanje)
    *   Habit Tracker (za navike)
    *   I ostali (Meal, Study, Pixel, Calendar, Task)...
*   **Student Fun Zone**: Padajući meni sa igrama i alatima:
    *   **Bingo**: Jednostavna igra.
    *   **Kviz**: Kviz znanja sa 5 pitanja.
    *   **Kanban Board**: Za organizaciju zadataka (To Do, In Progress, Done).
    *   **Vision Board**: Za lijepljenje slika i bilješki.
    *   **Whiteboard**: Za crtanje.

## Kako pokrenuti projekat?

Potrebno je imati instaliran Node.js.

1. Prvo instaliraj sve biblioteke:
   ```bash
   npm install
   ```

2. Zatim pokreni aplikaciju:
   ```bash
   npm start
   ```

Aplikacija će se otvoriti na adresi `http://localhost:4200/`.

