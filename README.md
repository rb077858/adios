# אדיוס (Adios) · אתר

דפי האינטרנט של אפליקציית אדיוס (חוסם הפרסומות לאנדרואיד; הקוד של האפליקציה במאגר `android-apps`, בתיקייה `adios`).
האתר סטטי ועולה ב‑GitHub Pages: מה שנכנס ל‑`main` עולה לאתר.

| קובץ | כתובת | מה זה |
|---|---|---|
| `index.html`, `login.js` | [reembir.com/adios](https://reembir.com/adios/) | כניסה עם Google. האפליקציה פותחת את הדף עם `?s=` ומקבלת את הכניסה בחזרה בקישור `adios://auth` |
| `admin/` | [reembir.com/adios/admin](https://reembir.com/adios/admin/) | ניהול, רק לחשבון המנהל: אישור, חסימה ומחיקה של משתמשים, אישור מייל מראש וקודי הצטרפות |
| `fb.js` | | החיבור ל‑Firebase (פרויקט `reembir-5`) |

## בשרת
- `ad_users/{uid}`: חשבון Google שנכנס לאפליקציה. `status`: `pending` / `approved` / `blocked`.
- `ad_codes/{code}`: קוד הצטרפות (`active`, `max`, `uses`, `label`).
- `ad_invites/{email}`: מייל שאושר מראש.

כללי האבטחה שלהם נמצאים בקובץ הכללים היחיד של הפרויקט, `firestore.rules` במאגר `5`, כי לפרויקט Firebase יש רק קובץ כללים אחד.
