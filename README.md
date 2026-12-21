# Tutoring Apps — אפליקציות לימודיות אינטראקטיביות

פלטפורמת **React + TypeScript + Vite** לאחסון והרצה של אפליקציות לימודיות אינטראקטיביות במתמטיקה ובאנגלית, מחולקת לפי כיתות, שאלוני בגרות ונושאים — מותאמת לפריסה אוטומטית ב-**Vercel**.

## הרצה מקומית

```bash
npm install
npm run dev
```

## בנייה לפרודקשן

```bash
npm run build
```

## הוספת אפליקציה חדשה

### אפשרות א': אפליקציית HTML עצמאית
1. הוסיפו את קובץ ה-HTML לתיקייה `public/` (למשל `public/my_app.html`).
2. רשמו אותה ב-`APPS_REGISTRY` בקובץ `src/data/catalog.ts` עם `kind: 'html'`.
3. הוסיפו את ה-`id` שלה למערך `appIds` תחת הנושא המתאים ב-`GRADE_PAGES`.

### אפשרות ב': אפליקציית React + TypeScript
1. צרו קומפוננטה חדשה תחת `src/apps/`.
2. רשמו אותה ב-`APPS_REGISTRY` בקובץ `src/data/catalog.ts` עם `kind: 'react'` והעבירו את הקומפוננטה ב-`component`.
3. קשרו את ה-`id` שלה תחת הנושא המתאים ב-`GRADE_PAGES`.

## פריסה ב-Vercel

הפרויקט כולל `vercel.json` מוכן עם SPA rewrites כך שכל נתיב (`/grade/*`, `/app/*`) וכל קובץ HTML ישיר ב-`public/` עובדים מיד ללא קונפיגורציה נוספת.
