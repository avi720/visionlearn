import type { AppEntry, CatalogSection, GradePageData } from '../types/catalog';

/**
 * מרכז האפליקציות האינטראקטיביות.
 * להוספת אפליקציית HTML חדשה:
 *   1. שימו את קובץ ה-HTML בתיקייה public/
 *   2. הוסיפו רשומה כאן ב-APPS_REGISTRY
 *   3. הוסיפו את ה-id שלה למערך appIds בנושא המתאים תחת GRADE_PAGES
 *
 * ניתן גם להוסיף אפליקציות React+TypeScript מקומיות עם kind: 'react'.
 */
export const APPS_REGISTRY: Record<string, AppEntry> = {
  'vertical-multiplication': {
    id: 'vertical-multiplication',
    kind: 'html',
    title: 'כפל במאונך',
    desc: 'מדריך ותרגול אינטראקטיבי של כפל במאונך שלב אחר שלב.',
    url: '/vertical_multiplication.html',
    subjectLabel: 'מתמטיקה · כיתות ה׳–ו׳',
    theme: 'math',
    previewKind: 'vertical-mult',
  },
  'triangle-similarity': {
    id: 'triangle-similarity',
    kind: 'html',
    title: 'דמיון משולשים – מדריך אינטראקטיבי ברור',
    desc: 'מעבדה חזותית למשפטי הדמיון (ז.ז, צ.ז.צ, צ.צ.צ), יחס דמיון, כתיבת הוכחה ובדיקה עצמית.',
    url: '/triangle_similarity.html',
    subjectLabel: 'מתמטיקה · כיתות ח׳–ט׳ ושאלון 371',
    theme: 'math',
    previewKind: 'triangle-similarity',
  },
  'spatial-vision-372': {
    id: 'spatial-vision-372',
    kind: 'html',
    title: 'ראייה מרחבית – מבני קוביות ומבטים',
    desc: 'מעבדת תלת-ממד אינטראקטיבית: חקר ובנייה, תרגול מבטים ותרשים מספרים, ואתגרי הוספה והורדה לבגרות.',
    url: '/spatial_vision_372.html',
    subjectLabel: 'מתמטיקה · שאלון 372',
    theme: 'exam',
    previewKind: 'spatial-cubes-3d',
  },
  'long-division-lab': {
    id: 'long-division-lab',
    kind: 'html',
    title: 'חילוק ארוך שלב אחר שלב',
    desc: 'מעבדה חזותית לחילוק ארוך במספר חד- ודו-ספרתי עם בלוקים עשרוניים, שארית ובדיקה ע"י כפל.',
    url: '/long_division_lab.html',
    subjectLabel: 'מתמטיקה · כיתות ה׳–ו׳',
    theme: 'math',
    previewKind: 'long-division',
  },
  'order-of-operations-primes': {
    id: 'order-of-operations-primes',
    kind: 'html',
    title: 'סדר פעולות חשבון ותכונות מספרים',
    desc: 'עץ חישוב חי לסוגריים וחזקות, סימני התחלקות, נפת ארטוסתנס ועץ פירוק לגורמים ראשוניים (ממ"ג וכמ"מ).',
    url: '/order_of_operations_primes.html',
    subjectLabel: 'מתמטיקה · כיתות ה׳–ו׳',
    theme: 'math',
    previewKind: 'number-tree',
  },
  'fractions-meaning-comparison': {
    id: 'fractions-meaning-comparison',
    kind: 'html',
    title: 'משמעות השבר, הרחבה, צמצום והשוואה',
    desc: 'פסי שברים, עיגולים וציר המספרים, מעבר שבר מדומה–מעורב ואסטרטגיות להשוואת שברים.',
    url: '/fractions_meaning_comparison.html',
    subjectLabel: 'מתמטיקה · כיתה ה׳',
    theme: 'math',
    previewKind: 'fractions',
  },
  'fractions-add-sub-part': {
    id: 'fractions-add-sub-part',
    kind: 'html',
    title: 'חיבור וחיסור שברים וחלק מכמות',
    desc: 'הדמיית מכנה משותף, פריטת שלם במספרים מעורבים, כפל שבר בשלם וחישוב חלק מכמות.',
    url: '/fractions_add_sub_part.html',
    subjectLabel: 'מתמטיקה · כיתה ה׳',
    theme: 'math',
    previewKind: 'fraction-ops',
  },
  'decimals-place-value-ops': {
    id: 'decimals-place-value-ops',
    kind: 'html',
    title: 'מספרים עשרוניים – מבנה, השוואה ופעולות',
    desc: 'רשת 10×10, זום על ציר המספרים, המרה משבר לעשרוני, חיבור/חיסור במאונך והזזת נקודה ב-10 וב-100.',
    url: '/decimals_place_value_ops.html',
    subjectLabel: 'מתמטיקה · כיתה ה׳',
    theme: 'math',
    previewKind: 'decimals',
  },
  'mean-data-explorer': {
    id: 'mean-data-explorer',
    kind: 'html',
    title: 'ממוצע חשבוני וחקר נתונים',
    desc: 'סימולציית איזון עמודות להבנת הממוצע, מציאת ערך חסר וניתוח טבלאות ודיאגרמות עמודות.',
    url: '/mean_data_explorer.html',
    subjectLabel: 'מתמטיקה · כיתה ה׳',
    theme: 'math',
    previewKind: 'data-stats',
  },
  'angles-triangles-quads-g5': {
    id: 'angles-triangles-quads-g5',
    kind: 'html',
    title: 'זוויות, משולשים ומשפחת המרובעים',
    desc: 'מד-זווית חי, מיון משולשים וסכום זוויות 180°, תכונות אלכסונים וקשרי הכלה במשפחת המרובעים.',
    url: '/angles_triangles_quads_g5.html',
    subjectLabel: 'מתמטיקה · כיתה ה׳',
    theme: 'math',
    previewKind: 'angles-polygons',
  },
  'heights-areas-polygons': {
    id: 'heights-areas-polygons',
    kind: 'html',
    title: 'גבהים, היקפים ושטחי מצולעים',
    desc: 'גבהים במשולש (כולל גובה חיצוני) ובמקבילית, גזירה והרכבה לשטחים והמרת יחידות מידה.',
    url: '/heights_areas_polygons.html',
    subjectLabel: 'מתמטיקה · כיתה ה׳',
    theme: 'math',
    previewKind: 'heights-area',
  },
  'fractions-mult-div-g6': {
    id: 'fractions-mult-div-g6',
    kind: 'html',
    title: 'כפל וחילוק שברים ומספר הופכי',
    desc: 'מודל שטח חופף לכפל שברים ומעורבים, צמצום בהצלבה והמחשה ויזואלית של חילוק שברים ומספר הופכי.',
    url: '/fractions_mult_div_g6.html',
    subjectLabel: 'מתמטיקה · כיתה ו׳',
    theme: 'math',
    previewKind: 'fraction-ops',
  },
  'decimals-mult-div-g6': {
    id: 'decimals-mult-div-g6',
    kind: 'html',
    title: 'כפל וחילוק מספרים עשרוניים ואומדן',
    desc: 'מודל שטח לכפל עשרוני, מיקום נקודה עשרונית לפי אומדן והרחבת חילוק בעשרוני למחלק שלם.',
    url: '/decimals_mult_div_g6.html',
    subjectLabel: 'מתמטיקה · כיתה ו׳',
    theme: 'math',
    previewKind: 'decimals',
  },
  'percentages-visual-lab': {
    id: 'percentages-visual-lab',
    kind: 'html',
    title: 'מעבדת אחוזים – חלק, אחוז ושלם',
    desc: 'רשת 10×10 וסרגל אחוזים דינמי למציאת חלק, אחוז ושלם (100%), הנחות והתייקרויות.',
    url: '/percentages_visual_lab.html',
    subjectLabel: 'מתמטיקה · כיתה ו׳',
    theme: 'math',
    previewKind: 'percentages-ratio',
  },
  'ratio-scale-g6': {
    id: 'ratio-scale-g6',
    kind: 'html',
    title: 'יחס, חלוקה לפי יחס וקנה מידה',
    desc: 'מעבדת מינון ליחסים שקולים, סרגלי חלוקה לפי יחס ומדידת מרחקים על מפה בקנה מידה.',
    url: '/ratio_scale_g6.html',
    subjectLabel: 'מתמטיקה · כיתה ו׳',
    theme: 'math',
    previewKind: 'percentages-ratio',
  },
  'circle-circumference-area': {
    id: 'circle-circumference-area',
    kind: 'html',
    title: 'המעגל והעיגול – פאי, היקף ושטח',
    desc: 'גלגול מעגל לגילוי π, פירוק לגזרות להבנת πr², חלקי המעגל וחישובי חצי, רבע וטבעת.',
    url: '/circle_circumference_area.html',
    subjectLabel: 'מתמטיקה · כיתה ו׳',
    theme: 'math',
    previewKind: 'circle-geometry',
  },
  'solids-3d-nets-volume-g6': {
    id: 'solids-3d-nets-volume-g6',
    kind: 'html',
    title: 'הנדסת המרחב 3D – קובייה, תיבה, פריסות ונפח',
    desc: 'מעבדת תלת-ממד בסיבוב 360°: קיפול ופתיחת פריסות, מילוי בשכבות קוביות לנפח וצביעת פאות לשטח פנים.',
    url: '/solids_3d_nets_volume_g6.html',
    subjectLabel: 'מתמטיקה · כיתה ו׳',
    theme: 'math',
    previewKind: 'solids-3d',
  },
  'directed-numbers-lab': {
    id: 'directed-numbers-lab',
    kind: 'html',
    title: 'מספרים מכוונים וציר המספרים',
    desc: 'חיצים על הציר, מספרים נגדיים וערך מוחלט, סימנים כפולים וארבע הפעולות במספרים חיוביים ושליליים.',
    url: '/directed_numbers_lab.html',
    subjectLabel: 'מתמטיקה · כיתה ז׳',
    theme: 'math',
    previewKind: 'number-line',
  },
  'powers-roots-order-g7': {
    id: 'powers-roots-order-g7',
    kind: 'html',
    title: 'חזקות, שורש ריבועי וסדר פעולות',
    desc: 'הבחנה בין −a² ל-(−a)², ריבועי שטח לאומדן שורשים ועץ חישוב אינטראקטיבי עם מכוונים וחזקות.',
    url: '/powers_roots_order_g7.html',
    subjectLabel: 'מתמטיקה · כיתות ז׳–ח׳',
    theme: 'math',
    previewKind: 'number-tree',
  },
  'algebraic-expressions-patterns': {
    id: 'algebraic-expressions-patterns',
    kind: 'html',
    title: 'חוקיות, משתנים וביטויים אלגבריים',
    desc: 'סדרות צורות וגפרורים לבניית כלל אלגברי, הצבה עם סוגריים, אריחים אלגבריים וחוק הפילוג.',
    url: '/algebraic_expressions_patterns.html',
    subjectLabel: 'מתמטיקה · כיתה ז׳',
    theme: 'math',
    previewKind: 'equations-balance',
  },
  'linear-equations-balance-g7': {
    id: 'linear-equations-balance-g7',
    kind: 'html',
    title: 'משוואות ממעלה ראשונה – מאזניים ומכנים',
    desc: 'סימולטור מאזניים לפעולות זהות בשני האגפים, סוגריים, משוואות עם שברים (מינוס לפני שבר) ומקרי קצה.',
    url: '/linear_equations_balance_g7.html',
    subjectLabel: 'מתמטיקה · כיתה ז׳',
    theme: 'math',
    previewKind: 'equations-balance',
  },
  'cartesian-plane-graphs-g7': {
    id: 'cartesian-plane-graphs-g7',
    kind: 'html',
    title: 'מערכת צירים בארבעה רביעים וקריאת גרפים',
    desc: 'סימון וגרירת נקודות, שיקופים והזזות בארבעה רביעים ופענוח גרפים של תהליכים לאורך זמן.',
    url: '/cartesian_plane_graphs_g7.html',
    subjectLabel: 'מתמטיקה · כיתה ז׳',
    theme: 'math',
    previewKind: 'linear-graph',
  },
  'frequency-probability-g7': {
    id: 'frequency-probability-g7',
    kind: 'html',
    title: 'שכיחות, שכיחות יחסית והסתברות',
    desc: 'טבלאות שכיחויות ודיאגרמות עוגה/מקלות/עמודות וסימולטור ניסויים להבנת חוק המספרים הגדולים.',
    url: '/frequency_probability_g7.html',
    subjectLabel: 'מתמטיקה · כיתה ז׳',
    theme: 'math',
    previewKind: 'data-stats',
  },
  'angles-triangles-pythagoras-g7': {
    id: 'angles-triangles-pythagoras-g7',
    kind: 'html',
    title: 'זוויות, חוצה זווית ומשפט פיתגורס',
    desc: 'ישרים נחתכים, חוצה זווית, ריבועי שטח אינטראקטיביים והוכחת הזזה למשפט פיתגורס.',
    url: '/angles_triangles_pythagoras_g7.html',
    subjectLabel: 'מתמטיקה · כיתות ז׳–ח׳',
    theme: 'math',
    previewKind: 'angles-polygons',
  },
  'prisms-3d-lab-g7': {
    id: 'prisms-3d-lab-g7',
    kind: 'html',
    title: 'גופים במרחב 3D – תיבה ומנסרה משולשת',
    desc: 'מעבדת תלת-ממד בסיבוב 360°: נוסחת אוילר, קיפול פריסות, הוכחת נפח מנסרה ונוסחאות שטח פנים.',
    url: '/prisms_3d_lab_g7.html',
    subjectLabel: 'מתמטיקה · כיתה ז׳',
    theme: 'math',
    previewKind: 'solids-3d',
  },
  'algebra-equations-inequalities-g8': {
    id: 'algebra-equations-inequalities-g8',
    kind: 'html',
    title: 'טכניקה אלגברית, משוואות עם מכנים ואי-שוויונות',
    desc: 'פתיחת סוגריים וגורם משותף, משוואות עם מכנים ומקרי קצה ואי-שוויונות על הציר כולל היפוך סימן.',
    url: '/algebra_equations_inequalities_g8.html',
    subjectLabel: 'מתמטיקה · כיתה ח׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'number-line',
  },
  'linear-systems-lab-g8': {
    id: 'linear-systems-lab-g8',
    kind: 'html',
    title: 'מערכת שתי משוואות בשני נעלמים',
    desc: 'מעבדה גרפית חיה ופתרון שלב-אחר-שלב בהצבה ובהשוואת מקדמים, כולל מקרי קצה.',
    url: '/linear_systems_lab_g8.html',
    subjectLabel: 'מתמטיקה · כיתה ח׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'linear-systems',
  },
  'word-problems-percent-ratio-g8': {
    id: 'word-problems-percent-ratio-g8',
    kind: 'html',
    title: 'בעיות מילוליות – אחוזי שינוי, יחס ותנועה',
    desc: 'אחוזי שינוי ושינוי כפול, יחס ופרופורציה וסימולציית תנועה חיה (דרך–מהירות–זמן).',
    url: '/word_problems_percent_ratio_g8.html',
    subjectLabel: 'מתמטיקה · כיתה ח׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'percentages-ratio',
  },
  'linear-function-explorer-g8': {
    id: 'linear-function-explorer-g8',
    kind: 'html',
    title: 'הפונקציה הקווית y = mx + b ושטחים על הצירים',
    desc: 'חקירת שיפוע m וחיתוך b, מציאת משוואת ישר, מקבילים/ניצבים, חיתוך ושטחי מצולעים.',
    url: '/linear_function_explorer_g8.html',
    subjectLabel: 'מתמטיקה · כיתה ח׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'linear-graph',
  },
  'parallel-lines-angles-proof-g8': {
    id: 'parallel-lines-angles-proof-g8',
    kind: 'html',
    title: 'ישרים מקבילים, זוויות וכתיבת הוכחה',
    desc: 'זוויות מתאימות, מתחלפות וחד-צדדיות (F/Z/C), זווית חיצונית למשולש ובונה הוכחות טענה–נימוק.',
    url: '/parallel_lines_angles_proof_g8.html',
    subjectLabel: 'מתמטיקה · כיתה ח׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'angles-polygons',
  },
  'triangle-congruence-isosceles-g8': {
    id: 'triangle-congruence-isosceles-g8',
    kind: 'html',
    title: 'חפיפת משולשים ומשולש שווה-שוקיים',
    desc: 'משפטי החפיפה (צ.ז.צ, ז.צ.ז, צ.צ.צ), דוגמאות נגדיות לצ.צ.ז/ז.ז.ז ותכונות משולש שווה-שוקיים.',
    url: '/triangle_congruence_isosceles_g8.html',
    subjectLabel: 'מתמטיקה · כיתה ח׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'angles-polygons',
  },
  'stats-measures-prob-space-g8': {
    id: 'stats-measures-prob-space-g8',
    kind: 'html',
    title: 'מדדי מרכז (ממוצע, חציון, שכיח) ומרחב מדגם',
    desc: 'השוואת מדדי מרכז וטווח עם ערך קיצוני, ובניית מרחב מדגם בטבלה דו-ממדית ובעץ הסתברות.',
    url: '/stats_measures_prob_space_g8.html',
    subjectLabel: 'מתמטיקה · כיתה ח׳ ושאלון 371',
    theme: 'math',
    previewKind: 'probability-tree',
  },
  'short-mult-factoring-g9': {
    id: 'short-mult-factoring-g9',
    kind: 'html',
    title: 'כפל מקוצר, פירוק לגורמים ושברים אלגבריים',
    desc: 'מודל שטח לנוסחאות הכפל המקוצר, פירוק לגורמים (גורם משותף, טרינום וקבוצות), צמצום ותחום הצבה.',
    url: '/short_mult_factoring_g9.html',
    subjectLabel: 'מתמטיקה · כיתה ט׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'heights-area',
  },
  'exponent-laws-roots-g9': {
    id: 'exponent-laws-roots-g9',
    kind: 'html',
    title: 'חוקי חזקות מתקדמים, שורשים וכתיב מדעי',
    desc: 'חוקי חזקות עם מעריך אפס ושלילי, שורשים ורציונליזציה, אומדן והמרה לכתיב מדעי.',
    url: '/exponent_laws_roots_g9.html',
    subjectLabel: 'מתמטיקה · כיתה ט׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'number-tree',
  },
  'quadratic-function-parabola-g9': {
    id: 'quadratic-function-parabola-g9',
    kind: 'html',
    title: 'הפונקציה הריבועית – שלוש ההצגות וחקירת פרבולה',
    desc: 'חקירת פרבולה בהצגה קודקודית, כללית ומפורקת: קודקוד, ציר סימטריה, חיתוך, עלייה/ירידה וחיוביות.',
    url: '/quadratic_function_parabola_g9.html',
    subjectLabel: 'מתמטיקה · כיתה ט׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'parabola-graph',
  },
  'quadratic-eq-ineq-systems-g9': {
    id: 'quadratic-eq-ineq-systems-g9',
    kind: 'html',
    title: 'משוואה ריבועית, אי-שוויון ריבועי וחיתוך ישר ופרבולה',
    desc: 'נוסחת השורשים והדיסקרימיננטה Δ, פתרון גרפי לאי-שוויונות ריבועיים ומערכת ישר-פרבולה.',
    url: '/quadratic_eq_ineq_systems_g9.html',
    subjectLabel: 'מתמטיקה · כיתה ט׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'parabola-graph',
  },
  'quadrilaterals-theorems-proofs-g9': {
    id: 'quadrilaterals-theorems-proofs-g9',
    kind: 'html',
    title: 'גיאומטריה של מרובעים מיוחדים ומשפטי הוכחה',
    desc: 'מקבילית, מלבן, מעוין, ריבוע, טרפז ודלתון: תכונות צלעות/אלכסונים, הוכחות הפוכות וקשרי הכלה.',
    url: '/quadrilaterals_theorems_proofs_g9.html',
    subjectLabel: 'מתמטיקה · כיתה ט׳ (רמה א׳)',
    theme: 'math',
    previewKind: 'angles-polygons',
  },
  'midsegment-thales-g9': {
    id: 'midsegment-thales-g9',
    kind: 'html',
    title: 'קטע אמצעים, מפגש תיכונים ומשפט תאלס',
    desc: 'קטע אמצעים במשולש ובטרפז, חלוקת תיכונים ביחס 2:1 ומשפט תאלס והרחבותיו בצורות דינמיות.',
    url: '/midsegment_thales_g9.html',
    subjectLabel: 'מתמטיקה · כיתות ט׳–י׳ ו-4–5 יח"ל',
    theme: 'math',
    previewKind: 'triangle-similarity',
  },
  'probability-tree-table-g9': {
    id: 'probability-tree-table-g9',
    kind: 'html',
    title: 'הסתברות דו-שלבית (עם וללא החזרה) ותכונות פונקציה',
    desc: 'עץ הסתברות וטבלה דו-ממדית עם וללא החזרה, וקריאת תחומי עלייה/ירידה, קיצון וחיוביות מגרף.',
    url: '/probability_tree_table_g9.html',
    subjectLabel: 'מתמטיקה · כיתה ט׳ ושאלון 371',
    theme: 'math',
    previewKind: 'probability-tree',
  },
  'data-graphs-literacy-172': {
    id: 'data-graphs-literacy-172',
    kind: 'html',
    title: 'אוריינות נתונים, גרפים, ממוצע משוקלל וחציון',
    desc: 'קריאת גרפים וטבלאות שכיחויות, קצב שינוי, ממוצע משוקלל, חציון ושכיח ודיאגרמת עוגה.',
    url: '/data_graphs_literacy_172.html',
    subjectLabel: 'מתמטיקה · שאלונים 172 ו-371',
    theme: 'exam',
    previewKind: 'data-stats',
  },
  'right-triangle-trig-shapes': {
    id: 'right-triangle-trig-shapes',
    kind: 'html',
    title: 'טריגונומטריה במשולש ישר-זווית, מצולעים וזוויות גובה ועומק',
    desc: 'sin, cos ו-tan, מציאת צלע וזווית, טריגונומטריה במשולש שווה-שוקיים, מלבן וטרפז וזוויות גובה ועומק.',
    url: '/right_triangle_trig_shapes.html',
    subjectLabel: 'מתמטיקה · שאלונים 172 ו-371',
    theme: 'exam',
    previewKind: 'trig-unit',
  },
  'linear-programming-372': {
    id: 'linear-programming-372',
    kind: 'html',
    title: 'תכנון לינארי – אילוצים, תחום אפשרויות ופונקציית מטרה',
    desc: 'תרגום סיפור לאי-שוויונות, שרטוט תחום האפשרויות, קודקודים וישר מטרה נע למציאת מקסימום/מינימום.',
    url: '/linear_programming_372.html',
    subjectLabel: 'מתמטיקה · שאלון 372',
    theme: 'exam',
    previewKind: 'linear-prog',
  },
  'normal-distribution-lab': {
    id: 'normal-distribution-lab',
    kind: 'html',
    title: 'התפלגות נורמלית ועקומת הפעמון (דף הנוסחאות)',
    desc: 'עקומת פעמון עם רצועות חצי סטיית תקן, חישוב אחוזים ושכיחויות, בעיות הפוכות וציוני תקן.',
    url: '/normal_distribution_lab.html',
    subjectLabel: 'מתמטיקה · שאלונים 372 ו-471',
    theme: 'exam',
    previewKind: 'normal-curve',
  },
  'solids-3d-bagrut-372': {
    id: 'solids-3d-bagrut-372',
    kind: 'html',
    title: 'גופים במרחב 3D – תיבה, קובייה, גליל, מנסרה ופירמידה',
    desc: 'מעבדת תלת-ממד בסיבוב 360°: אלכסונים וגבהים פנימיים, נפח ושטח פנים, מילוי נוזל והשוואת גופים.',
    url: '/solids_3d_bagrut_372.html',
    subjectLabel: 'מתמטיקה · שאלון 372 וכיתה ח׳',
    theme: 'exam',
    previewKind: 'solids-3d',
  },
  'financial-linear-model-172': {
    id: 'financial-linear-model-172',
    kind: 'html',
    title: 'מודל לינארי פיננסי, השוואת מסלולים ואחוזים',
    desc: 'השוואת שני מסלולים ונקודת איזון, סף רווח עסקי, מפל הנחות רב-שלביות, חילוץ מע"מ וחישוב רווח/הפסד.',
    url: '/financial_linear_model_172.html',
    subjectLabel: 'מתמטיקה · שאלונים 172 ו-371',
    theme: 'exam',
    previewKind: 'linear-graph',
  },
  'growth-decay-371': {
    id: 'growth-decay-371',
    kind: 'html',
    title: 'גדילה ודעיכה וריבית דריבית (3 יח"ל)',
    desc: 'המודל M(t) = M₀·qᵗ, מעבר בין אחוז שינוי למכפיל, השוואה לריבית פשוטה, חישוב לאחור ומציאת q.',
    url: '/growth_decay_371.html',
    subjectLabel: 'מתמטיקה · שאלון 371',
    theme: 'exam',
    previewKind: 'calculus-exp-ln',
  },
  'analytic-geometry-line-lab': {
    id: 'analytic-geometry-line-lab',
    kind: 'html',
    title: 'גיאומטריה אנליטית – הקו הישר, מקבילים, מאונכים ושטחים',
    desc: 'משולש שיפוע, משוואת ישר, ישרים מקבילים ומאונכים (m₁·m₂ = −1), אמצע קטע, מרחק ושטחי משולשים.',
    url: '/analytic_geometry_line_lab.html',
    subjectLabel: 'מתמטיקה · שאלון 372, כיתה י׳ ו-471',
    theme: 'exam',
    previewKind: 'linear-systems',
  },
  'quadratic-model-372': {
    id: 'quadratic-model-372',
    kind: 'html',
    title: 'מודל ריבועי בהקשרים מעשיים (פרבולה – שאלון 372)',
    desc: 'פרבולה בזריקת כדור, קשת גשר, רווח חברה וגידור שטח: קודקוד, אפסים, סימטריה ומעבר סף.',
    url: '/quadratic_model_372.html',
    subjectLabel: 'מתמטיקה · שאלון 372',
    theme: 'exam',
    previewKind: 'parabola-graph',
  },
  'regression-correlation-471': {
    id: 'regression-correlation-471',
    kind: 'html',
    title: 'מתאם, מקדם המתאם r וישר הרגרסיה',
    desc: 'דיאגרמת פיזור, מרכז הכובד (x̄, ȳ), מקדם המתאם של פירסון r, ישר הרגרסיה, שאריות וחיזוי.',
    url: '/regression_correlation_471.html',
    subjectLabel: 'מתמטיקה · שאלון 471',
    theme: 'exam',
    previewKind: 'regression-scatter',
  },
  'conditional-prob-bernoulli': {
    id: 'conditional-prob-bernoulli',
    kind: 'html',
    title: 'הסתברות מותנית, אי-תלות ונוסחת ברנולי',
    desc: 'טבלה דו-ממדית ועץ הסתברות מסונכרנים, נוסחת בייס, בדיקת אי-תלות והתפלגות בינומית (ברנולי).',
    url: '/conditional_prob_bernoulli.html',
    subjectLabel: 'מתמטיקה · שאלונים 471 ו-571',
    theme: 'exam',
    previewKind: 'probability-tree',
  },
  'circle-geometry-theorems': {
    id: 'circle-geometry-theorems',
    kind: 'html',
    title: 'משפטי המעגל – זוויות, מיתרים, משיקים ומרובע חסום',
    desc: 'זווית מרכזית והיקפית, זווית על קוטר (90°), אנך מהמרכז למיתר, משיקים וזווית משיק-מיתר ומרובע חסום.',
    url: '/circle_geometry_theorems.html',
    subjectLabel: 'מתמטיקה · כיתה י׳ ושאלונים 471 ו-571',
    theme: 'math',
    previewKind: 'circle-geometry',
  },
  'analytic-circle-tangent': {
    id: 'analytic-circle-tangent',
    kind: 'html',
    title: 'גיאומטריה אנליטית – משוואת המעגל, מיתר ומשיק',
    desc: 'משוואת המעגל והשלמה לריבוע, נקודה ביחס למעגל, מצב הדדי עם ישר, אורך מיתר ומשוואת משיק.',
    url: '/analytic_circle_tangent.html',
    subjectLabel: 'מתמטיקה · שאלונים 471 ו-572',
    theme: 'exam',
    previewKind: 'circle-geometry',
  },
  'trig-unit-circle-laws': {
    id: 'trig-unit-circle-laws',
    kind: 'html',
    title: 'מעגל היחידה, משפט הסינוסים והקוסינוסים',
    desc: 'סימנים ברביעים וגלים, משפט הסינוסים עם המעגל החוסם (2R), משפט הקוסינוסים ושטח משולש.',
    url: '/trig_unit_circle_laws.html',
    subjectLabel: 'מתמטיקה · כיתה י׳ ושאלונים 471 ו-571',
    theme: 'math',
    previewKind: 'trig-unit',
  },
  'calculus-polynomial-tangent': {
    id: 'calculus-polynomial-tangent',
    kind: 'html',
    title: 'חדו"א – נגזרות, משיק וחקירת פולינום',
    desc: 'גרפים מסונכרנים של f ו-f\', משיק נע ומיתר המתכנס למשיק, קיצון, עלייה/ירידה ופרמטרים.',
    url: '/calculus_polynomial_tangent.html',
    subjectLabel: 'מתמטיקה · כיתה י׳ ושאלונים 471 ו-571',
    theme: 'math',
    previewKind: 'calculus-tangent',
  },
  'calculus-rational-root': {
    id: 'calculus-rational-root',
    kind: 'html',
    title: 'חקירת פונקציה רציונלית ופונקציית שורש',
    desc: 'תחום הגדרה, אסימפטוטות אנכיות ואופקיות, חורים (אי-רציפות סליקה), נגזרות ומספר פתרונות ל-f(x)=k.',
    url: '/calculus_rational_root.html',
    subjectLabel: 'מתמטיקה · שאלונים 471 ו-571',
    theme: 'exam',
    previewKind: 'calculus-asymptote',
  },
};

