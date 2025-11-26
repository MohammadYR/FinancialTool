import { 
  Code, 
  Terminal, 
  Cpu, 
  Zap, 
  BookOpen, 
  MessageSquare, 
  Share2, 
  Bookmark, 
  ThumbsUp,
  Search,
  Filter,
  LayoutGrid,
  List,
  Play,
  CheckCircle2
} from "lucide-react";

export const stats = [
  { label: "پرامپت‌های آماده", value: "1000+", icon: MessageSquare },
  { label: "مقالات آموزشی", value: "100+", icon: BookOpen },
  { label: "کاربران فعال", value: "2000+", icon: Zap },
];

export const featuredPrompts = [
  {
    id: 1,
    title: "ساخت استراتژی محتوا برای اینستاگرام",
    category: "بازاریابی",
    model: "GPT-4",
    difficulty: "متوسط",
    likes: 124,
    views: 1500,
    tags: ["اینستاگرام", "استراتژی", "مارکتینگ"],
    description: "یک پرامپت جامع برای تدوین تقویم محتوایی ۳۰ روزه با تمرکز بر رشد ارگانیک.",
    content: "به عنوان یک متخصص بازاریابی شبکه‌های اجتماعی عمل کن. برای پیج اینستاگرام با موضوع [موضوع]، یک برنامه محتوایی ۳۰ روزه تدوین کن که شامل...",
    whyItWorks: "این پرامپت با تعیین نقش دقیق (Persona) و هدف مشخص، خروجی ساختاریافته‌ای ارائه می‌دهد."
  },
  {
    id: 2,
    title: "دیباگ کردن کد پایتون",
    category: "برنامه‌نویسی",
    model: "Claude 3.5",
    difficulty: "پیشرفته",
    likes: 89,
    views: 800,
    tags: ["پایتون", "دیباگ", "کدنویسی"],
    description: "پیدا کردن باگ‌های منطقی و بهینه‌سازی کد پایتون با توضیحات کامل.",
    content: "کد زیر را تحلیل کن و مشکلات عملکردی و امنیتی آن را پیدا کن:\n```python\n[کد خود را اینجا قرار دهید]\n```\nهمچنین راهکار بهینه را پیشنهاد بده.",
    whyItWorks: "درخواست همزمان تحلیل امنیتی و عملکردی باعث می‌شود مدل تمام جوانب کد را بررسی کند."
  },
  {
    id: 3,
    title: "تولید تصویر رئالیستیک پرتره",
    category: "تولید تصویر",
    model: "Midjourney",
    difficulty: "مبتدی",
    likes: 256,
    views: 3200,
    tags: ["هنر", "پرتره", "عکاسی"],
    description: "ساخت پرتره‌های سینمایی با نورپردازی استودیویی.",
    content: "/imagine prompt: Cinematic portrait of a [Subject], dramatic lighting, 8k resolution, highly detailed, shot on Sony A7R IV --ar 3:4 --v 6.0",
    whyItWorks: "استفاده از کلمات کلیدی فنی عکاسی (مثل مدل دوربین و نورپردازی) کیفیت خروجی را تضمین می‌کند."
  }
];

export const latestArticles = [
  {
    id: 1,
    title: "چگونه پرامپت‌های بهتری بنویسیم؟",
    excerpt: "راهنمای جامع مهندسی پرامپت برای مدل‌های زبانی بزرگ.",
    category: "آموزش",
    readTime: "۵ دقیقه",
    date: "۱۴۰۲/۰۸/۲۰",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "وایب کدینگ چیست؟",
    excerpt: "برنامه‌نویسی بدون درگیر شدن با جزئیات سینتکس، تمرکز بر منطق.",
    category: "وایب کدینگ",
    readTime: "۷ دقیقه",
    date: "۱۴۰۲/۰۸/۱۸",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "هوش مصنوعی در کسب‌وکار",
    excerpt: "تحلیل تاثیر AI بر آینده مشاغل و استراتژی‌های سازمانی.",
    category: "کسب‌وکار",
    readTime: "۶ دقیقه",
    date: "۱۴۰۲/۰۸/۱۵",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  }
];

export const categories = [
  { id: "coding", name: "برنامه‌نویسی", count: 120 },
  { id: "marketing", name: "بازاریابی", count: 85 },
  { id: "writing", name: "نویسندگی", count: 200 },
  { id: "image", name: "تولید تصویر", count: 150 },
  { id: "productivity", name: "بهره‌وری", count: 90 },
];

export const tools = [
  {
    id: 1,
    name: "ChatGPT",
    type: "چت‌بات",
    pricing: "رایگان / اشتراکی",
    rating: 4.8,
    description: "محبوب‌ترین چت‌بات هوش مصنوعی شرکت OpenAI."
  },
  {
    id: 2,
    name: "Midjourney",
    type: "تولید تصویر",
    pricing: "اشتراکی",
    rating: 4.9,
    description: "قدرتمندترین ابزار تولید تصاویر هنری و واقع‌گرایانه."
  },
  {
    id: 3,
    name: "Claude 3",
    type: "چت‌بات",
    pricing: "رایگان / اشتراکی",
    rating: 4.7,
    description: "رقیب قدرتمند GPT با تمرکز بر ایمنی و پردازش متن طولانی."
  }
];
