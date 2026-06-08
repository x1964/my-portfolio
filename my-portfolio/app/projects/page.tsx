"use client";
import { useState, useEffect, useCallback } from "react";

/* ============================================================
   TYPES
============================================================ */
interface Project {
  id: number;
  title: string;
  titleAr: string;
  image: string;
  url: string;
  tags: string[];
  description: string;
  descriptionAr: string;
  category: string;
  featured: boolean;
}

interface FilterBtn {
  label: string;
  labelAr: string;
  value: string;
}

interface StatItem {
  value: string;
  label: string;
  labelAr: string;
}

/* ============================================================
   DATA
============================================================ */
const FILTERS: FilterBtn[] = [
  { label: "All", labelAr: "الكل", value: "all" },
  { label: "React", labelAr: "React", value: "react" },
  { label: "JavaScript", labelAr: "JavaScript", value: "javascript" },
  { label: "HTML/CSS", labelAr: "HTML/CSS", value: "html-css" },
  { label: "Full Stack", labelAr: "Full Stack", value: "fullstack" },
];

const STATS: StatItem[] = [
  { value: "25+", label: "Projects Completed", labelAr: "مشروع منجز" },
  { value: "15+", label: "Technologies Used", labelAr: "تقنية مستخدمة" },
  { value: "100%", label: "Client Satisfaction", labelAr: "رضا العملاء" },
  { value: "4+", label: "Years Experience", labelAr: "سنوات خبرة" },
];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Narqa Academy",
    titleAr: "أكاديمية نرقى",
    image: "https://placehold.co/600x400/ffffff/059669?text=Narqa+Academy",
    url: "https://narqa-acadmy.lovestoblog.com",
    tags: ["React", "Tailwind CSS", "TypeScript", "Node.js"],
    description: "Full-featured e-learning platform with course creation, student enrollment, progress tracking, and responsive dashboard — built to scale to thousands of learners.",
    descriptionAr: "منصة تعليمية إلكترونية متكاملة مع إنشاء الكورسات، تسجيل الطلاب، تتبع التقدم، ولوحة تحكم متجاوبة — مصممة للتوسع.",
    category: "react",
    featured: true,
  },
  {
    id: 2,
    title: "Game Charging Platform",
    titleAr: "منصة شحن الألعاب",
    image: "https://placehold.co/600x400/ffffff/059669?text=Game+Charging",
    url: "https://kareem-crypto.github.io/Game-Charging/",
    tags: ["HTML5", "CSS3", "JavaScript"],
    description: "Online game top-up storefront with product catalogue, game-ID validation, and guided payment flow UI.",
    descriptionAr: "متجر إلكتروني لشحن الألعاب مع كتالوج منتجات، التحقق من معرف اللعبة، وواجهة دفع موجّهة.",
    category: "javascript",
    featured: true,
  },
  {
    id: 3,
    title: "Translation App",
    titleAr: "تطبيق الترجمة",
    image: "https://placehold.co/600x400/ffffff/059669?text=Translation+App",
    url: "https://x1964.github.io/Translation/",
    tags: ["JavaScript", "API", "CSS3"],
    description: "Real-time multi-language translation integrating third-party NLP API with instant results and language-pair switching.",
    descriptionAr: "ترجمة فورية متعددة اللغات تتكامل مع API طرف ثالث، مع نتائج لحظية وتبديل أزواج اللغات.",
    category: "javascript",
    featured: true,
  },
  {
    id: 4,
    title: "Mindfull Space",
    titleAr: "مساحة التأمل",
    image: "https://placehold.co/600x400/ffffff/059669?text=Mindfull+Space",
    url: "https://mindfull-space.vercel.app/",
    tags: ["SCSS", "JavaScript", "HTML5"],
    description: "Mental wellness web experience with immersive scroll-driven animations. Achieved Lighthouse performance score above 90.",
    descriptionAr: "تجربة ويب للصحة النفسية بأنيميشن سكرول غامر. حققت درجة Lighthouse للأداء فوق 90.",
    category: "html-css",
    featured: true,
  },
  {
    id: 5,
    title: "E-Commerce Store",
    titleAr: "متجر إلكتروني",
    image: "https://placehold.co/600x400/ffffff/059669?text=E-Commerce",
    url: "https://x1964.github.io/buy-products/",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    description: "Product listing & shopping cart with real-time filtering, category navigation, and mobile-optimized checkout flow.",
    descriptionAr: "تطبيق تسوق مع فلترة فورية للمنتجات، تصفح الفئات، وسير عملية دفع محسّن للجوال.",
    category: "react",
    featured: true,
  },
  {
    id: 6,
    title: "Super Market",
    titleAr: "سوبر ماركت",
    image: "https://placehold.co/600x400/ffffff/059669?text=Super+Market",
    url: "https://x1964.github.io/souper-market/",
    tags: ["React", "SCSS", "JavaScript"],
    description: "Modern supermarket web app with product browsing, cart management, and responsive design for all devices.",
    descriptionAr: "تطبيق سوبر ماركت حديث مع تصفح المنتجات، إدارة السلة، وتصميم متجاوب لجميع الأجهزة.",
    category: "react",
    featured: true,
  },
  {
    id: 7,
    title: "BlueBery",
    titleAr: "بلوبيري",
    image: "https://placehold.co/600x400/ffffff/059669?text=BlueBery",
    url: "https://x1964.github.io/cup/",
    tags: ["HTML5", "SCSS", "JavaScript"],
    description: "Digital services platform offering design and development solutions with modern UI.",
    descriptionAr: "منصة تقديم خدمات رقمية للتصميم والتطوير بواجهة حديثة.",
    category: "html-css",
    featured: false,
  },
  {
    id: 8,
    title: "Reservations System",
    titleAr: "نظام الحجوزات",
    image: "https://placehold.co/600x400/ffffff/059669?text=Reservations",
    url: "https://x1964.github.io/booking/",
    tags: ["React", "SCSS", "Firebase", "Authentication"],
    description: "Complete booking system for facilities and services with real-time availability and user authentication.",
    descriptionAr: "نظام حجوزات متكامل للمنشآت والخدمات مع توفر فوري ومصادقة المستخدمين.",
    category: "react",
    featured: false,
  },
  {
    id: 9,
    title: "Play Ground Booking",
    titleAr: "حجز الملاعب",
    image: "https://placehold.co/600x400/ffffff/059669?text=Play+Ground",
    url: "https://x1964.github.io/paly-ground/",
    tags: ["React", "SCSS", "Firebase", "Calendar"],
    description: "Football pitch booking system with calendar integration and real-time slot management.",
    descriptionAr: "نظام حجوزات ملاعب كرة القدم مع تكامل التقويم وإدارة المواعيد الفورية.",
    category: "react",
    featured: false,
  },
  {
    id: 10,
    title: "Smart Study Planner",
    titleAr: "مخطط الدراسة الذكي",
    image: "https://placehold.co/600x400/ffffff/059669?text=Study+Planner",
    url: "https://smart-study-planner-rust.vercel.app/",
    tags: ["React", "SCSS", "Node.js", "MongoDB"],
    description: "AI-powered study planning application that helps students organize their learning schedule effectively.",
    descriptionAr: "تطبيق ذكي لتنظيم الدراسة بفعالية باستخدام Node.js وMongoDB.",
    category: "fullstack",
    featured: false,
  },
  {
    id: 11,
    title: "Tribly Landing Page",
    titleAr: "صفحة هبوط تريبلي",
    image: "https://placehold.co/600x400/ffffff/059669?text=Tribly+Landing",
    url: "https://x1964.github.io/Tribly.com/",
    tags: ["HTML5", "SCSS", "JavaScript", "Animation"],
    description: "Professional landing page for a digital service with smooth animations and modern design.",
    descriptionAr: "صفحة هبوط احترافية لخدمة رقمية مع أنيميشن سلس وتصميم عصري.",
    category: "html-css",
    featured: false,
  },
];


