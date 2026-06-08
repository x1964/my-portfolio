"use client";
import { useState, useEffect, useRef, useCallback, type FormEvent } from "react";

/* ============================================================
   TYPES
============================================================ */
interface Skill { name: string; level: string; progress: number; icon: string; color: string; }
interface SkillCategory { title: string; icon: string; skills: Skill[]; }
interface Service { icon: string; title: string; desc: string; }
interface Project { title: string; image: string; url: string; tags: string[]; description: string; }
interface ContactItem { icon: string; label: string; value: string; href?: string; }
interface SocialLink { href: string; icon: string; label: string; }
interface Testimonial { name: string; role: string; text: string; avatar: string; rating: number; }
interface WhyMe { icon: string; title: string; desc: string; }
interface StatItem { value: string; label: string; suffix?: string; }
interface FormState { from_name: string; email: string; subject: string; message: string; }
interface Notification { msg: string; type: "success" | "error"; visible: boolean; }
interface Particle { id: number; x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; }

/* ============================================================
   DATA
============================================================ */
const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Services", id: "services" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Contact", id: "contact" },
];

const STATS: StatItem[] = [
  { value: "25", label: "Projects Completed", suffix: "+" },
  { value: "14", label: "Technologies Mastered", suffix: "" },
  { value: "100", label: "Client Satisfaction", suffix: "%" },
  { value: "2", label: "Years Experience", suffix: "+" },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: "fas fa-laptop-code",
    skills: [
      { name: "React / Next.js", level: "Expert", progress: 95, icon: "fab fa-react", color: "#0ea5e9" },
      { name: "TypeScript", level: "Expert", progress: 92, icon: "fas fa-code", color: "#3b82f6" },
      { name: "Tailwind CSS", level: "Expert", progress: 95, icon: "fas fa-wind", color: "#06b6d4" },
      { name: "JavaScript", level: "Expert", progress: 93, icon: "fab fa-js", color: "#f59e0b" },
      { name: "HTML5 & CSS3", level: "Expert", progress: 97, icon: "fab fa-html5", color: "#ef4444" },
      { name: "Framer Motion", level: "Advanced", progress: 85, icon: "fas fa-film", color: "#8b5cf6" },
    ],
  },
  {
    title: "Backend & Database",
    icon: "fas fa-server",
    skills: [
      { name: "Node.js", level: "Expert", progress: 90, icon: "fab fa-node-js", color: "#22c55e" },
      { name: "PHP / Laravel", level: "Advanced", progress: 88, icon: "fab fa-php", color: "#6366f1" },
      { name: "REST API", level: "Expert", progress: 92, icon: "fas fa-plug", color: "#10b981" },
      { name: "MySQL", level: "Advanced", progress: 87, icon: "fas fa-database", color: "#0ea5e9" },
      { name: "MongoDB", level: "Advanced", progress: 82, icon: "fas fa-leaf", color: "#22c55e" },
      { name: "JWT & OAuth", level: "Advanced", progress: 85, icon: "fas fa-shield-alt", color: "#10b981" },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "fas fa-tools",
    skills: [
      { name: "Git & GitHub", level: "Expert", progress: 95, icon: "fab fa-github", color: "#1f2937" },
      { name: "Docker", level: "Advanced", progress: 80, icon: "fab fa-docker", color: "#3b82f6" },
      { name: "Vercel / CI-CD", level: "Advanced", progress: 88, icon: "fas fa-rocket", color: "#10b981" },
      { name: "Linux CLI", level: "Advanced", progress: 85, icon: "fab fa-linux", color: "#f59e0b" },
      { name: "Figma", level: "Advanced", progress: 83, icon: "fab fa-figma", color: "#ef4444" },
      { name: "Postman", level: "Advanced", progress: 86, icon: "fas fa-paper-plane", color: "#f97316" },
    ],
  },
];

const SERVICES: Service[] = [
  { icon: "fas fa-layer-group", title: "Full-Stack Development", desc: "End-to-end web applications using React, Next.js, Node.js, and Laravel. From database design to pixel-perfect UI, I deliver complete solutions." },
  { icon: "fas fa-mobile-screen", title: "Responsive Design", desc: "Websites that look stunning and perform flawlessly on every device. Mobile-first approach ensures your users get the best experience everywhere." },
  { icon: "fas fa-pen-ruler", title: "UI/UX Design", desc: "Beautiful, intuitive interfaces designed in Figma. I focus on user journeys that convert visitors into customers." },
  { icon: "fas fa-gauge-high", title: "Performance Optimization", desc: "Lighthouse scores above 90, ~30% faster load times through code splitting, lazy loading, and advanced caching strategies." },
  { icon: "fas fa-network-wired", title: "API Development", desc: "Secure, scalable REST APIs with proper authentication, documentation, and third-party integrations that just work." },
  { icon: "fas fa-screwdriver-wrench", title: "Maintenance & Support", desc: "Ongoing support, bug fixes, feature updates, and performance monitoring to keep your product running at peak efficiency." },
];

const PROJECTS: Project[] = [
  { title: "Narqa Academy", image: "https://placehold.co/600x400/ffffff/0ea5e9?text=Narqa+Academy", url: "https://www.narqaacadmy.com/", tags: ["React", "TypeScript", "Tailwind", "Node.js"], description: "Full-featured e-learning platform with course creation, student enrollment, progress tracking, and responsive dashboard — built to scale." },
  { title: "E-Commerce Store", image: "https://placehold.co/600x400/ffffff/0ea5e9?text=E-Commerce", url: "https://x1964.github.io/buy-products/", tags: ["React", "Tailwind", "JavaScript"], description: "Product listing & shopping cart with real-time filtering, category navigation, and mobile-optimized checkout flow." },
  { title: "Mindfull Space", image: "https://placehold.co/600x400/ffffff/0ea5e9?text=Mindfull+Space", url: "https://mindfull-space.vercel.app/", tags: ["SCSS", "JavaScript", "HTML5"], description: "Mental wellness web experience with immersive scroll-driven animations. Achieved Lighthouse performance score above 90." },
  { title: "Translation App", image: "https://placehold.co/600x400/ffffff/0ea5e9?text=Translation", url: "https://x1964.github.io/Translation/", tags: ["JavaScript", "API", "CSS3"], description: "Real-time multi-language translation integrating third-party NLP API with instant results and language-pair switching." },
  { title: "Game Charging", image: "https://placehold.co/600x400/ffffff/0ea5e9?text=Game+Charging", url: "https://kareem-crypto.github.io/Game-Charging/", tags: ["HTML5", "CSS3", "JavaScript"], description: "Online game top-up storefront with product catalogue, game-ID validation, and guided payment flow UI." },
  { title: "Super Market", image: "https://placehold.co/600x400/ffffff/0ea5e9?text=Super+Market", url: "https://x1964.github.io/souper-market/", tags: ["React", "SCSS", "JavaScript"], description: "Modern supermarket web app with product browsing, cart management, and responsive design for all devices." },
];

