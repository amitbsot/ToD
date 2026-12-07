# AMIT BEN SHABBAT — Personal Brand & Digital Creative Studio

אתר תדמית אישי וסטודיו דיגיטלי מודולרי ב-**React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide Icons**, עם תמיכה מלאה ב-RTL, שפת עיצוב **Premium Light Digital Studio**, ונכסים גרפיים מוכנים בפורמטי **WebP + JPEG**.

---

## הרצה מקומית (Local Setup)

```bash
npm install
npm run dev
```

האתר יעלה מקומית (לרוב בכתובת `http://localhost:5173`).

לבניית גרסת Production:

```bash
npm run build
npm run preview
```

---

## התאמת תוכן, פרטים ושליחת טפסים

כל הטקסטים, הפרויקטים, השירותים, הכלים (Toolkit), ציר הזמן המקצועי ופרטי הקשר מרוכזים בקובץ אחד:

`src/data/siteContent.ts`

1. **עדכון פרטי קשר:** ערכו את `SITE_CONFIG.contact` (`email`, `whatsappNumber`, `socials`).
2. **הפעלת שליחת טופס ישירה ללא שרת (Web3Forms):**
   - הירשמו בחינם ב-[web3forms.com](https://web3forms.com/) וקבלו `Access Key`.
   - הדביקו אותו בשדה `web3formsAccessKey` בתוך `src/data/siteContent.ts`.
   - כל עוד המפתח לא הוחלף, הטופס מפעיל Fallback אוטומטי דרך `mailto:`.
3. **הוספה/עריכה של פרויקטים וכלים:** עדכנו את מערכי `PROJECTS`, `TOOLKIT_GROUPS` ו-`CAREER_JOURNEY` ללא צורך בשינוי קוד הרכיבים.

---

## פריסה לאוויר (Deployment)

### Vercel (מומלץ)
1. העלו את התיקייה לריפוזיטורי ב-GitHub.
2. חברו את הריפוזיטורי ב-Vercel.
3. הגדרות ברירת המחדל מזוהות אוטומטית:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. עדכנו את הדומיין האמיתי ב-`public/robots.txt` וב-`public/sitemap.xml`.

---

## מבנה הרכיבים

- `Header.tsx` — ניווט עליון זכוכיתי + תפריט מובייל
- `Hero.tsx` — אזור פתיחה עם תמונת תדמית, אפקט Parallax עדין וכרטיסיות צפות
- `ProjectGallery.tsx` + `ProjectCard.tsx` + `CaseStudy.tsx` — גלריית Bento מסוננת ומודאל Case Study ב-6 שלבים
- `Services.tsx` + `ServiceCard.tsx` + `ServiceVisuals.tsx` — 3 תחומי פעילות עם המחשות ייעודיות (Web Mockup, Operations Dashboard, AI Workflow)
- `FeaturedCaseStudy.tsx` — תצוגת עומק רחבה לפרויקט מוביל
- `ProcessTimeline.tsx` — ציר תהליך עבודה אינטראקטיבי ב-4 שלבים
- `Toolkit.tsx` — ארגז כלים מחולק לקטגוריות עם לשוניות
- `About.tsx` — אזור אודות א-סימטרי עם תמונת פורטרט ותמונת סביבת עבודה
- `CareerTimeline.tsx` — ציר דרך מקצועית גמיש לעדכון
- `Advantages.tsx` — 5 יתרונות בטיפוגרפיה ממוספרת
- `FAQ.tsx` — אקורדיון שאלות נפוצות
- `Contact.tsx` — מכוון פרויקטים אינטראקטיבי + טופס פעיל + WhatsApp + אימייל
- `Footer.tsx` — פוטר נקי עם ניווט מהיר