export const CATALOG_SECTIONS: CatalogSection[] = [
  {
    id: 'math-grades',
    title: 'מתמטיקה — לפי כיתות',
    pageIds: ['grade-5', 'grade-6', 'grade-7', 'grade-8', 'grade-9', 'grade-10'],
  },
  {
    id: 'math-exams',
    title: 'מתמטיקה — שאלוני בגרות',
    pageIds: ['exam-371', 'exam-372', 'exam-471', 'exam-472', 'exam-571', 'exam-572'],
  },
  {
    id: 'english-grades',
    title: 'אנגלית — לפי כיתות',
    pageIds: ['english-3', 'english-4', 'english-5'],
  },
];

export const GRADE_PAGES: Record<string, GradePageData> = {
  'grade-5': {
    id: 'grade-5',
    theme: 'math',
    badge: 'מתמטיקה · יסודי',
    title: "כיתה ה'",
    shortDesc: 'מספרים טבעיים ופעולות חשבון, שברים פשוטים, מספרים עשרוניים, חקר נתונים וגיאומטריה.',
    intro: "נושאי הלימוד בכיתה ה' בהתאם למפת הנושאים: מעבר לעבודה מעמיקה עם שברים פשוטים, היכרות עם מספרים עשרוניים וביסוס הגיאומטריה.",
    groups: [
      {
        topics: [
          {
            id: 'g5-natural',
            title: 'פרק 1: מספרים טבעיים, פעולות חשבון ותובנה מספרית',
            subtopics: [
              'המבנה העשרוני במספרים גדולים',
              'חיבור וחיסור מאונך',
              'כפל מאונך',
              'חילוק ארוך',
              'סדר פעולות חשבון וחוקי החשבון',
              'סימני התחלקות, גורמים וכפולות',
              'מספרים ראשוניים ופריקים',
              'היכרות עם חזקות',
            ],
            appIds: ['vertical-multiplication', 'long-division-lab', 'order-of-operations-primes'],
          },
          {
            id: 'g5-fractions',
            title: 'פרק 2: שברים פשוטים ומספרים מעורבים',
            subtopics: [
              'משמעויות השבר וציר המספרים',
              'שבר מדומה ומספר מעורב',
              'הרחבה וצמצום שברים',
              'השוואת שברים',
              'חיבור וחיסור שברים ומספרים מעורבים',
              'כפל שבר בשלם וחלק מכמות',
            ],
            appIds: ['fractions-meaning-comparison', 'fractions-add-sub-part'],
          },
          {
            id: 'g5-decimals',
            title: 'פרק 3: מספרים עשרוניים',
            subtopics: [
              'עשיריות, מאיות ואלפיות',
              'המרה בין שבר פשוט לעשרוני',
              'השוואה וציר המספרים',
              'חיבור וחיסור עשרוניים במאונך',
              'כפל וחילוק ב-10 וב-100',
            ],
            appIds: ['decimals-place-value-ops'],
          },
          {
            id: 'g5-data',
            title: 'פרק 4: חקר נתונים, ממוצע ובעיות מילוליות',
            subtopics: [
              'ממוצע חשבוני ומציאת ערך חסר',
              'טבלאות ודיאגרמות עמודות',
              'בעיות מילוליות רב-שלביות',
            ],
            appIds: ['mean-data-explorer'],
          },
          {
            id: 'g5-geometry',
            title: 'פרק 5: הנדסה (גיאומטריה) ומדידות',
            subtopics: [
              'זוויות, משולשים וסכום זוויות',
              'משפחת המרובעים וקשרי הכלה',
              'גבהים במשולש ובמקבילית',
              'היקפים ושטחים',
              'יחידות מידה והמרות',
            ],
            appIds: ['angles-triangles-quads-g5', 'heights-areas-polygons'],
          },
        ],
      },
    ],
  },

  'grade-6': {
    id: 'grade-6',
    theme: 'math',
    badge: 'מתמטיקה · יסודי',
    title: "כיתה ו'",
    shortDesc: 'ארבע הפעולות בשברים ובעשרוניים, אחוזים, יחס וקנה מידה, מעגל ועיגול והנדסת המרחב.',
    intro: "נושאי הלימוד בכיתה ו' בחלוקה לפרקי תוכנית הלימודים: חזרה במספרים טבעיים, שברים, עשרוניים, אחוזים ויחס, והנדסת המישור והמרחב.",
    groups: [
      {
        topics: [
          {
            id: 'g6-intro',
            title: 'פרק מבוא: מספרים טבעיים ופעולות חשבון',
            subtopics: [
              'ארבע פעולות החשבון במספרים גדולים',
              'כפל דו-ספרתי בדו-ספרתי וחילוק ארוך',
              'סדר פעולות ומשוואות',
              'אומדן ותחום תוצאה',
              'חוקיות ובעיות מילוליות',
            ],
            appIds: ['vertical-multiplication', 'long-division-lab', 'order-of-operations-primes'],
          },
          {
            id: 'g6-fractions',
            title: 'פרק 1: שברים פשוטים ומספרים מעורבים',
            subtopics: [
              'הרחבה, צמצום, השוואה וחיבור/חיסור',
              'כפל שברים ומספרים מעורבים',
              'חילוק שברים ומספר הופכי',
              'סדר פעולות ואומדן בשברים',
            ],
            appIds: ['fractions-mult-div-g6'],
          },
          {
            id: 'g6-decimals',
            title: 'פרק 2: מספרים עשרוניים',
            subtopics: [
              'מבנה עשרוני ואומדן',
              'מעבר בין שבר פשוט לעשרוני',
              'חיבור וחיסור מספרים עשרוניים',
              'כפל וחילוק בחזקות 10',
              'כפל וחילוק מספרים עשרוניים',
            ],
            appIds: ['decimals-mult-div-g6'],
          },
          {
            id: 'g6-percent',
            title: 'פרק 3: אחוזים, יחס, קנה מידה וחקר נתונים',
            subtopics: [
              'אחוזים (מציאת חלק, אחוז ושלם)',
              'יחס, פרופורציה וחלוקה לפי יחס',
              'קנה מידה',
              'ממוצע, שכיח, דיאגרמות והסתברות',
            ],
            appIds: ['percentages-visual-lab', 'ratio-scale-g6'],
          },
          {
            id: 'g6-geometry',
            title: 'פרק 4: הנדסה (גיאומטריה) ומדידות',
            subtopics: [
              'זוויות, מצולעים, גבהים ושטחים',
              'המעגל והעיגול (היקף, שטח ופאי)',
              'הנדסת המרחב (פריסות, נפח ושטח פנים)',
              'סימטריה',
            ],
            appIds: ['circle-circumference-area', 'solids-3d-nets-volume-g6'],
          },
        ],
      },
    ],
  },

  'grade-7': {
    id: 'grade-7',
    theme: 'math',
    badge: 'מתמטיקה · חט"ב',
    title: "כיתה ז'",
    shortDesc: 'מספרים מכוונים, חזקות ושורש, ביטויים אלגבריים, משוואות ממעלה ראשונה, מערכת צירים, פיתגורס וגופים במרחב.',
    intro: "נושאי הלימוד המלאים בכיתה ז' בהתאם לתוכנית הלימודים המעודכנת של משרד החינוך (תשפ\"ז).",
    groups: [
      {
        topics: [
          {
            id: 'g7-directed',
            title: 'פרק 1: מספרים מכוונים, חזקות ושורש ריבועי',
            subtopics: [
              'ציר המספרים, מספרים נגדיים וערך מוחלט',
              'חיבור, חיסור, כפל וחילוק במספרים מכוונים',
              'חזקות עם מעריך טבעי ושורש ריבועי חיובי',
              'סדר פעולות חשבון במספרים מכוונים',
            ],
            appIds: ['directed-numbers-lab', 'powers-roots-order-g7'],
          },
          {
            id: 'g7-algebra',
            title: 'פרק 2: משתנים, חוקיות וביטויים אלגבריים',
            subtopics: [
              'בניית ביטוי אלגברי מחוקיות צורות ומספרים',
              'הצבה במספרים חיוביים ושליליים',
              'שוויון ביטויים (זהות)',
              'כינוס איברים דומים וחוק הפילוג',
            ],
            appIds: ['algebraic-expressions-patterns'],
          },
          {
            id: 'g7-equations',
            title: 'פרק 3: משוואות ממעלה ראשונה ובעיות מילוליות',
            subtopics: [
              'מודל המאזניים ובדיקת פתרון',
              'משוואות עם סוגריים ומשתנה בשני האגפים',
              'משוואות עם שברים (מכנה מספרי)',
              'משוואות מיוחדות ובעיות מילוליות',
            ],
            appIds: ['linear-equations-balance-g7'],
          },
          {
            id: 'g7-graphs-stats',
            title: 'פרק 4: מערכת צירים, גרפים, שכיחות והסתברות',
            subtopics: [
              'סימון ושיקוף נקודות ב-4 רביעים',
              'קריאה וניתוח גרפים מתארי תהליך',
              'טבלאות שכיחויות ושכיחות יחסית באחוזים',
              'הסתברות בהקשר שכיחות יחסית',
            ],
            appIds: ['cartesian-plane-graphs-g7', 'frequency-probability-g7'],
          },
          {
            id: 'g7-geometry-3d',
            title: 'פרק 5: גיאומטריה במישור ובמרחב (פיתגורס ומנסרות)',
            subtopics: [
              'זוויות צמודות, קודקודיות וחוצה זווית',
              'משולשים מיוחדים, שטחים והיקפים',
              'משפט פיתגורס ושימושיו',
              'גופים במרחב 3D: קובייה, תיבה ומנסרה משולשת',
            ],
            appIds: ['angles-triangles-pythagoras-g7', 'prisms-3d-lab-g7'],
          },
        ],
      },
    ],
  },

  'grade-8': {
    id: 'grade-8',
    theme: 'math',
    badge: 'מתמטיקה · חט"ב (רמה א\')',
    title: "כיתה ח'",
    shortDesc: 'אלגברה ומשוואות, פונקציה קווית, גיאומטריה (חפיפה, דמיון, פיתגורס), סטטיסטיקה והסתברות.',
    intro: "נושאי הליבה בכיתה ח' (רמה א' / הקבצה גבוהה) לפי מיפוי החומר הלימודי.",
    groups: [
      {
        topics: [
          {
            id: 'g8-algebra',
            title: '1. אלגברה, משוואות, אי-שוויונות ומערכות',
            subtopics: [
              'פישוט ביטויים, פתיחת סוגריים והוצאת גורם משותף',
              'משוואות ממעלה ראשונה (מכנים, תחום הצבה ומקרי קצה)',
              'אי-שוויונות ממעלה ראשונה',
              'מערכת שתי משוואות בשני נעלמים',
              'חזקות ושורשים',
              'בעיות מילוליות (אחוזים, יחס ותנועה)',
            ],
            appIds: ['powers-roots-order-g7', 'algebra-equations-inequalities-g8', 'linear-systems-lab-g8', 'word-problems-percent-ratio-g8'],
          },
          {
            id: 'g8-linear',
            title: '2. פונקציות – הקו הישר',
            subtopics: [
              'הפונקציה הקווית y = mx + b',
              'חיתוך עם הצירים וחיוביות/שליליות',
              'מציאת משוואת ישר',
              'ישרים מקבילים, נקודת חיתוך ושטחים על מערכת צירים',
            ],
            appIds: ['linear-function-explorer-g8'],
          },
          {
            id: 'g8-geometry',
            title: '3. גיאומטריה (הנדסת המישור והמרחב)',
            subtopics: [
              'הוכחה פורמלית (טענה ונימוק)',
              'זוויות וישרים מקבילים',
              'חפיפת משולשים ומשולש שווה-שוקיים',
              'משולשים מיוחדים ומשפט פיתגורס',
              'דמיון משולשים',
              'מרובעים וגופים במרחב',
            ],
            appIds: ['parallel-lines-angles-proof-g8', 'triangle-congruence-isosceles-g8', 'triangle-similarity', 'angles-triangles-pythagoras-g7', 'solids-3d-bagrut-372'],
          },
          {
            id: 'g8-stats',
            title: '4. סטטיסטיקה והסתברות',
            subtopics: [
              'ממוצע, חציון, שכיח וטווח',
              'הסתברות של מאורע פשוט ומשלים',
              'מרחב מדגם (טבלה דו-ממדית ועץ)',
            ],
            appIds: ['stats-measures-prob-space-g8'],
          },
        ],
      },
    ],
  },

  'grade-9': {
    id: 'grade-9',
    theme: 'math',
    badge: 'מתמטיקה · חט"ב (רמה א\')',
    title: "כיתה ט'",
    shortDesc: 'כפל מקוצר ופירוק לגורמים, חזקות ושורשים, פונקציה ריבועית ופרבולה, מרובעים, תאלס והסתברות דו-שלבית.',
    intro: "נושאי הליבה בכיתה ט' (רמה א' / עתודה ל-4–5 יח\"ל) כהכנה ישירה למעבר לחטיבה העליונה.",
    groups: [
      {
        topics: [
          {
            id: 'g9-algebra',
            title: 'פרק 1: כפל מקוצר, פירוק לגורמים, שברים אלגבריים וחוקי חזקות',
            subtopics: [
              'נוסחאות הכפל המקוצר (a ± b)² ו-(a − b)(a + b)',
              'פירוק לגורמים: גורם משותף, טרינום וקבוצות',
              'שברים אלגבריים, תחום הצבה ומשוואות רציונליות',
              'חוקי חזקות (כולל 0 ושלילי) ושורשים',
            ],
            appIds: ['short-mult-factoring-g9', 'exponent-laws-roots-g9'],
          },
          {
            id: 'g9-quadratic',
            title: 'פרק 2: הפונקציה הריבועית, משוואות ואי-שוויונות ממעלה שנייה',
            subtopics: [
              'שלוש ההצגות של הפרבולה ומעברים ביניהן',
              'קודקוד, ציר סימטריה, חיתוך עם הצירים ועלייה/ירידה',
              'נוסחת השורשים והדיסקרימיננטה',
              'אי-שוויונות ריבועיים ומערכת ישר-פרבולה',
            ],
            appIds: ['quadratic-function-parabola-g9', 'quadratic-eq-ineq-systems-g9'],
          },
          {
            id: 'g9-geometry',
            title: 'פרק 3: גיאומטריה — מרובעים מיוחדים, קטע אמצעים, תאלס ודמיון',
            subtopics: [
              'מקבילית, מלבן, מעוין, ריבוע, טרפז ודלתון',
              'קטע אמצעים במשולש ובטרפז ומפגש תיכונים (2:1)',
              'משפט תאלס והרחבותיו',
              'העמקת דמיון משולשים ויחסי שטחים',
            ],
            appIds: ['quadrilaterals-theorems-proofs-g9', 'midsegment-thales-g9', 'triangle-similarity'],
          },
          {
            id: 'g9-probability',
            title: 'פרק 4: אוריינות פונקציות והסתברות דו-שלבית',
            subtopics: [
              'תכונות של פונקציה מגרף',
              'עץ הסתברות וטבלה דו-ממדית',
              'הוצאה עם החזרה וללא החזרה',
            ],
            appIds: ['probability-tree-table-g9'],
          },
        ],
      },
    ],
  },

  'grade-10': {
    id: 'grade-10',
    theme: 'math',
    badge: 'מתמטיקה · תיכון (3, 4 ו-5 יח"ל)',
    title: "כיתה י'",
    shortDesc: 'שאלון 172 למסלול 3 יח"ל ותשתית שנה א׳ לקראת שאלונים 471 (4 יח"ל) ו-571 (5 יח"ל).',
    intro: "בכיתה י' לפי תוכנית הלימודים החדשה: תלמידי 3 יח\"ל ניגשים לשאלון 172 (35172, 25%), ותלמידי 4 ו-5 יח\"ל לומדים את השנה הראשונה מתוך שנתיים לקראת שאלונים 471 ו-571.",
    groups: [
      {
        heading: 'מסלול 3 יח"ל — שאלון 172 (35172, משקל 25%)',
        subtitle: '6 שאלות ב-3 אשכולות · צבירה עד 100',
        topics: [
          {
            id: 'g10-172-science',
            title: 'אשכול מדע וחברה',
            subtopics: [
              'קריאת גרפים, דיאגרמות וטבלאות נתונים',
              'סטטיסטיקה תיאורית: ממוצע, חציון, שכיח וטווח',
              'הסתברות בסיסית ומאורע משלים',
            ],
            appIds: ['probability-tree-table-g9', 'data-graphs-literacy-172'],
          },
          {
            id: 'g10-172-space',
            title: 'אשכול התמצאות במישור ובמרחב',
            subtopics: [
              'היקפים ושטחים של מצולעים, צורות מורכבות ומעגל',
              'משפט פיתגורס וטריגונומטריה במשולש ישר-זווית',
              'קנה מידה ומסלולים',
            ],
            appIds: ['right-triangle-trig-shapes'],
          },
          {
            id: 'g10-172-finance',
            title: 'אשכול כלכלי-פיננסי',
            subtopics: [
              'אחוזים בחיי היום-יום, הנחות ורווח והפסד',
              'מודל לינארי והשוואת חלופות',
              'נקודת איזון ומשמעות השיפוע',
            ],
            appIds: ['financial-linear-model-172'],
          },
        ],
      },
      {
        heading: 'מסלול 4 ו-5 יח"ל — תשתית לשאלונים 471 ו-571',
        subtitle: 'שנה א׳ מתוך שנתיים · ללא בגרות חיצונית בסוף י׳',
        topics: [
          {
            id: 'g10-analytic-geo',
            title: 'גיאומטריה אנליטית והנדסת המישור (כולל המעגל)',
            subtopics: [
              'הקו הישר, מקבילים ומאונכים, אמצע קטע ומרחק',
              'מרובעים, תאלס ודמיון משולשים',
              'משפטי המעגל: זוויות, מיתרים ומשיקים',
            ],
            appIds: ['midsegment-thales-g9', 'analytic-geometry-line-lab', 'circle-geometry-theorems'],
          },
          {
            id: 'g10-trig-calc',
            title: 'טריגונומטריה במישור ומבוא לחדו"א',
            subtopics: [
              'משולש ישר-זווית, מעגל היחידה, משפט הסינוסים והקוסינוסים',
              'מושג הנגזרת, חוקי גזירה ומשוואת המשיק',
              'חקירת פולינום וקשר בין גרף הפונקציה לנגזרתה',
            ],
            appIds: ['trig-unit-circle-laws', 'calculus-polynomial-tangent'],
          },
        ],
      },
    ],
  },

  'exam-371': {
    id: 'exam-371',
    theme: 'exam',
    badge: 'בגרות · 3 יח"ל (035371)',
    title: 'שאלון 371',
    shortDesc: 'סטטיסטיקה והסתברות, דמיון משולשים וטריגונומטריה, מודל לינארי וגדילה ודעיכה פיננסית.',
    intro: 'השאלון השני של מסלול 3 יח"ל (כיתה י"א, משקל 35%, שעתיים ורבע · 6 שאלות × 22 נק\' בצבירה עד 100).',
    groups: [
      {
        heading: 'פרק ראשון: אשכול מדע וחברה',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e371-data-prob',
            title: 'עיבוד נתונים, סטטיסטיקה והסתברות',
            subtopics: [
              'גרפים וטבלאות שכיחויות',
              'ממוצע, ממוצע משוקלל, חציון ושכיח',
              'עץ הסתברות וטבלה דו-ממדית',
            ],
            appIds: ['stats-measures-prob-space-g8', 'probability-tree-table-g9', 'data-graphs-literacy-172'],
          },
        ],
      },
      {
        heading: 'פרק שני: אשכול התמצאות במישור ובמרחב',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e371-sim-trig',
            title: 'דמיון משולשים, קנה מידה וטריגונומטריה במישור',
            subtopics: [
              'דמיון משולשים, יחס היקפים ויחס שטחים',
              'טריגונומטריה במשולש ישר-זווית ובמצולעים',
              'זוויות גובה ועומק וחישובי שטחים',
            ],
            appIds: ['triangle-similarity', 'right-triangle-trig-shapes'],
          },
        ],
      },
      {
        heading: 'פרק שלישי: אשכול כלכלי-פיננסי',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e371-finance',
            title: 'מודל לינארי וגדילה ודעיכה',
            subtopics: [
              'מודל לינארי והשוואת חלופות כלכליות',
              'אחוזים רב-שלביים ורווח/הפסד',
              'גדילה ודעיכה וריבית דריבית M(t) = M₀·qᵗ',
            ],
            appIds: ['financial-linear-model-172', 'growth-decay-371'],
          },
        ],
      },
    ],
  },

  'exam-372': {
    id: 'exam-372',
    theme: 'exam',
    badge: 'בגרות · 3 יח"ל (035372)',
    title: 'שאלון 372',
    shortDesc: 'תכנון לינארי, גיאומטריה אנליטית, התפלגות נורמלית, מודל ריבועי, גופים במרחב וראייה מרחבית.',
    intro: 'השאלון המסכם של כיתה י"ב ברמת 3 יח"ל (4 שאלות מתוך 6, לפחות שאלה אחת מכל פרק).',
    groups: [
      {
        heading: 'פרק ראשון: אשכול פיננסי-כלכלי',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e372-lp',
            title: 'תכנון לינארי (Linear Programming)',
            subtopics: [
              'בניית מערכת אי-שוויונות (אילוצים)',
              'שרטוט תחום האפשרויות ומציאת קודקודים',
              'פונקציית מטרה (רווח מקסימלי / עלות מינימלית)',
            ],
            appIds: ['linear-programming-372'],
          },
          {
            id: 'e372-analytic',
            title: 'גיאומטריה אנליטית – הקו הישר',
            subtopics: [
              'משוואת ישר, שיפוע וחיתוך עם הצירים',
              'ישרים מקבילים ומאונכים',
              'אמצע קטע ומרחק בין נקודות',
              'שטחים והיקפים על מערכת צירים',
            ],
            appIds: ['analytic-geometry-line-lab'],
          },
        ],
      },
      {
        heading: 'פרק שני: אשכול חברה ומדע',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e372-normal',
            title: 'התפלגות נורמלית',
            subtopics: [
              'עקומת הפעמון, ממוצע וסטיית תקן',
              'חישוב אחוזים והסתברויות לפי דף הנוסחאות',
              'מציאת ממוצע או סטיית תקן מנתוני אחוזים',
            ],
            appIds: ['normal-distribution-lab'],
          },
          {
            id: 'e372-quadratic',
            title: 'מודל ריבועי (פרבולה)',
            subtopics: [
              'תיאור תופעות באמצעות פונקציה ריבועית',
              'נקודות חיתוך וקודקוד (מקסימום/מינימום)',
              'תחומי עלייה וירידה ושאלות הבנה',
            ],
            appIds: ['quadratic-model-372'],
          },
        ],
      },
      {
        heading: 'פרק שלישי: אשכול התמצאות במישור ובמרחב',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e372-solids',
            title: 'גופים במרחב 3D',
            subtopics: [
              'נפח ושטח פנים של תיבה וקובייה',
              'גליל, מנסרה ופירמידה ישרה',
              'השוואה בין גופים ובעיות מילוי',
            ],
            appIds: ['solids-3d-bagrut-372'],
          },
          {
            id: 'e372-spatial',
            title: 'ראייה מרחבית (מבנים מקוביות והיטלים)',
            subtopics: [
              'זיהוי מבנה מקוביות לפי מבטים',
              'מספר קוביות מינימלי ומקסימלי',
              'התאמת היטלים דו-ממדיים',
            ],
            appIds: ['spatial-vision-372'],
          },
        ],
      },
    ],
  },

  'exam-471': {
    id: 'exam-471',
    theme: 'exam',
    badge: 'בגרות · 4 יח"ל (035471)',
    title: 'שאלון 471',
    shortDesc: 'סטטיסטיקה והסתברות, גיאומטריה משולבת (מישור, אנליטית, טריגונומטריה) וחדו"א של פולינום, מנה ושורש.',
    intro: 'השאלון הראשון ברמת 4 יח"ל (סוף כיתה י"א, משקל כ-65%, 5 שאלות מתוך 8).',
    groups: [
      {
        heading: 'פרק ראשון: סטטיסטיקה והסתברות',
        subtitle: '2 מתוך 3 שאלות',
        topics: [
          {
            id: 'e471-stats',
            title: 'סטיית תקן, התפלגות נורמלית, מתאם ורגרסיה',
            subtopics: [
              'עקומת הפעמון וציוני תקן',
              'ממוצע, חציון, שכיח וסטיית תקן',
              'מקדם המתאם r וישר הרגרסיה',
            ],
            appIds: ['normal-distribution-lab', 'regression-correlation-471'],
          },
          {
            id: 'e471-prob',
            title: 'הסתברות מותנית, אי-תלות וברנולי',
            subtopics: [
              'טבלה דו-ממדית ועץ הסתברות',
              'הסתברות מותנית ונוסחת בייס',
              'מאורעות בלתי תלויים ונוסחת ברנולי',
            ],
            appIds: ['conditional-prob-bernoulli'],
          },
        ],
      },
      {
        heading: 'פרק שני: גיאומטריה משולבת',
        subtitle: 'מישור, אנליטית וטריגונומטריה',
        topics: [
          {
            id: 'e471-plane-geo',
            title: 'הנדסת המישור ומשפטי המעגל',
            subtopics: [
              'משולשים, מרובעים, דמיון ופרופורציה (תאלס)',
              'זוויות מרכזיות והיקפיות, מיתרים ומשיקים במעגל',
              'מרובע חסום וחוסם',
            ],
            appIds: ['midsegment-thales-g9', 'triangle-similarity', 'circle-geometry-theorems'],
          },
          {
            id: 'e471-analytic',
            title: 'גיאומטריה אנליטית — הישר והמעגל',
            subtopics: [
              'ישרים, ניצבות, אמצע קטע ומרחקים',
              'משוואת המעגל והשלמה לריבוע',
              'ישר חותך/משיק למעגל ואורך מיתר',
            ],
            appIds: ['analytic-geometry-line-lab', 'analytic-circle-tangent'],
          },
          {
            id: 'e471-trig',
            title: 'טריגונומטריה במישור',
            subtopics: [
              'מעגל היחידה וזהויות בסיסיות',
              'משפט הסינוסים (כולל 2R) ומשפט הקוסינוסים',
              'חישובי שטחים במשולשים ובמרובעים',
            ],
            appIds: ['trig-unit-circle-laws'],
          },
        ],
      },
      {
        heading: 'פרק שלישי: חשבון דיפרנציאלי ואינטגרלי (חדו"א)',
        subtitle: 'פולינום, מנה ושורש',
        topics: [
          {
            id: 'e471-diff',
            title: 'חקירת פולינום, פונקציה רציונלית ופונקציית שורש',
            subtopics: [
              'נגזרות, משיקים, קיצון והקשר בין f ל-f\'',
              'תחום הגדרה, אסימפטוטות וחורים',
              'חקירה מלאה ופרמטרים',
            ],
            appIds: ['calculus-polynomial-tangent', 'calculus-rational-root'],
          },
          {
            id: 'e471-opt-int',
            title: 'בעיות קיצון וחשבון אינטגרלי',
            subtopics: [
              'בניית פונקציית מטרה ואופטימיזציה',
              'פונקציה קדומה וקבוע אינטגרציה',
              'אינטגרל מסוים וחישוב שטחים כלואים',
            ],
            appIds: [],
          },
        ],
      },
    ],
  },

  'exam-472': {
    id: 'exam-472',
    theme: 'exam',
    badge: 'בגרות · 4 יח"ל (035472)',
    title: 'שאלון 472',
    shortDesc: 'סדרות, וקטורים בגופים במרחב 3D, גדילה ודעיכה וחדו"א של פונקציות מעריכיות ולוגריתמיות.',
    intro: 'השאלון השני והמסכם של כיתה י"ב ברמת 4 יח"ל (3 שאלות מתוך 5, לפחות שאלה אחת מכל פרק).',
    groups: [
      {
        heading: 'פרק ראשון: סדרות, וקטורים במרחב וגדילה ודעיכה',
        subtitle: '3 שאלות בבחינה',
        topics: [
          {
            id: 'e472-seq',
            title: 'סדרות (חשבונית, הנדסית ואינסופית)',
            subtopics: [
              'סדרה חשבונית והנדסית — איבר כללי וסכום',
              'סדרה הנדסית אינסופית מתכנסת',
              'כלל נסיגה ושאלות מילוליות',
            ],
            appIds: [],
          },
          {
            id: 'e472-vectors',
            title: 'וקטורים וגיאומטריה במרחב 3D',
            subtopics: [
              'חיבור, חיסור וכפל בסקלר בגופים במרחב',
              'וקטור אלגברי, אורך וקטור ומכפלה סקלרית',
              'זווית בין וקטורים וניצבות',
            ],
            appIds: [],
          },
          {
            id: 'e472-growth',
            title: 'בעיות גדילה ודעיכה מעריכית',
            subtopics: [
              'מודל M(t) = M₀·qᵗ והשוואת שני תהליכים',
              'זמן מחצית חיים ומציאת t באמצעות ln',
            ],
            appIds: [],
          },
        ],
      },
      {
        heading: 'פרק שני: חדו"א של פונקציות מעריכיות ולוגריתמיות',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e472-exp',
            title: 'פונקציה מעריכית (בסיס e) ואינטגרלים',
            subtopics: [
              'תחום הגדרה ואסימפטוטות ב-∞ וב-−∞',
              'נגזרות מורכבות, קיצון וסקיצה',
              'אינטגרלים וחישוב שטחים',
            ],
            appIds: [],
          },
          {
            id: 'e472-ln',
            title: 'פונקציה לוגריתמית (ln) ואינטגרלים',
            subtopics: [
              'חוקי לוגריתמים ותחום הגדרה',
              'גזירת ln, אסימפטוטות וחקירה מלאה',
              'אינטגרל מסוג f\'(x)/f(x) ושטחים',
            ],
            appIds: [],
          },
        ],
      },
    ],
  },

  'exam-571': {
    id: 'exam-571',
    theme: 'exam',
    badge: 'בגרות · 5 יח"ל (035571)',
    title: 'שאלון 571',
    shortDesc: 'שאלות קצרות וטרנספורמציות גרפים, אינדוקציה, סדרות והסתברות, גיאומטריה וטריגונומטריה וחדו"א מלא.',
    intro: 'השאלון הראשון ברמת 5 יח"ל (כיתה י"א, משקל כ-60%, 5 שאלות מתוך 8 בארבעה פרקים).',
    groups: [
      {
        heading: 'פרק ראשון: שאלות קצרות של הבנה',
        subtitle: 'בחירת 2 מתוך 4 סעיפים',
        topics: [
          {
            id: 'e571-short',
            title: 'טרנספורמציות גרפים ושאלות הבנה קצרות',
            subtopics: [
              '|f(x)|, f(|x|), 1/f(x), √f(x) ו-[f(x)]²',
              'קשרים בין f, f\', f\'\' והקדומה F',
              'הנמקה קצרה, פרמטרים ואמת/שקר',
            ],
            appIds: [],
          },
        ],
      },
      {
        heading: 'פרק שני: אינדוקציה, סדרות והסתברות',
        subtitle: 'חובה פרק 1 או 2',
        topics: [
          {
            id: 'e571-induction',
            title: 'אינדוקציה מתמטית',
            subtopics: [
              'בסיס, הנחת האינדוקציה וצעד n = k + 1',
              'הוכחות סכומים והתחלקות',
            ],
            appIds: [],
          },
          {
            id: 'e571-seq-prob',
            title: 'סדרות מתקדמות והסתברות (מותנית וברנולי)',
            subtopics: [
              'סדרה חשבונית והנדסית אינסופית וכלל נסיגה',
              'הסתברות מותנית, נוסחת בייס וברנולי',
            ],
            appIds: ['conditional-prob-bernoulli'],
          },
        ],
      },
      {
        heading: 'פרק שלישי: גיאומטריה וטריגונומטריה במישור',
        subtitle: 'חובה לפחות שאלה 1',
        topics: [
          {
            id: 'e571-geo',
            title: 'גיאומטריה של המישור ומשפטי המעגל',
            subtopics: [
              'משולשים, מרובעים, דמיון ותאלס',
              'זוויות, מיתרים, משיקים ומרובע חסום/חוסם',
            ],
            appIds: ['midsegment-thales-g9', 'triangle-similarity', 'circle-geometry-theorems'],
          },
          {
            id: 'e571-trig',
            title: 'טריגונומטריה, זהויות ומשוואות טריגונומטריות',
            subtopics: [
              'מעגל היחידה ומשפט הסינוסים והקוסינוסים',
              'זהויות זווית כפולה ומשוואות בתחום נתון',
            ],
            appIds: ['trig-unit-circle-laws'],
          },
        ],
      },
      {
        heading: 'פרק רביעי: חשבון דיפרנציאלי ואינטגרלי (חדו"א)',
        subtitle: 'חובה לפחות שאלה 1',
        topics: [
          {
            id: 'e571-calc-basic',
            title: 'חקירת פולינומים, רציונליות, שורש, קיצון ואינטגרלים',
            subtopics: [
              'חקירה מלאה, אסימפטוטות וחורים',
              'בעיות קיצון ושיטת ההצבה באינטגרלים',
            ],
            appIds: ['calculus-polynomial-tangent', 'calculus-rational-root'],
          },
          {
            id: 'e571-calc-trig',
            title: 'חדו"א ואינטגרלים של פונקציות טריגונומטריות',
            subtopics: [
              'חקירה בתחום סופי וקיצון מוחלט בקצוות',
              'נקודות פיתול וחישוב שטחים טריגונומטריים',
            ],
            appIds: [],
          },
        ],
      },
    ],
  },

  'exam-572': {
    id: 'exam-572',
    theme: 'exam',
    badge: 'בגרות · 5 יח"ל (035572)',
    title: 'שאלון 572',
    shortDesc: 'אנליטית וחתכי חרוט, וקטורים במרחב 3D, מספרים מרוכבים, וחדו"א של פונקציות מעריכיות ולוגריתמיות.',
    intro: 'השאלון המסכם של כיתה י"ב ברמת 5 יח"ל (3 שאלות מתוך 5, לפחות שאלה אחת מכל פרק).',
    groups: [
      {
        heading: 'פרק ראשון: גיאומטריה אנליטית, וקטורים ומספרים מרוכבים',
        subtitle: '3 שאלות בבחינה',
        topics: [
          {
            id: 'e572-conics',
            title: 'גיאומטריה אנליטית – המעגל, חתכי חרוט ומקומות גיאומטריים',
            subtopics: [
              'משוואת המעגל, השלמה לריבוע ומשיקים',
              'פרבולה קנונית (מוקד ומדריך)',
              'אליפסה וחתכי חרוט',
              'מקומות גיאומטריים',
            ],
            appIds: ['analytic-circle-tangent'],
          },
          {
            id: 'e572-vectors',
            title: 'וקטורים, ישרים ומישורים במרחב 3D',
            subtopics: [
              'וקטור גיאומטרי בגופים מרחביים',
              'אורך וקטור, מכפלה סקלרית וזוויות',
              'הצגה פרמטרית של ישר ומשוואת מישור',
              'מצבים הדדיים ומרחקים במרחב',
            ],
            appIds: [],
          },
          {
            id: 'e572-complex',
            title: 'מספרים מרוכבים',
            subtopics: [
              'הצגה אלגברית והצגה טריגונומטריית',
              'משפט דה-מואבר והוצאת שורשים',
              'מישור גאוס ומקומות גיאומטריים',
            ],
            appIds: [],
          },
        ],
      },
      {
        heading: 'פרק שני: חשבון דיפרנציאלי ואינטגרלי – מעריכיות ולוגריתמיות',
        subtitle: '2 שאלות בבחינה',
        topics: [
          {
            id: 'e572-exp',
            title: 'חקירת פונקציה מעריכית (בסיס e) ואינטגרלים',
            subtopics: [
              'תחום הגדרה, אסימפטוטות וחיתוך עם הצירים',
              'גזירה, קיצון, עלייה וירידה וסקיצה',
              'עבודה עם פרמטרים וחישוב שטחים',
            ],
            appIds: [],
          },
          {
            id: 'e572-ln',
            title: 'חקירת פונקציה לוגריתמית (ln) ואינטגרלים',
            subtopics: [
              'תחום הגדרה וחוקי לוגריתמים',
              'נגזרת של ln וחקירה מלאה',
              'אינטגרלים ושיטת ההצבה',
            ],
            appIds: [],
          },
          {
            id: 'e572-growth',
            title: 'בעיות גדילה ודעיכה',
            subtopics: [
              'בניית משוואות גידול ודעיכה מעריכית',
              'מעבר בין אחוזי שינוי לקבוע השינוי q',
              'מציאת מספר מחזורי זמן בעזרת ln',
            ],
            appIds: [],
          },
        ],
      },
    ],
  },

  'english-3': {
    id: 'english-3',
    theme: 'english',
    badge: 'אנגלית · Pre-A1 (Pre-Band I)',
    title: "כיתה ג'",
    shortDesc: 'הבנת הנשמע ושיח בסיסי, 26 אותיות ופונטיקה, תנועות קצרות ומילות CVC, צירופי אותיות ראשוניים וכתיבה.',
    intro: "נושאי הלימוד באנגלית לכיתה ג' לפי תוכנית הלימודים 2020 (Pre-Basic User / Pre-Band I).",
    groups: [
      {
        topics: [
          {
            id: 'en3-oral',
            title: '1. הבנת הנשמע ושיח בסיסי (Aural / Oral)',
            subtopics: [
              'הבנת הוראות כיתה, שירים וסיפורים קצרים',
              'ברכות והיכרות בעל פה',
              'תבניות משפט קבועות (This is a..., I am..., I have..., I like..., I can...)',
            ],
            appIds: [],
          },
          {
            id: 'en3-abc',
            title: '2. שליטה ב-26 אותיות ה-ABC ופונטיקה',
            subtopics: [
              'זיהוי אותיות גדולות (A–Z) וקטנות (a–z)',
              'שם האות מול צליל האות (Phonics)',
              'מוקדי בלבול חזותיים ופונטיים (b/d/p/q, W/V, C/G/J/H)',
            ],
            appIds: [],
          },
          {
            id: 'en3-cvc',
            title: '3. תנועות קצרות, קריאת CVC ומילות ראייה',
            subtopics: [
              'תנועות קצרות (a, e, i, o, u)',
              'מיזוג צלילים (Blending) ומשפחות מילים',
              'מילות ראייה ראשוניות (the, a, is, I, you, my)',
            ],
            appIds: [],
          },
          {
            id: 'en3-digraphs',
            title: '4. צירופי אותיות ראשוניים (Digraphs)',
            subtopics: ['sh, ch, th, ph, ck, oo'],
            appIds: [],
          },
          {
            id: 'en3-writing',
            title: '5. כתיבה ואוצר מילים (Pre-Band I)',
            subtopics: [
              'כתיבה משמאל לימין בשלוש שורות',
              'מספרים 1–20, צבעים, משפחה, חיות, כיתה, גוף ומזון',
            ],
            appIds: [],
          },
        ],
      },
    ],
  },

  'english-4': {
    id: 'english-4',
    theme: 'english',
    badge: 'אנגלית · מעבר ל-A1 (תחילת Band I)',
    title: "כיתה ד'",
    shortDesc: 'פונטיקה מתקדמת וצירופי תנועות, יסודות הדקדוק (פועל To Be, שייכות ויחיד/רבים), הבנת הנקרא וכתיבה.',
    intro: "נושאי הלימוד באנגלית לכיתה ד' לפי תוכנית הלימודים 2020: השלמת Pre-Band I ומעבר ל-Basic User I (A1).",
    groups: [
      {
        topics: [
          {
            id: 'en4-phonics',
            title: '1. כללי קריאה מורחבים ופונטיקה מתקדמת',
            subtopics: [
              'Silent E (קסם ה-E)',
              'צירופי תנועות (ee/ea, ai/ay, oa/ow, ou/ow, oi/oy) ו-R-Controlled',
              'C ו-G רכות, שילובי עיצורים ואותיות שקטות (kn, wr)',
              'מילות ראייה (Sight Words)',
            ],
            appIds: [],
          },
          {
            id: 'en4-grammar',
            title: '2. יסודות הדקדוק ומבנה המשפט',
            subtopics: [
              'כינויי גוף ופועל To Be (חיוב, שלילה, שאלה)',
              'תוויות ויידוע (a / an / the) ויחיד ורבים (כולל חריגים)',
              'Have / Has וכינויי שייכות',
              'There is / There are, This / That / These / Those',
              'מילות יחס למיקום, פיסוק ואותיות גדולות',
            ],
            appIds: [],
          },
          {
            id: 'en4-reading',
            title: '3. הבנת הנקרא, הבנת הנשמע, דיבור וכתיבה',
            subtopics: [
              'קריאת פסקאות קצרות (3–5 משפטים) ושאלות Wh בסיסיות',
              'הבנת הנשמע ושיח קצר בעל פה',
              'כתיבת 2–4 משפטים קצרים ותקינים',
              'אוצר מילים מורחב (מספרים עד 100, ימים, חודשים, שעון, בית, ביגוד, מזג אוויר)',
            ],
            appIds: [],
          },
        ],
      },
    ],
  },

  'english-5': {
    id: 'english-5',
    theme: 'english',
    badge: 'אנגלית · A1 (ליבת Band I)',
    title: "כיתה ה'",
    shortDesc: 'זמני הווה (הווה פשוט והווה ממושך), מבני דקדוק מרכזיים, הבנת הנקרא וכתיבה מודרכת.',
    intro: "נושאי הלימוד באנגלית לכיתה ה' לפי תוכנית הלימודים 2020 (Basic User I / A1 – ליבת Band I).",
    groups: [
      {
        topics: [
          {
            id: 'en5-present',
            title: '1. זמני הווה (Present Progressive & Present Simple)',
            subtopics: [
              'Present Progressive — חיוב, שלילה, שאלה וכללי איות',
              'Present Simple — חיוב, שלילה, שאלה וכללי איות',
              'תארי תדירות (always, usually, often, sometimes, never)',
              'הבחנה בין שני זמני ההווה לפי הקשר וביטויי זמן',
            ],
            appIds: [],
          },
          {
            id: 'en5-grammar',
            title: '2. נושאים דקדוקיים משלימים (Band I)',
            subtopics: [
              'פועל המודל Can / Can\'t ומשפטי ציווי',
              'שייכות באמצעות \'s וכינויי מושא (me, him, her...)',
              'ספירים ובלתי ספירים (some / any, How many / How much)',
              'סדר מילים ומילות קישור (and, but, because, or)',
            ],
            appIds: [],
          },
          {
            id: 'en5-skills',
            title: '3. הבנת הנקרא, הבנת הנשמע, דיבור וכתיבה',
            subtopics: [
              'טקסטים בני 1–3 פסקאות, שאלות Wh ואזכורים (Reference)',
              'הבנת הנשמע והצגה קצרה בעל פה (3–5 משפטים)',
              'כתיבה מודרכת (4–6 משפטים)',
              'אוצר מילים Band I (סדר יום, מקצועות, רגשות, בריאות, עיר וטבע)',
            ],
            appIds: [],
          },
        ],
      },
    ],
  },
};

export function getPageStats(page: GradePageData): { topicsCount: number; appsCount: number } {
  let topicsCount = 0;
  let appsCount = 0;
  for (const group of page.groups) {
    topicsCount += group.topics.length;
    for (const topic of group.topics) {
      appsCount += topic.appIds.length;
    }
  }
  return { topicsCount, appsCount };
}

export function getAllActiveApps(): AppEntry[] {
  return Object.values(APPS_REGISTRY);
}