const CONTACT_ITEMS: ContactItem[] = [
  { icon: "fas fa-envelope", label: "Email", value: "ibrahemkareem043@gmail.com", href: "mailto:ibrahemkareem043@gmail.com" },
  { icon: "fas fa-phone", label: "Phone", value: "+20 120 777 1639", href: "tel:+201207771639" },
  { icon: "fab fa-whatsapp", label: "WhatsApp", value: "+20 120 777 1639", href: "https://wa.me/201207771639" },
  { icon: "fas fa-location-dot", label: "Location", value: "Alexandria, Egypt (Remote)" },
];

const SOCIAL_LINKS: SocialLink[] = [
  { href: "https://github.com/x1964", icon: "fab fa-github", label: "GitHub" },
  { href: "https://linkedin.com/in/kareem-ibrahim-966957337", icon: "fab fa-linkedin", label: "LinkedIn" },
  { href: "https://x.com/kareem_ibraheem", icon: "fab fa-x-twitter", label: "Twitter" },
  { href: "https://wa.me/201207771639", icon: "fab fa-whatsapp", label: "WhatsApp" },
];

const TESTIMONIALS: Testimonial[] = [
  { name: "Ahmed Hassan", role: "CEO — Narqa Academy", text: "Kareem delivered our platform ahead of schedule with exceptional quality. The UI blew our users away — engagement went up 40% in the first month.", avatar: "AH", rating: 5 },
  { name: "Sara Mohamed", role: "Product Manager", text: "Professional, communicative, and genuinely passionate about his work. The e-commerce store he built us runs flawlessly and looks stunning.", avatar: "SM", rating: 5 },
  { name: "Omar Salah", role: "Founder — Mindfull Space", text: "I've worked with several developers but Kareem stands out. He doesn't just write code — he thinks about the product and user experience deeply.", avatar: "OS", rating: 5 },
];

const WHY_ME: WhyMe[] = [
  { icon: "fas fa-stopwatch", title: "Fast Delivery", desc: "Projects delivered on time, every time. Average delivery time reduced by 20% through reusable components." },
  { icon: "fas fa-comments", title: "Clear Communication", desc: "Daily updates, transparent timelines, and no surprises. I speak your language, not just code." },
  { icon: "fas fa-code-branch", title: "Clean Code", desc: "Code you can hand to any developer and they'll understand instantly. ESLint, Prettier, and proper docs included." },
  { icon: "fas fa-rotate", title: "Unlimited Revisions", desc: "I don't stop until you're 100% satisfied. Your vision is the goal, and I'll iterate until we nail it." },
  { icon: "fas fa-chart-line", title: "Results-Driven", desc: "Every line of code serves a business goal. I focus on metrics that matter: conversion, speed, engagement." },
  { icon: "fas fa-headset", title: "Lifetime Support", desc: "Even after launch, I'm here. Bug fixes, updates, optimizations — your success is my commitment." },
];


const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;overflow-x:hidden}

