# Projekty

Osobní přehled projektů: odkazy, účty a termíny. Hesla sem nepatří, ta jsou ve správci hesel.

- `public/` je web, nasazuje se na Firebase Hosting (projekt `projekty-19efe`).
- Data jsou ve Firestore v `users/{uid}/projekty`, v repozitáři nejsou.
- Každá změna ve větvi `main` se nasadí sama (GitHub Actions, secret `FIREBASE_SERVICE_ACCOUNT`).
- Při změně zvyš `VER` a doplň `ZMENY` v `public/index.html` a zvyš `VERZE` v `public/sw.js`.
