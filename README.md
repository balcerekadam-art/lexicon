# LEXICON GENESIS 0.1
Kandydat do testów, nie publikacja dla studentów.
1. Rozpakuj ZIP. Zachowaj strukturę katalogów.
2. Do testu lokalnego na komputerze z Pythonem: otwórz terminal w rozpakowanym katalogu i wpisz `python3 -m http.server 8000`. Otwórz http://localhost:8000. Nie otwieraj index.html bezpośrednio z dysku.
3. GitHub Pages: po akceptacji treści umieść zawartość katalogu (nie sam ZIP) w repozytorium, Settings > Pages > Deploy from a branch > main > / (root). Na iPadzie otwórz adres Pages w Safari, Udostępnij > Dodaj do ekranu początkowego. Nie publikuj skryptów źródłowych.
4. Testy: `node tests/engine.test.mjs`. Test przeglądarkowy wymaga Playwright i Chromium oraz serwera na porcie 8765.