:root{
  /* === LUXURY GREEN & WHITE THEME === */
  --bg:#ffffff;
  --bg2:#f7fdf9;
  --bg3:#edf7f1;
  --bg4:#d4eddf;
  --card:#ffffff;
  --card-hover:#f7fdf9;

  /* Primary - Emerald Green */
  --primary:#16a34a;
  --primary-light:#22c55e;
  --primary-dark:#15803d;
  --primary-soft:#dcfce7;
  --primary-ghost:#f0fdf4;

  /* Accent - Deep Forest */
  --accent:#14532d;
  --accent-soft:#bbf7d0;
  --accent-ghost:#f0fdf4;

  /* Text */
  --tx:#0a1f14;
  --tx2:#374151;
  --tx3:#9ca3af;
  --tx-muted:#6b7280;

  /* Gradients */
  --g1:linear-gradient(135deg,#16a34a 0%,#22c55e 50%,#4ade80 100%);
  --g2:linear-gradient(135deg,#14532d 0%,#16a34a 100%);
  --g3:linear-gradient(135deg,#15803d 0%,#22c55e 100%);
  --g-hero:radial-gradient(ellipse at top right,#dcfce7 0%,#f0fdf4 30%,#ffffff 70%);

  /* Shadows */
  --sh1:0 1px 3px rgba(10,31,20,0.04);
  --sh2:0 4px 16px rgba(10,31,20,0.06);
  --sh3:0 8px 30px rgba(10,31,20,0.08);
  --sh4:0 16px 48px rgba(10,31,20,0.12);
  --sh-primary:0 4px 20px rgba(22,163,74,0.25);
  --sh-glow:0 0 40px rgba(22,163,74,0.15);

  /* Borders */
  --border:1px solid #e5f0e9;
  --border-light:1px solid #f0fdf4;
  --border-primary:1px solid rgba(22,163,74,0.2);

  /* Glass */
  --glass:rgba(255,255,255,0.85);

  --ease:cubic-bezier(.4,0,.2,1);
}

body{font-family:'Outfit',sans-serif;background:var(--bg);color:var(--tx);line-height:1.7;overflow-x:hidden;transition:all .3s var(--ease);font-weight:400}
h1,h2,h3,.logo{font-family:'Syne',sans-serif}

/* ========== ORBS BACKGROUND ========== */
.orb-wrap{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.orb{position:absolute;border-radius:50%;filter:blur(100px);animation:orbFloat 25s infinite ease-in-out}
.orb1{width:700px;height:700px;background:radial-gradient(circle,#bbf7d0,#dcfce7);opacity:.5;top:-250px;left:-200px;animation-delay:0s}
.orb2{width:600px;height:600px;background:radial-gradient(circle,#86efac,#d1fae5);opacity:.4;bottom:-200px;right:-150px;animation-delay:8s}
.orb3{width:400px;height:400px;background:radial-gradient(circle,#4ade80,#bbf7d0);opacity:.25;top:35%;left:42%;animation-delay:16s}
@keyframes orbFloat{0%,100%{transform:translate(0,0) scale(1)}25%{transform:translate(70px,-50px) scale(1.12)}50%{transform:translate(-40px,60px) scale(.94)}75%{transform:translate(25px,-25px) scale(1.06)}}

/* ========== LOADER ========== */
.loader{position:fixed;inset:0;background:var(--bg);display:flex;align-items:center;justify-content:center;z-index:9999;transition:opacity .6s,visibility .6s;flex-direction:column;gap:20px}
.loader.gone{opacity:0;visibility:hidden}
.loader-text{font-size:1.8rem;font-weight:900;color:var(--primary);letter-spacing:-1px}
.loader-text span{color:var(--accent)}
.spinner{width:50px;height:50px;border:3px solid var(--bg3);border-top-color:var(--primary);border-radius:50%;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* ========== HEADER / NAVBAR ========== */
header{position:fixed;top:0;left:0;right:0;z-index:1000;background:rgba(255,255,255,.92);backdrop-filter:blur(20px) saturate(180%);border-bottom:var(--border);padding:1rem 0;transition:all .3s var(--ease)}
header.scrolled{padding:.6rem 0;box-shadow:var(--sh3);border-bottom-color:transparent}
.nav-wrap{max-width:1280px;margin:0 auto;padding:0 24px;display:flex;justify-content:space-between;align-items:center}

.logo{font-size:1.8rem;font-weight:900;color:var(--primary);letter-spacing:-.5px;text-decoration:none;border:none;cursor:pointer;font-family:inherit;position:relative;background:none}
.logo::after{content:'.';color:var(--accent);font-size:2rem}

nav ul{display:flex;list-style:none;gap:2rem;align-items:center}
.nav-a{color:var(--tx2);text-decoration:none;font-weight:500;transition:all .3s;position:relative;font-size:.92rem;background:none;border:none;cursor:pointer;font-family:inherit;padding:6px 0}
.nav-a::before{content:'';position:absolute;bottom:0;left:0;width:0;height:2.5px;background:var(--g1);border-radius:2px;transition:width .3s var(--ease)}
.nav-a:hover,.nav-a.active{color:var(--primary)}
.nav-a:hover::before,.nav-a.active::before{width:100%}

.icon-btn{background:var(--bg3);border:var(--border);width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .3s;color:var(--tx2);font-size:1rem}
.icon-btn:hover{background:var(--primary-soft);color:var(--primary);border-color:var(--primary-light);transform:scale(1.05)}
.menu-btn{display:none;background:none;border:none;color:var(--tx);font-size:1.4rem;cursor:pointer;width:40px;height:40px;align-items:center;justify-content:center}
.ctrl{display:flex;align-items:center;gap:.75rem}

@media(max-width:768px){
  nav ul{position:fixed;top:0;right:-100%;width:280px;height:100vh;background:var(--card);flex-direction:column;justify-content:flex-start;padding-top:100px;gap:1.5rem;transition:right .4s var(--ease);box-shadow:var(--sh4);z-index:998;border-left:var(--border);list-style:none}
  nav ul.open{right:0}
  .menu-btn{display:flex}
}

/* ========== CONTAINER ========== */
.wrap{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:1}

/* ========== HERO SECTION ========== */
.hero{min-height:100vh;padding:140px 0 80px;position:relative;background:var(--g-hero);display:flex;align-items:center;overflow:hidden}
/* Dot grid pattern */
.hero::before{content:'';position:absolute;inset:0;background-image:radial-gradient(rgba(22,163,74,0.12) 1px,transparent 1px);background-size:32px 32px;pointer-events:none;z-index:0}
.hero-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:60px;align-items:center;position:relative;z-index:1}

.hero-badge{display:inline-flex;align-items:center;gap:10px;padding:10px 20px;background:var(--primary-ghost);border:var(--border-primary);border-radius:50px;color:var(--primary);font-size:.85rem;font-weight:600;margin-bottom:1.5rem;width:fit-content;position:relative;overflow:hidden}
.hero-badge .dot{width:8px;height:8px;background:var(--primary);border-radius:50%;animation:pulse-dot 2s infinite}
@keyframes pulse-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}

h1.hero-h{font-size:4.2rem;font-weight:900;line-height:1.05;margin-bottom:1.5rem;color:var(--tx);letter-spacing:-2px;position:relative}
.hero-h .primary{background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.typing-cursor{display:inline-block;width:3px;height:1em;background:var(--primary);margin-left:5px;animation:blink 1s infinite;vertical-align:middle}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}

.hero-p{font-size:1.15rem;color:var(--tx-muted);margin-bottom:2.5rem;max-width:95%;line-height:1.8}

.ctas{display:flex;gap:1rem;flex-wrap:wrap;align-items:center}
.btn{padding:14px 32px;border-radius:12px;text-decoration:none;font-weight:600;font-size:.95rem;transition:all .3s var(--ease);display:inline-flex;align-items:center;gap:10px;border:none;cursor:pointer;font-family:inherit;position:relative;overflow:hidden}
.btn-primary{background:var(--g1);color:#fff;box-shadow:var(--sh-primary);font-weight:700}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(14,165,233,0.3)}
.btn-primary::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent 0%,rgba(255,255,255,.2) 50%,transparent 100%);transform:translateX(-100%);transition:transform .6s}
.btn-primary:hover::after{transform:translateX(100%)}
.btn-outline{background:transparent;color:var(--primary);border:2px solid var(--primary);box-shadow:0 0 10px rgba(14,165,233,0.05)}
.btn-outline:hover{background:var(--primary-ghost);box-shadow:var(--sh-primary);transform:translateY(-2px)}
.btn-glass{background:var(--glass);color:var(--tx);border:var(--border);backdrop-filter:blur(10px)}
.btn-glass:hover{background:var(--primary-ghost);border-color:var(--primary-light);color:var(--primary);transform:translateY(-2px)}

.hero-img-wrap{position:relative;display:flex;align-items:center;justify-content:center}
/* Rotating green ring */
.hero-img-wrap::before{content:'';position:absolute;width:460px;height:460px;border-radius:50%;border:2px solid transparent;border-top-color:var(--primary);border-right-color:var(--primary-light);animation:ring-spin 8s linear infinite;z-index:0}
.hero-img-wrap::after{content:'';position:absolute;width:490px;height:490px;border-radius:50%;border:1px solid transparent;border-bottom-color:rgba(22,163,74,0.3);border-left-color:rgba(74,222,128,0.3);animation:ring-spin 12s linear infinite reverse;z-index:0}
@keyframes ring-spin{to{transform:rotate(360deg)}}
.hero-img-inner{width:400px;height:400px;border-radius:50%;overflow:hidden;position:relative;box-shadow:0 20px 60px rgba(22,163,74,0.2),0 0 0 4px rgba(22,163,74,0.12);border:4px solid rgba(22,163,74,0.2);animation:float-img 6s ease-in-out infinite;z-index:1}
@keyframes float-img{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
.hero-img-inner::before{content:'';position:absolute;inset:-10px;background:var(--g1);border-radius:50%;z-index:-1;opacity:.1;filter:blur(30px);animation:pulse-glow 3s ease-in-out infinite}
@keyframes pulse-glow{0%,100%{opacity:.1;transform:scale(1)}50%{opacity:.2;transform:scale(1.06)}}
.hero-img-inner img{width:100%;height:100%;object-fit:cover}

.hero-stats{display:flex;gap:2.5rem;margin-top:3rem;padding-top:2rem;border-top:var(--border);position:relative}
.hero-stat-item{text-align:center;position:relative}
.hero-stat-item::after{content:'';position:absolute;right:-1.25rem;top:50%;transform:translateY(-50%);width:1px;height:40px;background:var(--bg4);opacity:.5}
.hero-stat-item:last-child::after{display:none}
.hero-stat-num{font-size:2.4rem;font-weight:900;background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;position:relative}
.hero-stat-lbl{font-size:.85rem;color:var(--tx-muted);margin-top:.8rem;font-weight:500}

/* ========== SECTION HEADERS ========== */
.sec-hd{text-align:center;margin-bottom:4rem;position:relative}
.sec-hd::before{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:300px;height:300px;background:radial-gradient(circle,rgba(14,165,233,0.06) 0%,transparent 70%);border-radius:50%;filter:blur(40px);z-index:-1}
.sec-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 18px;background:var(--primary-ghost);border:var(--border-primary);border-radius:50px;color:var(--primary);font-size:.75rem;font-weight:700;letter-spacing:2px;margin-bottom:1rem;text-transform:uppercase;position:relative}
.sec-title{font-size:2.8rem;font-weight:900;margin-bottom:1rem;color:var(--tx);letter-spacing:-1px;position:relative}
.sec-title .primary{background:var(--g1);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.sec-desc{color:var(--tx-muted);font-size:1.05rem;max-width:550px;margin:0 auto;line-height:1.7}

/* ========== ABOUT / WHY ME ========== */
.why-sec{padding:100px 0;position:relative}
.why-sec::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,var(--primary-soft) 50%,transparent 100%)}
.why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:3rem}
.why-card{background:var(--card);border:var(--border);border-radius:20px;padding:2.2rem;transition:all .4s var(--ease);position:relative;overflow:hidden;box-shadow:var(--sh1)}
.why-card::before{content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:var(--g1);transform:scaleX(0);transform-origin:left;transition:transform .4s var(--ease)}
.why-card::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(22,163,74,0.04) 0%,transparent 60%);opacity:0;transition:opacity .3s;border-radius:20px}
.why-card:hover::before{transform:scaleX(1)}
.why-card:hover::after{opacity:1}
.why-card:hover{transform:translateY(-10px);box-shadow:0 20px 50px rgba(22,163,74,0.12);border-color:var(--primary-soft)}
.why-icon{width:60px;height:60px;background:var(--primary-ghost);border:var(--border-primary);border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:var(--primary);margin-bottom:1.5rem;transition:all .35s;position:relative;overflow:hidden}
.why-card:hover .why-icon{background:var(--g1);color:#fff;transform:scale(1.1) rotate(-5deg);box-shadow:var(--sh-primary)}
.why-icon i{position:relative;z-index:1}
.why-card h3{font-size:1.15rem;font-weight:700;margin-bottom:.6rem;color:var(--tx)}
.why-card p{color:var(--tx-muted);font-size:.92rem;line-height:1.7}

/* ========== SKILLS ========== */
.skills-sec{padding:100px 0;background:var(--bg2);position:relative}
.skills-sec::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,var(--primary-soft) 50%,transparent 100%)}
.cat-wrap{margin-bottom:3rem}
.cat-title{font-size:1.3rem;font-weight:700;margin-bottom:1.5rem;display:flex;align-items:center;gap:10px;color:var(--tx)}
.cat-title i{color:var(--primary);font-size:1.4rem;width:36px;height:36px;background:var(--primary-ghost);border:var(--border-primary);border-radius:10px;display:flex;align-items:center;justify-content:center}
.skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px}
.sk-card{background:var(--card);border:var(--border);border-radius:16px;padding:1.8rem 1.2rem;text-align:center;transition:all .3s var(--ease);position:relative;overflow:hidden;cursor:pointer;box-shadow:var(--sh1)}
.sk-card:hover{transform:translateY(-6px);border-color:var(--primary-soft);box-shadow:var(--sh2)}
.sk-icon{font-size:2.5rem;margin-bottom:1rem;display:inline-block;transition:transform .3s}
.sk-card:hover .sk-icon{transform:scale(1.15) rotate(-5deg)}
.sk-name{font-weight:700;margin-bottom:.4rem;font-size:.95rem;color:var(--tx)}
.sk-level{font-size:.75rem;color:var(--primary);display:inline-block;padding:3px 12px;background:var(--primary-ghost);border:var(--border-primary);border-radius:20px;font-weight:600}
.sk-bar-wrap{width:100%;height:6px;background:var(--bg3);border-radius:6px;margin-top:12px;overflow:hidden;position:relative}
.sk-bar{height:100%;background:var(--g1);border-radius:6px;transition:width 1.2s var(--ease);position:relative;overflow:hidden}
.sk-bar::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,.45) 50%,transparent 100%);animation:shimmer 2.2s infinite}
/* Glow on bar end */
.sk-bar::before{content:'';position:absolute;right:-4px;top:-3px;bottom:-3px;width:12px;background:radial-gradient(circle,#4ade80,transparent);border-radius:50%;animation:barGlow 2s ease-in-out infinite alternate}
@keyframes barGlow{from{opacity:.4;transform:scale(1)}to{opacity:1;transform:scale(1.3)}}
@keyframes shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}

.skills-sum{display:flex;justify-content:center;gap:2rem;margin-top:3rem;flex-wrap:wrap}
.sum-item{text-align:center;padding:1.2rem 2rem;background:var(--card);border:var(--border);border-radius:16px;min-width:160px;transition:all .3s;box-shadow:var(--sh1);position:relative;overflow:hidden}
.sum-item::before{content:'';position:absolute;bottom:0;left:0;width:100%;height:3px;background:var(--g1);transform:scaleX(0);transition:transform .3s}
.sum-item:hover{border-color:var(--primary-soft);transform:translateY(-3px);box-shadow:var(--sh2)}
.sum-item:hover::before{transform:scaleX(1)}
.sum-num{font-size:2rem;font-weight:900;color:var(--primary);line-height:1}
.sum-lbl{color:var(--tx-muted);font-size:.85rem;margin-top:.3rem;font-weight:500}

/* ========== SERVICES ========== */
.svc-sec{padding:100px 0;position:relative}
.svc-sec::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,var(--primary-soft) 50%,transparent 100%)}
.svc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:3rem}
.svc-card{background:var(--card);border:var(--border);border-radius:20px;padding:2.5rem;transition:all .4s var(--ease);position:relative;overflow:hidden;box-shadow:var(--sh1)}
.svc-card::before{content:'';position:absolute;top:0;right:0;width:150px;height:150px;background:var(--primary-ghost);border-radius:0 0 0 150px;opacity:.5;transition:all .4s}
.svc-card:hover::before{width:200px;height:200px;opacity:.8;background:var(--primary-soft)}
.svc-card:hover{transform:translateY(-8px);box-shadow:var(--sh3);border-color:var(--primary-soft)}
.svc-icon{width:64px;height:64px;background:var(--primary-ghost);border:var(--border-primary);border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem;font-size:1.6rem;color:var(--primary);position:relative;transition:all .3s;overflow:hidden}
.svc-card:hover .svc-icon{background:var(--primary);color:#fff;transform:scale(1.1) rotate(-5deg);box-shadow:var(--sh-primary)}
.svc-icon i{position:relative;z-index:1}
.svc-card h3{font-size:1.2rem;margin-bottom:.8rem;font-weight:700;color:var(--tx);position:relative}
.svc-card p{color:var(--tx-muted);line-height:1.8;font-size:.92rem;position:relative}

/* ========== PORTFOLIO ========== */
.port-sec{padding:100px 0;background:var(--bg2);position:relative}
.port-sec::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,var(--primary-soft) 50%,transparent 100%)}
.port-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:3rem}
.proj-card{background:var(--card);border:var(--border);border-radius:24px;overflow:hidden;transition:all .5s var(--ease);position:relative;cursor:pointer;box-shadow:var(--sh1);display:flex;flex-direction:column}
.proj-card::after{content:'';position:absolute;inset:0;border-radius:24px;border:2px solid transparent;transition:border-color .4s var(--ease);pointer-events:none;z-index:3}
.proj-card:hover{transform:translateY(-12px) scale(1.01);box-shadow:0 24px 60px rgba(22,163,74,0.18)}
.proj-card:hover::after{border-color:var(--primary-light)}