const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Cairo:wght@300;400;600;700;900&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;overflow-x:hidden}

:root{
  --bg:#ffffff;
  --bg2:#f8fafc;
  --bg3:#f1f5f9;
  --card:#ffffff;
  --primary:#059669;
  --primary-light:#10b981;
  --primary-dark:#047857;
  --primary-soft:#d1fae5;
  --primary-ghost:#ecfdf5;
  --accent:#0ea5e9;
  --accent-soft:#e0f2fe;
  --tx:#0f172a;
  --tx2:#475569;
  --tx3:#94a3b8;
  --tx-muted:#64748b;
  --border:1px solid #e2e8f0;
  --border-light:1px solid #f1f5f9;
  --g1:linear-gradient(135deg,#059669 0%,#10b981 50%,#34d399 100%);
  --g2:linear-gradient(135deg,#0ea5e9 0%,#059669 100%);
  --sh1:0 1px 3px rgba(0,0,0,.06);
  --sh2:0 4px 20px rgba(0,0,0,.08);
  --sh3:0 10px 40px rgba(0,0,0,.12);
  --sh-card:0 2px 12px rgba(5,150,105,.08);
  --sh-glow:0 0 30px rgba(5,150,105,.15);
  --ease:cubic-bezier(.4,0,.2,1);
}

body{font-family:'Inter','Cairo',sans-serif;background:var(--bg);color:var(--tx);line-height:1.7;overflow-x:hidden;transition:all .3s var(--ease);font-weight:400}

/* ========== ANIMATED BACKGROUND ========== */
.orb-wrap{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.orb{position:absolute;border-radius:50%;filter:blur(100px);opacity:.25;animation:float 20s infinite ease-in-out}
.orb1{width:500px;height:500px;background:var(--primary-soft);top:-150px;left:-100px;animation-delay:0s}
.orb2{width:400px;height:400px;background:var(--accent-soft);bottom:-100px;right:-100px;animation-delay:5s}
.orb3{width:300px;height:300px;background:#dcfce7;top:40%;left:30%;animation-delay:10s}
@keyframes float{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(40px,-40px) scale(1.08)}66%{transform:translate(-20px,20px) scale(.95)}}

/* ========== LOADER ========== */
.loader{position:fixed;inset:0;background:var(--bg);display:flex;align-items:center;justify-content:center;z-index:9999;transition:opacity .6s,visibility .6s}
.loader.gone{opacity:0;visibility:hidden}
.spinner{width:50px;height:50px;border:3px solid #e2e8f0;border-top-color:var(--primary);border-radius:50%;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* ========== HEADER ========== */
.header{position:fixed;top:0;left:0;right:0;z-index:1000;background:rgba(255,255,255,.92);backdrop-filter:blur(20px) saturate(180%);border-bottom:var(--border);padding:1rem 0;transition:all .3s var(--ease)}
.header.scrolled{padding:.6rem 0;box-shadow:var(--sh2);border-bottom-color:transparent}
.nav-wrap{max-width:1280px;margin:0 auto;padding:0 24px;display:flex;justify-content:space-between;align-items:center}
.logo{font-size:1.6rem;font-weight:900;color:var(--primary);letter-spacing:-.5px;text-decoration:none;border:none;cursor:pointer;font-family:inherit;position:relative;background:none}
.logo::after{content:'.';color:var(--accent);font-size:1.8rem}
.nav-links{display:flex;list-style:none;gap:2rem;align-items:center}
.nav-a{color:var(--tx2);text-decoration:none;font-weight:500;transition:all .3s;position:relative;font-size:.92rem;background:none;border:none;cursor:pointer;font-family:inherit;padding:6px 0}
.nav-a::before{content:'';position:absolute;bottom:0;left:0;width:0;height:2.5px;background:var(--g1);border-radius:2px;transition:width .3s var(--ease)}
.nav-a:hover,.nav-a.active{color:var(--primary)}
.nav-a:hover::before,.nav-a.active::before{width:100%}
.icon-btn{background:var(--bg3);border:var(--border);width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .3s;color:var(--tx2);font-size:1rem}
.icon-btn:hover{background:var(--primary-soft);color:var(--primary);border-color:var(--primary-light);transform:scale(1.05)}
.menu-btn{display:none;background:none;border:none;color:var(--tx);font-size:1.4rem;cursor:pointer;width:40px;height:40px;align-items:center;justify-content:center}
.ctrl{display:flex;align-items:center;gap:.75rem}

@media(max-width:768px){
  .nav-links{position:fixed;top:0;right:-100%;width:280px;height:100vh;background:var(--card);flex-direction:column;justify-content:flex-start;padding-top:100px;gap:1.5rem;transition:right .4s var(--ease);box-shadow:var(--sh3);z-index:998;border-left:var(--border);list-style:none}
  .nav-links.open{right:0}
  .menu-btn{display:flex}
}

/* ========== CONTAINER ========== */
.wrap{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:1}

/* ========== HERO SECTION ========== */
.hero-proj{min-height:50vh;padding:140px 0 60px;position:relative;background:var(--bg2);display:flex;align-items:center;text-align:center}
.hero-proj h1{font-size:3.5rem;font-weight:900;color:var(--tx);letter-spacing:-1.5px;margin-bottom:1rem}
.hero-proj h1 span{background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-proj p{color:var(--tx-muted);font-size:1.15rem;max-width:600px;margin:0 auto;line-height:1.8}

/* ========== STATS BAR ========== */
.stats-bar{display:flex;justify-content:space-around;background:var(--card);padding:35px 30px;border-radius:20px;margin-bottom:50px;border:var(--border);box-shadow:var(--sh1);position:relative;z-index:1}
.stat-item{text-align:center;flex:1}
.stat-num{display:block;font-size:2.5rem;font-weight:900;color:var(--primary);margin-bottom:6px;line-height:1}
.stat-label{font-size:.9rem;color:var(--tx-muted);font-weight:500}
.stat-label-ar{display:block;font-size:.8rem;color:var(--tx3);margin-top:2px}

@media(max-width:768px){
  .stats-bar{flex-direction:column;gap:20px;padding:25px 20px}
  .hero-proj h1{font-size:2.2rem}
}

/* ========== FILTER BUTTONS ========== */
.filter-section{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:40px;position:relative;z-index:1}
.filter-btn{background:var(--card);border:var(--border);color:var(--tx2);padding:10px 24px;border-radius:30px;cursor:pointer;font-weight:600;transition:all .3s var(--ease);font-family:inherit;font-size:.9rem}
.filter-btn.active,.filter-btn:hover{background:var(--g1);color:#fff;border-color:transparent;transform:translateY(-2px);box-shadow:var(--sh-card)}

/* ========== PROJECTS GRID ========== */
.projects-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:30px;position:relative;z-index:1}
@media(max-width:1024px){.projects-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.projects-grid{grid-template-columns:1fr}}

.proj-card{background:var(--card);border:var(--border);border-radius:20px;overflow:hidden;transition:all .4s var(--ease);position:relative;cursor:pointer;display:flex;flex-direction:column}
.proj-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:var(--g1);transform:scaleX(0);transform-origin:left;transition:transform .4s var(--ease);z-index:2}
.proj-card:hover::before{transform:scaleX(1)}
.proj-card:hover{transform:translateY(-8px);box-shadow:var(--sh3);border-color:var(--primary-soft)}

.proj-img{width:100%;height:220px;overflow:hidden;position:relative;background:var(--bg3)}
.proj-img img{width:100%;height:100%;object-fit:cover;transition:transform .6s var(--ease)}
.proj-card:hover .proj-img img{transform:scale(1.08)}
.proj-overlay{position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(5,150,105,.85) 100%);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s ease}
.proj-card:hover .proj-overlay{opacity:1}
.quick-view{background:#fff;color:var(--primary);padding:10px 22px;border-radius:30px;text-decoration:none;font-weight:700;font-size:.9rem;display:inline-flex;align-items:center;gap:8px;transform:translateY(20px);transition:transform .3s ease;border:none;cursor:pointer}
.proj-card:hover .quick-view{transform:translateY(0)}
.quick-view:hover{background:var(--primary);color:#fff}

.proj-info{padding:1.5rem;flex:1;display:flex;flex-direction:column}
.proj-info h3{font-size:1.15rem;font-weight:700;color:var(--tx);margin-bottom:.4rem}
.proj-title-ar{font-size:.85rem;color:var(--tx3);margin-bottom:.8rem;font-weight:600}
.proj-desc{color:var(--tx-muted);font-size:.88rem;line-height:1.7;margin-bottom:1rem;flex:1}
.proj-desc-ar{color:var(--tx3);font-size:.82rem;line-height:1.6;margin-bottom:1rem}

.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:1.2rem}
.tag{padding:5px 12px;background:var(--primary-ghost);border:1px solid var(--primary-soft);border-radius:8px;font-size:.75rem;color:var(--primary-dark);font-weight:600;transition:all .2s}
.tag:hover{background:var(--primary);color:#fff;transform:translateY(-2px)}

.proj-link{display:inline-flex;align-items:center;gap:10px;background:var(--g1);color:#fff;padding:12px 24px;border-radius:12px;text-decoration:none;font-weight:700;font-size:.9rem;transition:all .3s var(--ease);width:fit-content;border:none;cursor:pointer}
.proj-link:hover{transform:translateY(-2px);box-shadow:var(--sh-glow);gap:15px}

/* ========== CTA SECTION ========== */
.cta-sec{background:var(--g1);padding:4rem 0;text-align:center;position:relative;overflow:hidden;margin-top:60px}
.cta-sec::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")}
.cta-sec h2{font-size:2.5rem;font-weight:900;color:#fff;margin-bottom:1rem;position:relative;z-index:1;letter-spacing:-1px}
.cta-sec p{color:rgba(255,255,255,.85);font-size:1.1rem;margin-bottom:2rem;position:relative;z-index:1;max-width:500px;margin-left:auto;margin-right:auto;line-height:1.7}
.btn-white{background:#fff;color:var(--primary);border:none;padding:14px 32px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;transition:all .3s var(--ease);display:inline-flex;align-items:center;gap:10px;text-decoration:none;position:relative;z-index:1}
.btn-white:hover{background:var(--tx);color:#fff;transform:translateY(-2px)}
.btn-outline-white{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.5);padding:14px 32px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;transition:all .3s var(--ease);display:inline-flex;align-items:center;gap:10px;text-decoration:none;position:relative;z-index:1}
.btn-outline-white:hover{background:#fff;color:var(--primary);border-color:#fff}
.btn-wrap{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;position:relative;z-index:1}

/* ========== FOOTER ========== */
footer{background:var(--tx);padding:2.5rem 0;text-align:center}
.ft-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:2rem;margin-bottom:1.5rem}
footer .logo{color:#fff}
footer .logo::after{color:var(--primary-light)}
.ft-links{display:flex;gap:2rem;list-style:none}
.ft-links a{color:rgba(255,255,255,.6);text-decoration:none;font-size:.9rem;transition:color .3s}
.ft-links a:hover{color:var(--primary-light)}
.socials{display:flex;gap:.75rem;list-style:none}
.soc-a{width:44px;height:44px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;text-decoration:none;transition:all .3s;font-size:1.1rem}
.soc-a:hover{background:var(--primary);border-color:var(--primary);color:#fff;transform:translateY(-3px)}
.copy{color:rgba(255,255,255,.5);font-size:.9rem}

/* ========== SCROLL TOP ========== */
.scroll-top{position:fixed;bottom:25px;right:25px;width:48px;height:48px;background:var(--g1);border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;opacity:0;visibility:hidden;transition:all .3s;z-index:999;border:none;box-shadow:var(--sh-glow);font-size:1.1rem}
.scroll-top.show{opacity:1;visibility:visible}
.scroll-top:hover{transform:translateY(-5px);box-shadow:0 15px 40px rgba(5,150,105,.4)}

/* ========== ANIMATIONS ========== */
@keyframes fadeInUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
.anim-card{opacity:0;animation:fadeInUp .6s ease forwards}

/* ========== RESPONSIVE ========== */
@media(max-width:768px){
  .hero-proj h1{font-size:2.2rem}
  .hero-proj p{font-size:1rem}
  .cta-sec h2{font-size:1.8rem}
  .cta-sec{padding:3rem 0}
  .ft-inner{flex-direction:column;text-align:center}
  .filter-btn{padding:8px 18px;font-size:.85rem}
}
@media(max-width:480px){
  .hero-proj h1{font-size:1.8rem}
  .btn-wrap{flex-direction:column;width:100%;padding:0 20px}
  .btn-white,.btn-outline-white{width:100%;justify-content:center}
}
`;

/* ============================================================
   HOOKS
============================================================ */
function useAnimateIn() {
  useEffect(() => {
    const observe = (els: NodeListOf<Element> | Element[]) => {
      els.forEach((el) => obs.observe(el));
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vis");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    observe(document.querySelectorAll(".anim"));
    const mut = new MutationObserver(() => {
      observe(document.querySelectorAll(".anim:not(.vis)"));
    });
    mut.observe(document.body, { childList: true, subtree: true });
    return () => { obs.disconnect(); mut.disconnect(); };
  }, []);
}

/* ============================================================
   SMALL COMPONENTS
============================================================ */
function Orbs() {
  return (
    <div className="orb-wrap" aria-hidden={true}>
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />
    </div>
  );
}

function Loader({ gone }: { gone: boolean }) {
  return (
    <div className={`loader${gone ? " gone" : ""}`} role="status" aria-label="Loading">
      <div className="spinner" />
    </div>
  );
}

function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <button
      className={`scroll-top${show ? " show" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
    >
      <i className="fas fa-arrow-up" aria-hidden />
    </button>
  );
}

/* ============================================================
   NAVBAR
============================================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    window.location.href = `/#${sectionId}`;
  };

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <div className="nav-wrap">
        <a href="/" className="logo" aria-label="Go to home">ELKOK</a>
        <nav aria-label="Main navigation">
          <ul className={`nav-links${menuOpen ? " open" : ""}`} id="nav-menu">
            <li><a href="/" className="nav-a">Home</a></li>
            <li><button className="nav-a" onClick={() => scrollToSection("about")}>About</button></li>
            <li><button className="nav-a" onClick={() => scrollToSection("skills")}>Skills</button></li>
            <li><button className="nav-a" onClick={() => scrollToSection("services")}>Services</button></li>
            <li><span className="nav-a active">Projects</span></li>
            <li><button className="nav-a" onClick={() => scrollToSection("contact")}>Contact</button></li>
          </ul>
        </nav>
        <div className="ctrl">
          <button className="menu-btn" onClick={() => setMenuOpen((p) => !p)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="nav-menu">
            <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} aria-hidden />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   HERO
============================================================ */
function Hero() {
  return (
    <section className="hero-proj">
      <div className="wrap">
        <h1>All <span>Projects</span></h1>
        <p>
          Explore my complete portfolio of web development projects.
          Each project represents a unique challenge and creative solution.
          <br />
          <span style={{ color: "var(--tx3)", fontSize: "0.95rem" }}>
            استعرض جميع أعمالي في تطوير الويب. كل مشروع يمثل تحدياً جديداً وحلاً إبداعياً.
          </span>
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   STATS
============================================================ */
function Stats() {
  return (
    <div className="wrap">
      <div className="stats-bar anim">
        {STATS.map((s) => (
          <div key={s.label} className="stat-item">
            <span className="stat-num">{s.value}</span>
            <span className="stat-label">{s.label}</span>
            <span className="stat-label-ar">{s.labelAr}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   PROJECTS GRID
============================================================ */
function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const loadMore = () => setVisibleCount((c) => c + 3);

  return (
    <div className="wrap">
      {/* Filters */}
      <div className="filter-section">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`filter-btn${activeFilter === f.value ? " active" : ""}`}
            onClick={() => { setActiveFilter(f.value); setVisibleCount(6); }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="projects-grid">
        {visible.map((p, i) => (
          <article key={p.id} className="proj-card anim-card" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="proj-img">
              <img src={p.image} alt={p.title} loading="lazy" width={600} height={400} />
              <div className="proj-overlay">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="quick-view">
                  <i className="fas fa-external-link-alt" aria-hidden /> View Live
                </a>
              </div>
            </div>
            <div className="proj-info">
              <h3>{p.title}</h3>
              <div className="proj-title-ar">{p.titleAr}</div>
              <p className="proj-desc">{p.description}</p>
              <p className="proj-desc-ar">{p.descriptionAr}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="proj-link">
                Visit Project <i className="fas fa-arrow-right" aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Load More */}
      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <button className="filter-btn" onClick={loadMore} style={{ padding: "14px 40px", fontSize: "1rem" }}>
            <i className="fas fa-plus" aria-hidden /> Load More Projects
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   CTA SECTION
============================================================ */
function CtaSection() {
  return (
    <section className="cta-sec">
      <div className="wrap">
        <h2>Ready to Build Something Amazing?</h2>
        <p>Let&apos;s turn your idea into a product your users will love. I typically respond within 24 hours.</p>
        <div className="btn-wrap">
          <a href="/" className="btn-white">
            <i className="fas fa-arrow-left" aria-hidden /> Back to Portfolio
          </a>
          <a href="https://wa.me/201207771639" target="_blank" rel="noopener noreferrer" className="btn-outline-white">
            <i className="fab fa-whatsapp" aria-hidden /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
============================================================ */
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft-inner">
          <a href="/" className="logo" aria-label="Go to home">ELKOK</a>
          <ul className="ft-links">
            <li><a href="/">Home</a></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/#portfolio">Portfolio</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
          <nav aria-label="Social links">
            <ul className="socials">
              <li><a href="https://github.com/x1964" target="_blank" rel="noopener noreferrer" className="soc-a" aria-label="GitHub"><i className="fab fa-github" aria-hidden /></a></li>
              <li><a href="https://linkedin.com/in/kareem-ibrahim-966957337" target="_blank" rel="noopener noreferrer" className="soc-a" aria-label="LinkedIn"><i className="fab fa-linkedin" aria-hidden /></a></li>
              <li><a href="https://x.com/kareem_ibraheem" target="_blank" rel="noopener noreferrer" className="soc-a" aria-label="Twitter"><i className="fab fa-x-twitter" aria-hidden /></a></li>
              <li><a href="https://wa.me/201207771639" target="_blank" rel="noopener noreferrer" className="soc-a" aria-label="WhatsApp"><i className="fab fa-whatsapp" aria-hidden /></a></li>
            </ul>
          </nav>
        </div>
        <p className="copy">&copy; {new Date().getFullYear()} Kareem Ibrahim. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ============================================================
   ROOT
============================================================ */
export default function AllProjectsPage() {
  const [loaderGone, setLoaderGone] = useState(false);
  useAnimateIn();

  useEffect(() => {
    const t = setTimeout(() => setLoaderGone(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <Loader gone={loaderGone} />
      <Orbs />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <ProjectsGrid />
        <CtaSection />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
