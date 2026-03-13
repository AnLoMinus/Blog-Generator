import { Code, Sparkles, Heart, BookOpen, Music, Lightbulb, Rocket, List } from "lucide-react";

export interface Template {
  id: string;
  label: string;
  icon: any;
  prompt: string;
  instructions: string;
}

export const templates: Template[] = [
  {
    id: "new-project",
    label: "השקת פרויקט",
    icon: Rocket,
    prompt: "כתוב פוסט חגיגי על השקת פרויקט חדש בשם [שם הפרויקט].",
    instructions: "התמקד בערך שהפרויקט נותן למשתמשים.\n\nפרטים למילוי:\n- שם הפרויקט: \n- קהל יעד: \n- בעיה שנפתרה: \n- טכנולוגיות: \n- קישור לריפו: ",
  },
  {
    id: "update",
    label: "עדכון גרסה",
    icon: Sparkles,
    prompt: "סיכום עדכונים ושיפורים בגרסה האחרונה של [שם הפרויקט].",
    instructions: "פרט את השינויים המרכזיים.\n\n- מה חדש:\n- באגים שתוקנו:\n- תוכניות לעתיד:",
  },
  {
    id: "tutorial",
    label: "מדריך טכני",
    icon: BookOpen,
    prompt: "מדריך צעד-אחר-צעד לביצוע [משימה] באמצעות [כלי/טכנולוגיה].",
    instructions: "כתוב בצורה ברורה ותמציתית. כלול דוגמאות קוד.\n\n- נושא המדריך:\n- דרישות קדם:\n- רמת קושי:",
  },
  {
    id: "insight",
    label: "תובנה אישית",
    icon: Lightbulb,
    prompt: "שיתוף תובנה או מחשבה שעלתה לי לאחרונה בנושא [נושא].",
    instructions: "שלב בין עולם הטכנולוגיה לעולם הרוח/הנפש.\n\n- התובנה המרכזית:\n- ההקשר (מה קרה שהוביל לזה):\n- מסקנה מעשית:",
  },
  {
    id: "music",
    label: "יצירה מוזיקלית",
    icon: Music,
    prompt: "פוסט על טראק/אלבום חדש שיצרתי: [שם היצירה].",
    instructions: "תאר את תהליך היצירה וההשראה.\n\n- סגנון מוזיקלי:\n- כלים/תוכנות:\n- המסר/הרגש:",
  },
  {
    id: "list",
    label: "רשימת המלצות",
    icon: List,
    prompt: "רשימה של [מספר] כלים/מקורות שימושיים ל[קהל יעד].",
    instructions: "תן ערך מוסף לכל המלצה.\n\n- נושא הרשימה:\n- פריטים מומלצים:",
  },
];