.proj-img{width:100%;height:220px;overflow:hidden;position:relative;background:var(--bg3)}
.proj-img img{width:100%;height:100%;object-fit:cover;transition:transform .8s var(--ease)}
.proj-card:hover .proj-img img{transform:scale(1.12)}

/* Green gradient shimmer effect on image */
.proj-img::after{content:'';position:absolute;inset:0;background:linear-gradient(45deg,rgba(22,163,74,0) 0%,rgba(22,163,74,0.08) 50%,rgba(22,163,74,0) 100%);transform:translateX(-100%);transition:none;z-index:1}
.proj-card:hover .proj-img::after{transform:translateX(100%);transition:transform .9s ease}

.proj-overlay{position:absolute;inset:0;background:linear-gradient(180deg,transparent 20%,rgba(10,31,20,.9) 100%);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .4s;z-index:2}
.proj-card:hover .proj-overlay{opacity:1}
.proj-link-overlay{background:#fff;color:var(--primary);padding:12px 26px;border-radius:50px;text-decoration:none;font-weight:700;font-size:.9rem;display:inline-flex;align-items:center;gap:8px;transform:translateY(24px) scale(0.9);transition:all .4s var(--ease);border:none;cursor:pointer;box-shadow:var(--sh3)}
.proj-card:hover .proj-link-overlay{transform:translateY(0) scale(1)}
.proj-link-overlay:hover{background:var(--primary);color:#fff;transform:scale(1.05) !important}

/* Floating tag badge on image */
.proj-num{position:absolute;top:14px;left:14px;width:36px;height:36px;background:var(--g1);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;font-size:.8rem;z-index:3;box-shadow:var(--sh-primary);transform:translateY(-50px) rotate(-180deg);opacity:0;transition:all .4s var(--ease)}
.proj-card:hover .proj-num{transform:translateY(0) rotate(0deg);opacity:1}

.proj-info{padding:1.6rem;flex:1;display:flex;flex-direction:column;position:relative}
.proj-info::before{content:'';position:absolute;top:0;left:1.6rem;right:1.6rem;height:1px;background:linear-gradient(90deg,transparent,var(--primary-soft),transparent)}
.proj-info h3{font-size:1.15rem;margin-bottom:.6rem;font-weight:700;color:var(--tx)}
.proj-desc{color:var(--tx-muted);font-size:.88rem;line-height:1.6;margin-bottom:1rem;flex:1}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:1.2rem}
.tag{padding:5px 12px;background:var(--primary-ghost);border:var(--border-primary);border-radius:20px;font-size:.75rem;color:var(--primary);font-weight:600;transition:all .25s;position:relative;overflow:hidden}
.tag::before{content:'';position:absolute;inset:0;background:var(--g1);opacity:0;transition:opacity .25s}
.tag:hover{color:#fff;transform:translateY(-2px) scale(1.05);box-shadow:var(--sh-primary)}
.tag:hover::before{opacity:1}
.tag span{position:relative;z-index:1}

.proj-link{display:inline-flex;align-items:center;gap:10px;background:var(--g1);color:#fff;padding:12px 24px;border-radius:50px;text-decoration:none;font-weight:700;font-size:.9rem;transition:all .3s var(--ease);width:fit-content;border:none;cursor:pointer;box-shadow:var(--sh-primary);position:relative;overflow:hidden}
.proj-link::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent 0%,rgba(255,255,255,.25) 50%,transparent 100%);transform:translateX(-100%);transition:transform .6s}
.proj-link:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(22,163,74,0.35);gap:14px}
.proj-link:hover::after{transform:translateX(100%)}

.port-cta{text-align:center;margin-top:3rem}

/* ========== TESTIMONIALS ========== */
.testi-sec{padding:100px 0;position:relative}
.testi-sec::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,var(--primary-soft) 50%,transparent 100%)}
.testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:3rem}
.testi-card{background:var(--card);border:var(--border);border-radius:20px;padding:2rem;transition:all .4s var(--ease);position:relative;box-shadow:var(--sh1);overflow:hidden}
.testi-card::before{content:'';position:absolute;top:0;right:0;width:100px;height:100px;background:var(--primary-ghost);border-radius:0 0 0 100px;opacity:.3;transition:all .4s}
.testi-card:hover::before{width:140px;height:140px;opacity:.5}
.testi-card:hover{transform:translateY(-6px);box-shadow:var(--sh3);border-color:var(--primary-soft)}
.testi-quote{font-size:2.5rem;color:var(--primary);line-height:1;margin-bottom:1rem;opacity:.15;font-weight:900;position:relative}
.testi-text{color:var(--tx2);line-height:1.8;margin-bottom:1.5rem;font-size:.95rem;font-style:italic;position:relative}
.testi-stars{color:#f59e0b;font-size:.9rem;margin-bottom:1.2rem;letter-spacing:2px;position:relative}
.testi-author{display:flex;align-items:center;gap:1rem;position:relative}
.testi-avatar{width:48px;height:48px;border-radius:50%;background:var(--g1);display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;font-size:.9rem;flex-shrink:0;box-shadow:var(--sh-primary);position:relative;overflow:hidden}
.testi-avatar::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent 0%,rgba(255,255,255,.2) 100%)}
.testi-name{font-weight:700;font-size:.95rem;color:var(--tx);position:relative}
.testi-role{color:var(--tx-muted);font-size:.82rem;position:relative}

/* ========== CTA BANNER ========== */
.cta-banner{background:var(--g2);padding:5rem 0;text-align:center;position:relative;overflow:hidden;margin-top:60px}
.cta-banner::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")}
.cta-banner::after{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:500px;height:500px;background:radial-gradient(circle,rgba(255,255,255,0.08) 0%,transparent 70%);border-radius:50%;filter:blur(60px);pointer-events:none}
.cta-banner h2{font-size:2.8rem;font-weight:900;color:#fff;margin-bottom:1rem;position:relative;z-index:1;letter-spacing:-1px}
.cta-banner p{color:rgba(255,255,255,.85);font-size:1.1rem;margin-bottom:2rem;position:relative;z-index:1;max-width:500px;margin-left:auto;margin-right:auto;line-height:1.7}
.btn-white{background:#fff;color:var(--primary);border:none;padding:14px 32px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;transition:all .3s var(--ease);display:inline-flex;align-items:center;gap:10px;text-decoration:none;position:relative;z-index:1;overflow:hidden;box-shadow:var(--sh3)}
.btn-white:hover{background:var(--tx);color:#fff;transform:translateY(-2px)}
.btn-outline-white{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.4);padding:14px 32px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;transition:all .3s var(--ease);display:inline-flex;align-items:center;gap:10px;text-decoration:none;position:relative;z-index:1}
.btn-outline-white:hover{background:#fff;color:var(--primary);border-color:#fff}
.cta-banner .btn-wrap{position:relative;z-index:1;display:flex;gap:1rem;justify-content:center;flex-wrap:wrap}

/* ========== CONTACT ========== */
.ct-sec{padding:100px 0;background:var(--bg2);position:relative}
.ct-sec::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,var(--primary-soft) 50%,transparent 100%)}
.ct-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:50px;margin-top:3rem}
.ct-info h3{font-size:1.8rem;margin-bottom:1rem;font-weight:800;color:var(--tx);letter-spacing:-.5px;position:relative}
.ct-info>p{color:var(--tx-muted);margin-bottom:2rem;line-height:1.8;font-size:1rem}
.ct-item{display:flex;align-items:center;gap:1rem;margin-bottom:1.2rem;padding:1.1rem;background:var(--card);border:var(--border);border-radius:14px;transition:all .3s;cursor:pointer;text-decoration:none;box-shadow:var(--sh1);position:relative;overflow:hidden}
.ct-item::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--g1);transform:scaleY(0);transition:transform .3s;transform-origin:top}
.ct-item:hover{border-color:var(--primary-soft);transform:translateX(5px);box-shadow:var(--sh2)}
.ct-item:hover::before{transform:scaleY(1)}
.ct-icon{width:48px;height:48px;background:var(--primary-ghost);border:var(--border-primary);border-radius:12px;display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:1.2rem;flex-shrink:0;transition:all .3s}
.ct-item:hover .ct-icon{background:var(--primary);color:#fff}
.ct-item h4{font-weight:700;margin-bottom:.15rem;color:var(--tx);font-size:.95rem;position:relative}
.ct-item p{color:var(--tx-muted);margin:0;font-size:.88rem;position:relative}

.ct-form{background:var(--card);border:var(--border);border-radius:20px;padding:2.5rem;box-shadow:var(--sh2);position:relative;overflow:hidden}
.ct-form::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:var(--g1);border-radius:20px 20px 0 0}
.fg{margin-bottom:1.3rem}
.fg label{display:block;margin-bottom:.5rem;font-weight:600;color:var(--tx);font-size:.9rem}
.fc{width:100%;padding:13px 16px;background:var(--bg2);border:var(--border);border-radius:10px;color:var(--tx);font-family:inherit;font-size:.95rem;transition:all .3s;outline:none}
.fc:focus{border-color:var(--primary-light);box-shadow:0 0 0 3px var(--primary-ghost),0 0 20px rgba(14,165,233,0.08);background:var(--bg)}
.fc::placeholder{color:var(--tx3)}
textarea.fc{resize:vertical;min-height:140px}

/* ========== FOOTER ========== */
footer{background:var(--accent);padding:3rem 0;text-align:center;position:relative;overflow:hidden;border-top:var(--border)}
.ft-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:2rem;margin-bottom:1.5rem;position:relative}
footer .logo{color:#fff}
footer .logo::after{color:var(--primary-light)}
.ft-links{display:flex;gap:2rem;list-style:none;position:relative}
.ft-links a{color:rgba(255,255,255,.6);text-decoration:none;font-size:.9rem;transition:color .3s;position:relative}
.ft-links a::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:1px;background:var(--primary-light);transition:width .3s}
.ft-links a:hover{color:var(--primary-light)}
.ft-links a:hover::after{width:100%}
.socials{display:flex;gap:.75rem;list-style:none;position:relative}
.soc-a{width:44px;height:44px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-radius:10px;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.7);text-decoration:none;transition:all .3s;font-size:1.1rem;position:relative;overflow:hidden}
.soc-a::before{content:'';position:absolute;inset:0;background:var(--g1);opacity:0;transition:opacity .3s}
.soc-a:hover{background:var(--primary);border-color:var(--primary);color:#fff;transform:translateY(-3px);box-shadow:var(--sh-primary)}
.soc-a:hover::before{opacity:.1}
.soc-a i{position:relative;z-index:1}
.copy{color:rgba(255,255,255,.5);font-size:.9rem;position:relative}

/* ========== SCROLL TOP ========== */
.scroll-top{position:fixed;bottom:25px;right:25px;width:48px;height:48px;background:var(--g1);border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;opacity:0;visibility:hidden;transition:all .3s;z-index:999;border:none;box-shadow:var(--sh-primary);font-size:1.1rem;position:relative;overflow:hidden;font-weight:700}
.scroll-top::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent 0%,rgba(255,255,255,.3) 50%,transparent 100%);transform:translateX(-100%);transition:transform .6s}
.scroll-top.show{opacity:1;visibility:visible}
.scroll-top:hover{transform:translateY(-5px);box-shadow:0 12px 35px rgba(14,165,233,0.35)}
.scroll-top:hover::before{transform:translateX(100%)}
.scroll-top i{position:relative;z-index:1}

/* ========== NOTIFICATION ========== */
@keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(50px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
.notif{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);color:#fff;padding:14px 24px;border-radius:12px;display:flex;align-items:center;gap:12px;z-index:10000;box-shadow:var(--sh4);animation:slideUp .3s ease;font-weight:600;min-width:320px;max-width:500px;font-size:.95rem}
.notif-ok{background:var(--g1);box-shadow:var(--sh-primary)}
.notif-err{background:linear-gradient(135deg,#ef4444,#dc2626);box-shadow:0 4px 20px rgba(239,68,68,0.3)}

/* ========== ANIMATIONS ========== */
.anim{opacity:0;transform:translateY(40px) scale(0.97);transition:opacity .75s var(--ease),transform .75s var(--ease)}
.anim.vis{opacity:1;transform:translateY(0) scale(1)}
/* Staggered children */
.port-grid .anim:nth-child(1){transition-delay:.05s}
.port-grid .anim:nth-child(2){transition-delay:.15s}
.port-grid .anim:nth-child(3){transition-delay:.25s}
.port-grid .anim:nth-child(4){transition-delay:.1s}
.port-grid .anim:nth-child(5){transition-delay:.2s}
.port-grid .anim:nth-child(6){transition-delay:.3s}
.why-grid .anim:nth-child(1){transition-delay:.0s}
.why-grid .anim:nth-child(2){transition-delay:.1s}
.why-grid .anim:nth-child(3){transition-delay:.2s}
.why-grid .anim:nth-child(4){transition-delay:.05s}
.why-grid .anim:nth-child(5){transition-delay:.15s}
.why-grid .anim:nth-child(6){transition-delay:.25s}
.svc-grid .anim:nth-child(1){transition-delay:.0s}
.svc-grid .anim:nth-child(2){transition-delay:.08s}
.svc-grid .anim:nth-child(3){transition-delay:.16s}
.svc-grid .anim:nth-child(4){transition-delay:.04s}
.svc-grid .anim:nth-child(5){transition-delay:.12s}
.svc-grid .anim:nth-child(6){transition-delay:.2s}
/* Floating dots pattern */
@keyframes rise-dot{0%{transform:translateY(0) scale(1);opacity:.6}100%{transform:translateY(-120px) scale(0);opacity:0}}
.proj-card:hover .proj-info::after{content:'';}

/* ========== RESPONSIVE ========== */
@media(max-width:1024px){
  .hero-grid{grid-template-columns:1fr;gap:40px;text-align:center}
  .hero-p{max-width:100%}
  .hero-stats{justify-content:center}
  .why-grid,.svc-grid,.port-grid,.testi-grid{grid-template-columns:repeat(2,1fr)}
  .hero-img-inner{width:300px;height:300px;margin:0 auto}
  .hero-stat-item::after{display:none}
  .ct-grid{grid-template-columns:1fr}
}
@media(max-width:768px){
  h1.hero-h{font-size:2.6rem}
  .hero-p{font-size:1rem}
  .sec-title{font-size:2.2rem}
  .why-grid,.svc-grid,.port-grid,.testi-grid{grid-template-columns:1fr}
  .ft-inner{flex-direction:column;text-align:center}
  .cta-banner h2{font-size:2rem}
  .cta-banner{padding:3rem 0}
  .skills-grid{grid-template-columns:repeat(2,1fr)}
  .hero-stats{gap:1.5rem}
}
@media(max-width:480px){
  h1.hero-h{font-size:2.2rem}
  .ctas{flex-direction:column;width:100%}
  .btn{width:100%;justify-content:center}
  .skills-grid{grid-template-columns:1fr}
  .hero-stats{flex-wrap:wrap;gap:1rem}
  .hero-stat-num{font-size:1.8rem}
  .cta-banner .btn-wrap{flex-direction:column;width:100%;padding:0 20px}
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

function useSkillsAnimation() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const animated = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !animated.current) {
            animated.current = true;
            const bars = section.querySelectorAll<HTMLElement>(".sk-bar");
            bars.forEach((bar) => {
              const w = bar.dataset.width ?? "0%";
              bar.style.width = "0%";
              setTimeout(() => {
                bar.style.width = w;
              }, 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  return sectionRef;
}

function useTypingEffect(text: string, speed: number = 100) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayed, done };
}

function useCounter(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            setStarted(true);
            let start = 0;
            const increment = end / (duration / 16);
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                setCount(end);
                clearInterval(timer);
              } else {
                setCount(Math.floor(start));
              }
            }, 16);
          }
        });
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration, started]);

  return { count, ref };
}

/* ============================================================
   ORBS BACKGROUND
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

/* ============================================================
   SMALL COMPONENTS
============================================================ */
function Loader({ gone }: { gone: boolean }) {
  return (
    <div className={`loader${gone ? " gone" : ""}`} role="status" aria-label="Loading">
      <div className="loader-text">ELKOK<span>.</span></div>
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

function Toast({ n, onClose }: { n: Notification; onClose: () => void }) {
  useEffect(() => {
    if (!n.visible) return;
    const t = setTimeout(onClose, 5000);
    return () => clearTimeout(t);
  }, [n.visible, onClose]);
  if (!n.visible) return null;
  return (
    <div className={`notif ${n.type === "success" ? "notif-ok" : "notif-err"}`} role="alert" aria-live="polite">
      <i className={`fas ${n.type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}`} aria-hidden />
      <span>{n.msg}</span>
      <button onClick={onClose} style={{ background: "none", border: "none", color: "inherit", fontSize: 20, cursor: "pointer", marginLeft: "auto" }} aria-label="Close">×</button>
    </div>
  );
}

function SectionHeader({ badge, title, highlight, description }: { badge: string; title: string; highlight: string; description: string }) {
  return (
    <div className="sec-hd">
      <span className="sec-badge">{badge}</span>
      <h2 className="sec-title">{title} <span className="primary">{highlight}</span></h2>
      <p className="sec-desc">{description}</p>
    </div>
  );
}

/* ============================================================
   SECTIONS
============================================================ */
function Hero({ scrollTo }: { scrollTo: (id: string) => void }) {
  const { displayed: typedName, done: nameDone } = useTypingEffect("Kareem", 150);
  const { displayed: typedRole, done: roleDone } = useTypingEffect("Full Stack Developer", nameDone ? 100 : 999999);

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-txt anim">
            <span className="hero-badge"><span className="dot" /> <span>Available for Freelance & Full-Time</span></span>
            <h1 className="hero-h">
              Hi, I&apos;m <span className="primary">{typedName}</span>{!nameDone && <span className="typing-cursor" />}<br />
              <span style={{ color: "var(--tx2)" }}>{roleDone ? typedRole : typedRole}{!roleDone && nameDone && <span className="typing-cursor" />}</span>
            </h1>
            <p className="hero-p">
              I build production-ready web applications that solve real business problems.
              With 2+ years of experience and 6+ shipped client projects, I specialize in turning
              ideas into scalable, high-performance products using React, Next.js, TypeScript, and Node.js.
            </p>
            <div className="ctas">
              <button className="btn btn-primary" onClick={() => scrollTo("contact")}>
                <i className="fas fa-paper-plane" aria-hidden /> Start Your Project
              </button>
              <button className="btn btn-outline" onClick={() => scrollTo("portfolio")}>
                <i className="fas fa-briefcase" aria-hidden /> View My Work
              </button>
        <a href="/cv/kareem_ibrahem.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-glass" > <i className="fas fa-download" aria-hidden />
  {" "}Download CV
</a>
            </div>
            <div className="hero-stats">
              {STATS.map((s) => (
                <div key={s.label} className="hero-stat-item">
                  <div className="hero-stat-num">{s.value}{s.suffix}</div>
                  <div className="hero-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-img-wrap anim">
            <div className="hero-img-inner">
              <img src="/me.png" alt="Kareem Ibrahim - Full Stack Developer" width={400} height={400} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="why-sec">
      <div className="wrap">
        <SectionHeader
          badge="ABOUT ME"
          title="Why Work"
          highlight="With Me"
          description="Not just a developer — a partner who cares about your success as much as you do."
        />
        <div className="why-grid">
          {WHY_ME.map((w) => (
            <div key={w.title} className="why-card anim">
              <div className="why-icon" aria-hidden><i className={w.icon} /></div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const secRef = useSkillsAnimation();
  return (
    <section id="skills" className="skills-sec" ref={secRef}>
      <div className="wrap">
        <SectionHeader
          badge="TECHNOLOGIES"
          title="My"
          highlight="Tech Stack"
          description="A comprehensive set of technologies and tools I use to build modern, high-performance web applications"
        />

        {SKILL_CATEGORIES.map((cat) => (
          <div key={cat.title} className="cat-wrap anim">
            <div className="cat-title">
              <i className={cat.icon} aria-hidden />
              <span>{cat.title}</span>
            </div>
            <div className="skills-grid">
              {cat.skills.map((sk) => (
                <div key={sk.name} className="sk-card">
                  <div className="sk-icon" style={{ color: sk.color }}>
                    <i className={sk.icon} aria-hidden />
                  </div>
                  <div className="sk-name">{sk.name}</div>
                  <div className="sk-level">{sk.level}</div>
                  <div className="sk-bar-wrap">
                    <div className="sk-bar" data-width={`${sk.progress}%`} style={{ width: `${sk.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="skills-sum">
          {[{ v: "14+", l: "Technologies" }, { v: "2+", l: "Years Experience" }, { v: "25+", l: "Projects Shipped" }, { v: "100%", l: "Client Satisfaction" }].map((x) => (
            <div key={x.l} className="sum-item anim">
              <div className="sum-num">{x.v}</div>
              <div className="sum-lbl">{x.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="svc-sec">
      <div className="wrap">
        <SectionHeader
          badge="WHAT I OFFER"
          title="Professional"
          highlight="Services"
          description="Comprehensive technical solutions designed specifically to meet your needs and achieve your digital goals"
        />
        <div className="svc-grid">
          {SERVICES.map((s) => (
            <article key={s.title} className="svc-card anim">
              <div className="svc-icon" aria-hidden>
                <i className={s.icon} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="port-sec">
      <div className="wrap">
        <SectionHeader
          badge="PORTFOLIO"
          title="Featured"
          highlight="Projects"
          description="A collection of my latest and best projects — real products, real users, real results"
        />
        <div className="port-grid">
        {PROJECTS.map((p, i) => (
            <article key={p.title} className="proj-card anim">
              <div className="proj-img">
                <img src={p.image} alt={p.title} loading="lazy" width={600} height={400} />
                <div className="proj-overlay">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="proj-link-overlay">
                    <i className="fas fa-external-link-alt" aria-hidden /> Visit Live Site
                  </a>
                </div>
                <div className="proj-num">{String(i+1).padStart(2,'0')}</div>
              </div>
              <div className="proj-info">
                <h3>{p.title}</h3>
                <p className="proj-desc">{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => <span key={t} className="tag"><span>{t}</span></span>)}
                </div>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="proj-link">
                  View Project <i className="fas fa-arrow-right" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="port-cta">
          <a href="/projects" className="btn btn-primary" style={{ marginRight: "1rem" }}>
            <i className="fas fa-th-large" aria-hidden /> View All Projects
          </a>
          <a href="https://github.com/x1964" target="_blank" rel="noopener noreferrer" className="btn btn-glass">
            <i className="fab fa-github" aria-hidden /> View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="testi-sec">
      <div className="wrap">
        <SectionHeader
          badge="CLIENT REVIEWS"
          title="What Clients"
          highlight="Say"
          description="Real feedback from people I've had the pleasure of working with — results that speak for themselves"
        />
        <div className="testi-grid">
          {TESTIMONIALS.map((t) => (
            <article key={t.name} className="testi-card anim">
              <div className="testi-quote">&ldquo;</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-stars">{"★".repeat(t.rating)}</div>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner({ scrollTo }: { scrollTo: (id: string) => void }) {
  return (
    <div className="cta-banner">
      <h2>Ready to Build Something <span style={{ color: "#fff" }}>Amazing?</span></h2>
      <p>Let&apos;s turn your idea into a product your users will love. I typically respond within 24 hours.</p>
      <div className="btn-wrap">
        <button className="btn-white" onClick={() => scrollTo("contact")}>
          <i className="fas fa-rocket" aria-hidden /> Start a Project
        </button>
        <a href="https://wa.me/201207771639" target="_blank" rel="noopener noreferrer" className="btn-outline-white">
          <i className="fab fa-whatsapp" aria-hidden /> Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}


function Contact() {
  const [form, setForm] = useState<FormState>({ from_name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [notif, setNotif] = useState<Notification>({ msg: "", type: "success", visible: false });

  const show = useCallback((msg: string, type: "success" | "error") => {
    setNotif({ msg, type, visible: true });
  }, []);

  const closeNotif = useCallback(() => setNotif((p) => ({ ...p, visible: false })), []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { from_name, email, subject, message } = form;
    if (!from_name || !email || !subject || !message) { show("Please fill in all fields", "error"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show("Please enter a valid email address", "error"); return; }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      const mailto = `mailto:ibrahemkareem043@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${from_name}
Email: ${email}

${message}`)}`;
      window.location.href = mailto;
      show("Opening your email client to send the message!", "success");
      setForm({ from_name: "", email: "", subject: "", message: "" });
    } catch {
      show("Failed to send message. Please try again later.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="ct-sec">
      <div className="wrap">
        <SectionHeader
          badge="GET IN TOUCH"
          title="Let's Build"
          highlight="Together"
          description="Have a project or idea? I'm here to help. Reach out and let's create something extraordinary."
        />
        <div className="ct-grid">
          <div className="ct-info anim">
            <h3>Contact Information</h3>
            <p>I'm available for freelance projects, full-time roles, and collaborations. Based in Alexandria, Egypt — working remotely worldwide.</p>
            {CONTACT_ITEMS.map((c) => (
              <a key={c.label} href={c.href || "#"} className="ct-item" target={c.href?.startsWith('http') ? "_blank" : undefined} rel={c.href?.startsWith('http') ? "noopener noreferrer" : undefined}>
                <div className="ct-icon" aria-hidden><i className={c.icon} /></div>
                <div>
                  <h4>{c.label}</h4>
                  <p>{c.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="ct-form anim">
            <form onSubmit={handleSubmit} noValidate>
              <div className="fg">
                <label htmlFor="from_name">Full Name</label>
                <input id="from_name" type="text" className="fc" placeholder="John Doe" value={form.from_name} onChange={(e) => setForm((p) => ({ ...p, from_name: e.target.value }))} required />
              </div>
              <div className="fg">
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" className="fc" placeholder="john@example.com" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
              </div>
              <div className="fg">
                <label htmlFor="subject">Subject</label>
                <input id="subject" type="text" className="fc" placeholder="Project Inquiry" value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} required />
              </div>
              <div className="fg">
                <label htmlFor="message">Message</label>
                <textarea id="message" className="fc" placeholder="Tell me about your project, timeline, and budget..." value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
                {loading ? <><i className="fas fa-spinner fa-spin" aria-hidden /> Sending...</> : <><i className="fas fa-paper-plane" aria-hidden /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Toast n={notif} onClose={closeNotif} />
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft-inner">
          <span className="logo">ELKOK</span>
          <ul className="ft-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <nav aria-label="Social links">
            <ul className="socials">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="soc-a" aria-label={s.label}>
                    <i className={s.icon} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="copy">&copy; {new Date().getFullYear()} Kareem Ibrahim. All rights reserved. Built with React & Next.js.</p>
      </div>
    </footer>
  );
}

/* ============================================================
   NAVBAR
============================================================ */
function Navbar({ scrollTo }: { scrollTo: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const secs = document.querySelectorAll<HTMLElement>("section[id]");
      let cur = "home";
      secs.forEach((s) => {
        if (window.scrollY + 250 >= s.offsetTop && window.scrollY + 250 < s.offsetTop + s.clientHeight) cur = s.id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => { scrollTo(id); setMenuOpen(false); };

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="nav-wrap">
        <button className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Go to top">ELKOK</button>
        <nav aria-label="Main navigation">
          <ul className={menuOpen ? "open" : ""} id="nav-menu">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <button className={`nav-a${active === l.id ? " active" : ""}`} onClick={() => go(l.id)} aria-current={active === l.id ? "page" : undefined}>
                  {l.label}
                </button>
              </li>
            ))}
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
   ROOT
============================================================ */
export default function PortfolioPage() {
  const [loaderGone, setLoaderGone] = useState(false);
  useAnimateIn();

  useEffect(() => {
    const t = setTimeout(() => setLoaderGone(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <Loader gone={loaderGone} />
      <Orbs />
      <Navbar scrollTo={scrollTo} />
      <main>
        <Hero scrollTo={scrollTo} />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Testimonials />
        <CtaBanner scrollTo={scrollTo} />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
