"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Code2, 
  CheckCircle2, 
  Building2, 
  Award, 
  GraduationCap, 
  BookOpen, 
  School, 
  Heart, 
  Sparkles, 
  Users, 
  Mic, 
  Send, 
  Mail, 
  Download, 
  ExternalLink, 
  ChevronUp, 
  Gamepad2, 
  FileText, 
  Wrench, 
  Cpu, 
  Server, 
  Smartphone, 
  Layers, 
  Cloud, 
  ShieldCheck, 
  Terminal, 
  Calendar, 
  Database, 
  Lock, 
  BarChart3, 
  LayoutDashboard,
  Menu,
  X,
  Laptop,
  Calculator,
  DollarSign,
  Briefcase,
  FileCheck,
  Dumbbell,
  RefreshCw,
  Utensils
} from "lucide-react";
import GtaModal from "./GtaModal";
import { ModeToggleSwitch, SoundMuteButton } from "./GtaLayout";
import { gtaSound } from "@/utils/gtaSounds";

// -------------------------------------------------------------
// TYPES & DATA DEFINITIONS
// -------------------------------------------------------------
interface HighlightItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export interface SimpleCardItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeColor?: string;
  badgeTextColor?: string;
  description: string;
  image: string;
  mobileImage?: string;
  modalImage?: string;
  modalImages?: string[];
  modalImageTitle?: string;
  overview: string;
  highlights: HighlightItem[];
  tags: string[];
  githubLinks?: { label: string; url: string }[];
  badgeLinks?: { label: string; url: string }[];
  badgeUrl?: string;
  link?: string;
  demoUrl?: string;
  githubUrl?: string;
  isCompact?: boolean;
}

// ABOUT CARDS DATA
const WORK_EXPERIENCES: SimpleCardItem[] = [
  {
    id: "work-associate",
    title: "GIENTECH (UOB INTERMARK)",
    subtitle: "Test Analyst Associate (Sep 2026 – Present)",
    badge: "FULL-TIME",
    badgeColor: "bg-[#fabb15]",
    badgeTextColor: "text-black",
    description: "Enterprise software quality assurance & automated regression testing for UOB financial applications.",
    image: "/Gientech_Selenium.webp",
    modalImages: [
      "/Gientech_Intermark.webp",
      "/Gientech_Selenium.webp",
      "/Gientech_Tosca.webp",
      "/Gientech_Training.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Software Test Analyst Associate at GienTech embedded in UOB banking operations at Intermark Tower Kuala Lumpur. Managing enterprise-level automated testing, regression suites, API validation, and banking application test execution using Selenium WebDriver, Tricentis Tosca, and Perfecto Mobile Cloud.",
    highlights: [
      {
        title: "Enterprise Test Automation & Regression",
        desc: "Executing automated regression suites and functional validation for UOB digital banking applications.",
        icon: <ShieldCheck className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Tricentis Tosca AS1 & AS2 Test Suites",
        desc: "Designing scalable model-based GUI/API automated test modules with centralized Test Data Management.",
        icon: <CheckCircle2 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Selenium WebDriver & Java Pipelines",
        desc: "Authoring Page Object Model (POM) test automation suites with Maven build and CI/CD execution runners.",
        icon: <Code2 className="w-4 h-4 text-[#2ecc71]" />
      }
    ],
    tags: ["Gientech", "UOB Intermark", "Test Analyst", "Tricentis Tosca", "Selenium WebDriver", "Banking QA"]
  },
  {
    id: "work-freelance",
    title: "FREELANCE SOFTWARE ENGINEER",
    subtitle: "Full-Stack Web & Mobile Developer (2022 – Present)",
    badge: "FULL-STACK",
    badgeColor: "bg-[#2ecc71]",
    badgeTextColor: "text-black",
    description: "Developing custom web portals, mobile apps, and database systems for SME clients.",
    image: "/Hazeeq_PC.webp",
    modalImages: ["/Hazeeq_PC.webp", "/RCMS_home.png", "/RCMS_login.png"],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Independent software engineering contractor specializing in modern Laravel, React, Next.js, and Flutter cross-platform applications.",
    highlights: [
      {
        title: "Custom Full-Stack Web Development",
        desc: "Built custom Laravel 10 MVC portals and Next.js applications integrated with MySQL/PostgreSQL.",
        icon: <Code2 className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Cross-Platform Mobile Apps",
        desc: "Engineered Flutter mobile applications for iOS & Android with Firebase real-time sync.",
        icon: <Smartphone className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Client System Delivery",
        desc: "Delivered e-commerce platforms, booking engines, and CRM management dashboards for local businesses.",
        icon: <Building2 className="w-4 h-4 text-[#2ecc71]" />
      }
    ],
    tags: ["Laravel 10", "React / Next.js", "Flutter Mobile", "Tailwind CSS", "MySQL", "REST API"]
  },
  {
    id: "work-intern",
    title: "GIENTECH (UOB PROJECT)",
    subtitle: "Software QA & Test Analyst Intern (Mac 2026 – Aug 2026)",
    badge: "INTERNSHIP",
    badgeColor: "bg-[#4a90e2]",
    badgeTextColor: "text-white",
    description: "Enterprise software quality assurance & automated testing internship for UOB financial applications.",
    image: "/Gientech_Training.webp",
    modalImages: [
      "/Gientech_Training.webp",
      "/Gientech_Intermark.webp",
      "/Gientech_Tosca.webp",
      "/Gientech_Selenium.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "6-month corporate internship embedded in GienTech's Quality Assurance delivery team at UOB Intermark Tower Kuala Lumpur. Managed end-to-end automated test execution across web and mobile banking solutions.",
    highlights: [
      {
        title: "Perfecto Mobile Cloud Test Automation",
        desc: "Executed real-device iOS and Android test automation on Perfecto Cloud infrastructure.",
        icon: <Smartphone className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Tricentis Tosca AS1 & AS2 Test Suites",
        desc: "Built model-based GUI/API automated test scripts and managed centralized Test Data Service (TDS).",
        icon: <CheckCircle2 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Selenium WebDriver & Maven Build Runners",
        desc: "Created Java Page Object Model (POM) automated test suites integrated into CI/CD build runners.",
        icon: <Code2 className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "UOB Intermark Corporate Delivery",
        desc: "Collaborated in Agile sprint planning, defect logging, and UAT sign-off documentation for banking releases.",
        icon: <Building2 className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Tricentis Tosca AS1/AS2", "Perfecto Mobile Cloud", "Selenium WebDriver", "Java / Maven", "Banking QA", "Agile Sprints"]
  },
  {
    id: "work-skechers",
    isCompact: true,
    title: "SKECHERS RETAIL CREW",
    subtitle: "Sales Associate & Customer Service Crew (Jan 2024 – Feb 2024)",
    badge: "RETAIL CREW",
    badgeColor: "bg-[#e17055]",
    badgeTextColor: "text-white",
    description: "Customer service, POS cashiering, and inventory management at Skechers retail outlet.",
    image: "/Skechers_Outlet.webp",
    modalImages: ["/Skechers_StaffCard.webp", "/Skechers_OutletSign.jpg"],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "High-volume retail customer service and POS operations crew member managing inventory stock replenishment and customer inquiries.",
    highlights: [
      {
        title: "Customer Engagement & POS Operations",
        desc: "Managed point-of-sale transactions and assisted retail shoppers with product recommendations.",
        icon: <Users className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Stock Inflow & Inventory Control",
        desc: "Organized inventory stockrooms and ensured accurate product availability tracking.",
        icon: <Building2 className="w-4 h-4 text-[#00a8ff]" />
      }
    ],
    tags: ["Customer Relations", "POS Cashiering", "Stock Audit", "Teamwork"]
  },
  {
    id: "work-ole",
    isCompact: true,
    title: "OLE OLE BALI SERVICE CREW",
    subtitle: "Hospitality & Restaurant Service Staff (Mar 2021 – Oct 2021)",
    badge: "HOSPITALITY",
    badgeColor: "bg-[#00cec9]",
    badgeTextColor: "text-black",
    description: "Dining hospitality, table management, and order entry at Ole Ole Bali restaurant.",
    image: "/OOB_sign.png",
    modalImages: [
      "/OOB_sign.png",
      "/OOB_Food.webp",
      "/OOB_Selfie.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Premium casual dining service crew handling table reservations, guest hospitality, and order execution.",
    highlights: [
      {
        title: "Guest Hospitality & Dining Service",
        desc: "Delivered attentive table service and maintained restaurant cleanliness standards.",
        icon: <Heart className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["Hospitality", "Order Entry", "Customer Satisfaction", "Team Coordination"]
  }
];

const EDUCATION_ITEMS: SimpleCardItem[] = [
  {
    id: "edu-degree",
    title: "DEGREE IN SOFTWARE ENGINEERING",
    subtitle: "Universiti Malaysia Pahang Al-Sultan Abdullah (2022 – 2026)",
    badge: "HONORS DEGREE",
    badgeColor: "bg-[#4a90e2]",
    badgeTextColor: "text-white",
    description: "Bachelor of Computer Science (Software Engineering) With Honors.",
    image: "/Degree_Convocation.webp",
    modalImages: [
      "/Degree_Convocation.webp",
      "/Degree_Dinner.PNG",
      "/Degree_Class.webp",
      "/Degree_Coursemate.JPG",
      "/Degree_Formal.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Graduated with Bachelor of Computer Science (Software Engineering) With Honors from Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA). Specializations in Full-Stack Web Development, Software QA & Automation, Machine Learning, and Database Architecture.",
    highlights: [
      {
        title: "Bachelor's Degree Thesis & FYP (AutoMate)",
        desc: "Engineered AutoMate vehicle service system with Python Decision Tree AI diagnostic classification algorithms.",
        icon: <GraduationCap className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Dean's List Academic Honors",
        desc: "Achieved Dean's List academic recognition across multiple semesters at UMPSA.",
        icon: <Award className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Core Software Engineering Modules",
        desc: "Software Architecture, Quality Assurance & Testing, Data Structures, Machine Learning, Web & Mobile Dev.",
        icon: <BookOpen className="w-4 h-4 text-[#2ecc71]" />
      }
    ],
    tags: ["Software Engineering Degree", "UMPSA Honors", "Dean's List", "Laravel & React", "Machine Learning Thesis"]
  },
  {
    id: "edu-matrics",
    isCompact: true,
    title: "ENGINEERING MATRICULATION",
    subtitle: "Kolej Matrikulasi Kejuruteraan Pahang (2020 – 2021)",
    badge: "CGPA 3.92",
    badgeColor: "bg-[#00a8ff]",
    badgeTextColor: "text-white",
    description: "Pre-University Electrical Engineering Fast-Track Program.",
    image: "/Matrik_Classmate.jpg",
    modalImages: [
      "/Matrik_Classmate.jpg",
      "/Matrik_Badar.JPG",
      "/Matrik_Hall.jpg"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Completed 1-year fast-track Electrical Engineering pre-university matriculation at KMKPh Jengka with High Academic Honors (CGPA 3.92). Advanced coursework in Engineering Physics, Calculus, and Computer Programming.",
    highlights: [
      {
        title: "High Honors CGPA 3.92",
        desc: "Graduated among top-tier engineering matriculation candidates nationwide.",
        icon: <Award className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["Engineering Physics", "Calculus & Mathematics", "Programming Logic", "KMKPh Honors"]
  },
  {
    id: "edu-high",
    isCompact: true,
    title: "TECHNICAL HIGH SCHOOL (SM TEKNIK MELAKA)",
    subtitle: "Electrical & Electronic Engineering Stream (2018 – 2019)",
    badge: "7As SPM",
    badgeColor: "bg-[#2ecc71]",
    badgeTextColor: "text-black",
    description: "Technical secondary education with 7As in SPM examination.",
    image: "/Teknik_Award.jpg",
    modalImages: [
      "/Teknik_Award.jpg",
      "/Teknik_Classmate.jpg",
      "/Teknik_Dormmate.jpg",
      "/Teknik_KRS.jpg"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "2-year technical engineering secondary stream at SM Teknik Bukit Piatu Melaka. Achieved 7As in SPM including Grade A in Electrical & Electronic Engineering Studies (Pengajian Kejuruteraan Elektrik & Elektronik).",
    highlights: [
      {
        title: "SPM 7As Technical Honors",
        desc: "Grade A in Electrical & Electronic Engineering, Mathematics, Science, and Technical Drawing.",
        icon: <School className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["SM Teknik Melaka", "7As SPM", "Electrical & Electronics", "Engineering Drawing"]
  },
  {
    id: "edu-middle",
    isCompact: true,
    title: "LOWER SECONDARY (SMK TAMAN MELAWATI)",
    subtitle: "Form 1 to Form 3 STEM Foundation (2015 – 2017)",
    badge: "PT3 DISTINCTION",
    badgeColor: "bg-purple-500",
    badgeTextColor: "text-white",
    description: "Lower secondary academic foundation and STEM co-curricular activities.",
    image: "/SMKTM_Raya.jpg",
    modalImages: [
      "/SMKTM_Award.jpg",
      "/SMKTM_Classmates.jpg",
      "/SMKTM_KRS.jpg",
      "/SMKTM_Raya.jpg"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "3-year Form 1 to Form 3 academic foundation at SMK Taman Melawati building science logic, co-curricular leadership, and IT skills.",
    highlights: [
      {
        title: "PT3 Distinction & STEM Clubs",
        desc: "Active participation in Kadet Remaja Sekolah (KRS), Computer Science Society, and School Choir.",
        icon: <BookOpen className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["SMK Taman Melawati", "STEM Foundation", "Robotics Club", "PT3 Exams"]
  }
];

const LIFE_ITEMS: SimpleCardItem[] = [
  {
    id: "life-volunteer",
    title: "COMMUNITY VOLUNTEERING",
    subtitle: "Flood Relief & Youth Social Causes",
    badge: "VOLUNTEER",
    badgeColor: "bg-[#e84393]",
    badgeTextColor: "text-white",
    description: "Volunteering for flood disaster relief and community food drives.",
    image: "/Volunteer_2.webp",
    modalImages: [
      "/Volunteer_1.webp",
      "/Volunteer_2.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Active participation in local community aid initiatives, disaster flood relief cleanups in Pahang, and distributing food packages to underprivileged families.",
    highlights: [
      {
        title: "Disaster Relief & Aid Distribution",
        desc: "Participated in emergency flood cleanup efforts and essential supply logistics.",
        icon: <Heart className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["Community Volunteer", "Flood Relief", "Social Welfare", "Disaster Management"]
  },
  {
    id: "life-speaker",
    title: "PUBLIC MOTIVATIONAL SPEAKER",
    subtitle: "Student Study Skills & Exam Seminars",
    badge: "SPEAKER",
    badgeColor: "bg-[#fdcb6e]",
    badgeTextColor: "text-black",
    description: "Delivering motivational study techniques and SPM prep workshops for secondary students.",
    image: "/Speaker_1.webp",
    modalImages: [
      "/Speaker_1.webp",
      "/Speaker_2.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Voluntary speaker for secondary school academic seminars delivering study strategies, SPM exam preparation techniques, and tech career roadmaps to Form 4, Form 5 and Matriculation students.",
    highlights: [
      {
        title: "Student Study Skill Seminars",
        desc: "Conducted interactive workshops on time management, memory retention, and STEM career pathways.",
        icon: <Mic className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["Public Speaking", "Motivational Workshops", "Student Mentorship", "SPM Seminars"]
  },
  {
    id: "life-youth",
    title: "YOUTH DEVELOPER",
    subtitle: "Mentoring & Coaching",
    badge: "LEADERSHIP",
    badgeColor: "bg-[#00a8ff]",
    badgeTextColor: "text-white",
    description: "Organizing coaching programs for schools, SPM leavers and matriculations across the country.",
    image: "/YouthDev_1.webp",
    modalImages: [
      "/YouthDev_1.webp",
      "/YouthDev_2.webp",
      "/YouthDev_3.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Organizing and leading youth coaching programs, motivational clinics, and academic guidance sessions for secondary schools, SPM leavers, and matriculation colleges across Malaysia.",
    highlights: [
      {
        title: "School & Matriculation Coaching Programs",
        desc: "Facilitated academic motivation, study techniques, and university prep workshops for SPM candidates and matriculation students nationwide.",
        icon: <Users className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["Youth Coaching", "Student Mentorship", "SPM Guidance", "Matriculation Programs", "Leadership"]
  },
  {
    id: "life-program",
    title: "PROGRAM MANAGER",
    subtitle: "Alumni, Study Tips & Career Pathway Talks",
    badge: "MANAGEMENT",
    badgeColor: "bg-[#6c5ce7]",
    badgeTextColor: "text-white",
    description: "Managed and coordinated student development programs including Alumni talks, study tips sessions, and career path talks.",
    image: "/ProgManager_1.webp",
    modalImages: [
      "/ProgManager_1.webp",
      "/ProgManager_2.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Planned, organized, and executed multiple structured youth and student programs, managing end-to-end logistics, speaker coordination, and agenda delivery for Alumni sharing sessions, academic study strategy talks, and career pathway panels.",
    highlights: [
      {
        title: "Alumni & Career Pathway Talks",
        desc: "Coordinated alumni speaker lineups, panel discussions, and career sharing sessions to help students navigate higher education and job opportunities.",
        icon: <Users className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Study Tips & Academic Seminars",
        desc: "Organized interactive study skills workshops, time management talks, and exam preparation clinics for secondary and matriculation students.",
        icon: <Sparkles className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["Program Management", "Alumni Talks", "Study Tips Talks", "Career Path Talks", "Event Planning"]
  }
];

// PROJECTS DATA
const FEATURED_PROJECTS: SimpleCardItem[] = [
  {
    id: "automate",
    title: "AUTOMATE SYSTEM",
    subtitle: "Degree FYP Thesis & Vehicle Workshop Platform",
    badge: "DEGREE FYP",
    badgeColor: "bg-[#fabb15]",
    badgeTextColor: "text-black",
    description: "An intelligent full-stack vehicle service and workshop management platform.",
    image: "/Automate_present.webp",
    overview: "AutoMate is an end-to-end vehicle service and workshop management platform engineered for Hazeeq's Software Engineering Bachelor's Degree Final Year Project (FYP). Multi-repository architecture connecting a main Laravel 10 MVC web app with Python Flask AI microservices executing Scikit-Learn Decision Tree classification algorithms for vehicle fault prediction.",
    highlights: [
      {
        title: "Workshop Management System",
        desc: "Digital service history tracking, job card scheduling, parts inventory management, and automated invoicing.",
        icon: <Wrench className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Decision Tree Diagnostic AI Engine",
        desc: "Integrated Scikit-Learn decision tree classification models assisting mechanics with predictive maintenance.",
        icon: <Cpu className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Degree Thesis & Academic Research",
        desc: "Authored formal degree thesis detailing system architecture, machine learning evaluation, and accuracy benchmarks.",
        icon: <FileText className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Laravel 10 Admin & REST Microservice API",
        desc: "Robust MVC architecture connecting web clients to isolated Python Flask AI microservice endpoints.",
        icon: <Server className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Laravel 10", "PHP 8.2", "Python Flask API", "Decision Tree AI", "Scikit-Learn", "MySQL", "Degree Thesis"],
    githubLinks: [
      { label: "MAIN WEB REPO", url: "https://github.com/hazeeqnajmuddin/automate" },
      { label: "AI MICROSERVICE API", url: "https://github.com/hazeeqnajmuddin/automate-ai-api" },
      { label: "DECISION TREE AI MODEL", url: "https://github.com/hazeeqnajmuddin/automate_dt_ai" }
    ]
  },
  {
    id: "lean-body-hub",
    title: "LEAN BODY HUB",
    subtitle: "Cross-Device Synced Meal Prep & 12-Week Progressive Workout PWA",
    badge: "FITNESS PWA",
    badgeColor: "bg-[#10b981]",
    badgeTextColor: "text-black",
    description: "Mobile-first Next.js PWA syncing weekly air-fryer meal prep, Mon/Thu fasting, and a 12-week guided workout timer across PC and phone.",
    image: "/lean_body_hub_landscape.webp",
    mobileImage: "/lean_body_hub_portrait.webp",
    modalImages: ["/lean_body_hub_landscape.webp"],
    modalImageTitle: "APP PREVIEW",
    overview: "Lean Body Hub (hazeeqnakabs) is a mobile-first Progressive Web App engineered to unify weekly air-fryer meal prep, Monday/Thursday Sunnah fasting schedules, and a 3-phase 12-week progressive calisthenics program. Features a zero-login Pair Sync engine (/api/sync) with per-key timestamp conflict merging across PC and phone, an interactive guided workout audio timer with animated SVG form demonstrations (including a 3-minute Bad-Day consistency mode), smart thaw reminders, and categorized grocery checklists.",
    highlights: [
      {
        title: "Zero-Login PC & Phone Pair Sync",
        desc: "Cross-device cloud state synchronization (/api/sync) using per-key timestamp conflict merging and offline-first localStorage resilience.",
        icon: <RefreshCw className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "3-Phase Guided Workout & SVG Player",
        desc: "12-week progressive circuits (10m / 15m / 20m + 3m Bad-Day mode) with animated SVG exercise guides, Web Audio cues, and tap-to-jump intervals.",
        icon: <Dumbbell className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "14-Meal Air-Fryer & Fasting Planner",
        desc: "Weekly 5-bag air-fryer marinade recipes integrated with Monday & Thursday Sahur/Iftar fasting tracking and automated freezer thaw alerts.",
        icon: <Utensils className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Smart Grocery List & Installable PWA",
        desc: "Categorized shopping checklist, combined weekly consistency score analytics, dark/light themes, and standalone mobile home-screen support.",
        icon: <Smartphone className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PWA Manifest", "Cloud Pair Sync API", "Conflict-Free State Merge", "Animated SVG", "Web Audio Timer"],
    demoUrl: "https://hazeeqnakabs.hazeeq.my",
    link: "https://hazeeqnakabs.hazeeq.my"
  },
  {
    id: "split-ler",
    title: "SPLIT_LER",
    subtitle: "30/70 Hybrid Utility Bill Split Calculator & WhatsApp Dispatch",
    badge: "UTILITY APP",
    badgeColor: "bg-[#059669]",
    badgeTextColor: "text-white",
    description: "A responsive utility bill calculator implementing a fair 30/70 hybrid split model, penny balancing, and 1-click WhatsApp summaries.",
    image: "/split_ler_preview.webp",
    modalImages: ["/split_ler_preview.webp"],
    modalImageTitle: "APP PREVIEW",
    overview: "split_ler is a clean, responsive utility bill split calculator engineered for housemates and shared apartments. Powered by a 30/70 Hybrid Model, it allocates 30% fixed base overhead (standby power, Wi-Fi, refrigerator) equally among all housemates, while 70% active consumption is split proportionally by recorded person-days stayed. Features a guaranteed penny-balancing algorithm ensuring individual shares strictly equal the total bill to the cent, plus instant 1-click formatted WhatsApp and Telegram settlement summaries with DuitNow payment details.",
    highlights: [
      {
        title: "30/70 Hybrid Model Engine",
        desc: "Fair overhead allocation dividing 30% fixed 24/7 costs equally and 70% variable costs by person-days stayed.",
        icon: <Calculator className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Penny-Balancing Algorithm",
        desc: "Guaranteed penny-balancing algorithm eliminating rounding discrepancies by attributing 1-cent variances to the highest payer.",
        icon: <CheckCircle2 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Instant WhatsApp & Telegram Dispatch",
        desc: "1-click shareable markdown summary generator with live message preview and direct deep links for payment collection.",
        icon: <Send className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Local Persistence & Custom Splits",
        desc: "Automatic browser localStorage saving for housemate rosters, DuitNow details, and custom water divisor ratios.",
        icon: <Layers className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "WhatsApp Deep Link", "30/70 Hybrid Model", "LocalStorage", "Lucide Icons"],
    demoUrl: "https://split-ler.hazeeq.my",
    githubUrl: "https://github.com/hazeeqnajmuddin/split-ler",
    link: "https://split-ler.hazeeq.my"
  },
  {
    id: "shopee-wrapped",
    title: "SHOPEE WRAPPED",
    subtitle: "Privacy-First E-Commerce Spend Analyzer & Story Infographic Generator",
    badge: "ANALYTICS",
    badgeColor: "bg-[#ee4d2d]",
    badgeTextColor: "text-white",
    description: "A 100% client-side privacy-first web app analyzing Shopee purchase history and exporting shareable 9:16 Story cards.",
    image: "/shopee_wrapped_preview.webp",
    modalImages: ["/shopee_wrapped_preview.webp"],
    modalImageTitle: "APP PREVIEW",
    overview: "Shopee Wrapped is a 100% client-side privacy-first web application that extracts, calculates, and visualizes lifetime purchase histories and spending on Shopee. Operates via an authenticated browser bookmarklet or console script with zero server uploads and zero password risk. Analyzes monthly spending trends, peak sale surges (9.9, 11.11, 12.12), top merchant rankings, and assigns shopper personas. Exports high-res 9:16 Story PNG cards tailored for WhatsApp Status and Instagram Stories, complete with searchable order tables and CSV export.",
    highlights: [
      {
        title: "Zero-Server Client-Side Engine",
        desc: "100% in-browser memory processing with zero server uploads or external transmissions, keeping financial data private.",
        icon: <Lock className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "9:16 Story Card Canvas Export",
        desc: "Custom HTML5 Canvas generator creating high-resolution story graphics tailored for WhatsApp Status and Instagram Stories.",
        icon: <Sparkles className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Visual Analytics & Peak Sale Surges",
        desc: "Chart.js monthly trend visualization with automated double-digit campaign surge tracking (9.9, 11.11, 12.12).",
        icon: <BarChart3 className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Multi-Region Currencies & CSV Export",
        desc: "Full support for MYR, SGD, PHP, IDR, THB, VND, TWD, BRL, USD with searchable order records and CSV export.",
        icon: <Database className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["JavaScript", "Chart.js", "HTML5 Canvas", "Tailwind CSS", "Bookmarklet Engine", "Client-Side Privacy", "Story PNG Export"],
    demoUrl: "https://shopeewrapped.hazeeq.my",
    githubUrl: "https://github.com/hazeeqnajmuddin/ShopeeWrapped",
    link: "https://shopeewrapped.hazeeq.my"
  },
  {
    id: "qa-suite",
    title: "QA & TEST AUTOMATION",
    subtitle: "Enterprise Software Quality Assurance Suite",
    badge: "ENTERPRISE",
    badgeColor: "bg-[#4a90e2]",
    badgeTextColor: "text-white",
    description: "Enterprise software quality assurance & automated test execution suites.",
    image: "/Gientech_Tosca.webp",
    modalImages: [
      "/Gientech_Tosca.webp",
      "/Gientech_Selenium.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Comprehensive enterprise automated test execution framework built with Perforce Perfecto Mobile Cloud, Selenium WebDriver, Java/Maven, and Tricentis Tosca (AS1 & AS2). Ensures seamless regression testing, real device mobile validation, and quality benchmarks for banking releases.",
    highlights: [
      {
        title: "Perfecto Mobile Cloud Testing",
        desc: "Automated real-device testing for iOS and Android native/web apps on Perfecto Cloud.",
        icon: <Smartphone className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Tosca Automation Engine",
        desc: "Automated model-based GUI & API test execution for complex enterprise business workflows.",
        icon: <CheckCircle2 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Selenium WebDriver Suite",
        desc: "Cross-browser web automation scripts written in Java utilizing Page Object Model (POM) design patterns.",
        icon: <Code2 className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Maven & CI/CD Pipelines",
        desc: "Automated build scripts and test execution runners integrated into Jenkins & Azure DevOps pipelines.",
        icon: <Layers className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Tricentis Tosca AS1/AS2", "Selenium WebDriver", "Perfecto Cloud", "Java / Maven", "Page Object Model", "Banking QA"],
    link: "https://github.com/hazeeqnajmuddin"
  },
  {
    id: "preacher",
    title: "PREACHER MONITORING SYSTEM",
    subtitle: "Flutter Mobile App & Firebase Realtime Cloud Backend",
    badge: "FLUTTER MOBILE",
    badgeColor: "bg-[#00a8ff]",
    badgeTextColor: "text-white",
    description: "A mobile & web Preacher Monitoring System (PMS) constructed with Flutter, Firebase Cloud Database, and Laravel backend.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000",
    overview: "The Preacher Monitoring System (PMS) is a multi-platform mobile application engineered with Flutter, Firebase NoSQL Cloud Database, and Firebase Authentication. Enables real-time schedule tracking, preacher assignment monitoring, lecture topic cataloging, and instant cloud data synchronization.",
    highlights: [
      {
        title: "Flutter Cross-Platform Mobile App",
        desc: "Mobile client application built with Flutter & Dart for real-time preacher assignment tracking and schedule alerts.",
        icon: <Smartphone className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Firebase Realtime Cloud Database",
        desc: "Real-time data synchronization powered by Firebase Cloud Database for instant schedule updates and roster sync.",
        icon: <Database className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Preacher Schedule & Event Monitoring",
        desc: "Digital tracking tools for monitoring preacher assignments, event locations, and live schedule statuses.",
        icon: <Calendar className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Firebase Auth & Security Rules",
        desc: "Multi-tier user authentication using Firebase Auth with secure cloud database security rules.",
        icon: <Lock className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Firebase Auth", "Laravel", "REST APIs"]
  },
  {
    id: "telecom-analytics",
    title: "TELECOM DATA ANALYTICS",
    subtitle: "INFINI Technology: 1.4M+ Transactions Data Science Capstone",
    badge: "DATA ANALYTICS",
    badgeColor: "bg-purple-600",
    badgeTextColor: "text-white",
    description: "Analyzed over 1.4M+ transaction records using Pareto analysis, K-Means clustering, and interactive Power BI dashboards.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000",
    overview: "A comprehensive Telecommunications Data Analytics Capstone for INFINI Technology. Ingested and cleaned 1.4M+ raw transaction records into a master dataset, applied Pareto Analysis (80/20 rule) across 150,000+ items, and performed K-Means clustering on 4,000+ customer accounts to deliver interactive Power BI dashboards driving RM931.05M in total revenue insights.",
    highlights: [
      {
        title: "1.4M+ Data Ingestion & Cleaning",
        desc: "Processed, cleaned, and merged over 1.4 million raw transaction records into a unified master dataset.",
        icon: <Database className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Pareto 80/20 Revenue Analysis",
        desc: "Isolated core revenue-generating product categories and top sales drivers across 150,000+ line items.",
        icon: <BarChart3 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "K-Means Customer Clustering",
        desc: "Segmented 4,000+ unique customer accounts using the Elbow Method (Cluster 3: 57.68% total revenue).",
        icon: <Users className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Power BI Executive Dashboards",
        desc: "Built interactive dashboards tracking RM931.05M revenue and actionable 15% ARPA growth strategies.",
        icon: <LayoutDashboard className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Python", "Pandas", "K-Means Clustering", "Power BI", "Pareto Analysis", "Jupyter", "Data Science"],
    link: "https://github.com/hazeeqnajmuddin/GIFT_DA_Capstone"
  },
  {
    id: "chillax-app",
    title: "CHILLAX MOBILE APP",
    subtitle: "Native Android Mobile Experience & Lifestyle Platform",
    badge: "ANDROID APP",
    badgeColor: "bg-emerald-600",
    badgeTextColor: "text-white",
    description: "Developed using Android Studio and Kotlin. Designed for seamless mobile user interaction and responsive UI.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000",
    overview: "A native Android mobile application engineered using Kotlin and Android Studio. Features structured Kotlin architecture, responsive user interface layouts, Gradle build automation, and smooth mobile user workflows designed for modern smartphone experiences.",
    highlights: [
      {
        title: "Kotlin Android Architecture",
        desc: "Engineered with clean Kotlin architecture, activity lifecycles, and Jetpack components.",
        icon: <Smartphone className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Responsive Mobile UI",
        desc: "Smooth UI layouts tailored for various Android screen sizes and densities.",
        icon: <Code2 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Gradle Build System",
        desc: "Configured with Kotlin DSL (build.gradle.kts) for modular build automation.",
        icon: <Layers className="w-4 h-4 text-[#2ecc71]" />
      }
    ],
    tags: ["Kotlin", "Android Studio", "Android SDK", "Gradle (KTS)", "Jetpack", "Mobile Dev"],
    link: "https://github.com/hazeeqnajmuddin/ChillaxApp"
  },
  {
    id: "rcms-crm",
    title: "RCMS - LEAD CRM & PIPELINE",
    subtitle: "Relationship & Customer Lead Pipeline Engine",
    badge: "FULL-STACK",
    badgeColor: "bg-[#fabb15]",
    badgeTextColor: "text-black",
    description: "A full-stack Laravel application engineered for customer lead acquisition, sales pipeline tracking, and analytics.",
    image: "/RCMS_login.png",
    modalImages: [
      "/RCMS_login.png",
      "/RCMS_home.png"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "A comprehensive full-stack Relationship and Customer Lead Management System (RCMS) constructed with Laravel 10, PHP 8.2, MySQL, and TailwindCSS. Streamlines multi-channel lead acquisition, logs sales pipeline transitions, categorizes customer issues, automates compliance document merging, and provides real-time executive dashboard analytics.",
    highlights: [
      {
        title: "Multi-Channel Lead Intake",
        desc: "Dynamic public lead intake forms with real-time validation and automated thank-you routing.",
        icon: <Users className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Sales Funnel & Stage Pipeline",
        desc: "Tracks customer leads across multi-stage pipelines with issue logging and acquisition source attribution.",
        icon: <Layers className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Automated Document Merging",
        desc: "Compliance document management with automated file merging and PDF attachment compilation.",
        icon: <FileText className="w-4 h-4 text-[#2ecc71]" />
      }
    ],
    tags: ["Laravel 10", "PHP 8.2", "MySQL", "TailwindCSS", "Vite", "Blade", "PDF Engine"],
    link: "https://rahmahconsultancy.com/"
  },
  {
    id: "gta-portfolio",
    title: "GTA V THEMED PORTFOLIO",
    subtitle: "Interactive Grand Theft Auto V Web Application",
    badge: "NEXT.JS 14",
    badgeColor: "bg-[#2ecc71]",
    badgeTextColor: "text-black",
    description: "Interactive web portfolio built with Next.js 14, Tailwind CSS, and Framer Motion.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000",
    overview: "Interactive web application mimicking the iconic Grand Theft Auto V Pause Menu and character select interfaces. Designed with full WASD keyboard navigation, sound effects, mobile bento grid layouts, and dynamic theme switching.",
    highlights: [
      {
        title: "Next.js 14 & React Server Components",
        desc: "Built with Next.js App Router, TypeScript, and modern React state hooks.",
        icon: <Code2 className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "GTA WASD Keyboard Navigation Engine",
        desc: "Custom React hook handling WASD/Arrow key grid movement, sound triggers, and modal traps.",
        icon: <Gamepad2 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Recruiter Simple Mode & Bento Grid",
        desc: "Includes dual navigation modes: Interactive GTA Pause Menu and recruiter-optimized single-page scroll mode.",
        icon: <Layers className="w-4 h-4 text-[#2ecc71]" />
      }
    ],
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "GTA Theme", "WASD Engine"],
    link: "https://github.com/hazeeqnajmuddin/gta-theme-portfolio"
  }
];

// CERTS DATA (Synced 1:1 with GTA Mode CertsView)
const CERTIFICATIONS_ITEMS: SimpleCardItem[] = [
  {
    id: "aws-cloud",
    title: "AWS CLOUD PRACTITIONER",
    subtitle: "Amazon Web Services Official Certification (Apr 2026)",
    badge: "VERIFIED",
    badgeColor: "bg-[#fabb15]",
    badgeTextColor: "text-black",
    description: "Officially certified by Amazon Web Services (AWS) in core cloud infrastructure.",
    image: "/Cert_Cloud.webp",
    overview: "Successfully earned the official AWS Certified Cloud Practitioner certification in April 2026. Validates core cloud engineering knowledge across EC2 compute, S3 storage, RDS databases, VPC network isolation, IAM security policies, and cost optimization strategies.",
    highlights: [
      {
        title: "Cloud Architecture & Global Infrastructure",
        desc: "AWS Global Regions, Availability Zones, Edge Locations, and Shared Responsibility Security Model.",
        icon: <Cloud className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Core Infrastructure & Database Services",
        desc: "EC2 virtual servers, S3 object storage, RDS relational databases, VPC networking, and IAM access controls.",
        icon: <Server className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Security, Compliance & IAM Governance",
        desc: "AWS KMS key encryption, Security Groups, Network ACLs, IAM roles, and AWS WAF protective measures.",
        icon: <ShieldCheck className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Billing, Cost Management & Budgets",
        desc: "AWS Cost Explorer, Budgets, Savings Plans, Reserved Instances, and Pricing Calculator strategies.",
        icon: <DollarSign className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["AWS Cloud", "EC2 & S3", "IAM Security", "VPC Architecture", "CloudWatch", "Cost Optimization"],
    badgeUrl: "https://www.credly.com/badges/a19f3ba4-96ce-404a-a085-b9701bf76496/linked_in_profile",
    link: "https://www.credly.com/badges/a19f3ba4-96ce-404a-a085-b9701bf76496/linked_in_profile",
    badgeLinks: [
      { label: "VERIFY CREDLY BADGE", url: "https://www.credly.com/badges/a19f3ba4-96ce-404a-a085-b9701bf76496/linked_in_profile" }
    ]
  },
  {
    id: "tosca-as1-as2",
    title: "TRICENTIS TOSCA AS1 & AS2",
    subtitle: "Tricentis Tosca Automation Specialist 1 & 2 (Mar 2026)",
    badge: "AUTOMATION",
    badgeColor: "bg-[#4a90e2]",
    badgeTextColor: "text-white",
    description: "Dual professional certifications in Tricentis Tosca: AS1 (Web Application Testing) & AS2 (Centralized Test Data).",
    image: "/Gientech_Tosca.webp",
    modalImages: [
      "/Gientech_Tosca.webp",
      "/Gientech_Selenium.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Earned dual professional certifications from Tricentis Tosca in March 2026: Automating Web Application Testing (AS1) and Optimizing Test Automation with Centralized Test Data (AS2). Demonstrates high proficiency in model-based test automation, dynamic test data management (TDS), and banking QA execution.",
    highlights: [
      {
        title: "AS1: Automating Web Application Testing",
        desc: "Model-based test creation, scanning web elements, automated GUI navigation, and execution lists.",
        icon: <CheckCircle2 className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "AS2: Centralized Test Data Optimization",
        desc: "Dynamic Test Data Management (TDM), Test Data Service (TDS), and reusable data sheets.",
        icon: <Terminal className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Enterprise Quality Assurance & Banking QA",
        desc: "Applied in enterprise banking projects (UOB) achieving 98% test stability and zero-failure codebases.",
        icon: <Layers className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Automated Regression & API Execution",
        desc: "Continuous regression test execution, test case documentation, and defect reporting workflows.",
        icon: <FileCheck className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Tricentis Tosca AS1", "Tricentis Tosca AS2", "Model-Based Testing", "Test Data Management", "Regression QA"],
    badgeLinks: [
      { label: "VERIFY TOSCA AS1 BADGE", url: "https://academy.tricentis.com/share/gamification/badges/external/82ed3197-9658-4132-972f-25249ec9a79b?lang=en" },
      { label: "VERIFY TOSCA AS2 BADGE", url: "https://academy.tricentis.com/share/gamification/badges/external/e3b59e31-96fd-42ae-a31e-df04830930b9?lang=en" }
    ]
  },
  {
    id: "google-ux",
    title: "GOOGLE UX DESIGN PROFESSIONAL CERTIFICATE",
    subtitle: "Google via Coursera Professional Certificate (Jun - Sep 2026)",
    badge: "GOOGLE UX",
    badgeColor: "bg-purple-600",
    badgeTextColor: "text-white",
    description: "Officially certified with the full 8-course Google UX Design Professional Certificate covering user research, Figma prototyping, dynamic web UI, social good UX, and career readiness.",
    image: "/Cert_Google_UX.webp",
    badgeUrl: "https://coursera.org/share/6f2e8634c90f95a73015407e37009484",
    modalImages: ["/Cert_Google_UX.webp"],
    modalImageTitle: "OFFICIAL GOOGLE UX DESIGN PROFESSIONAL CERTIFICATE",
    overview: "Successfully earned the comprehensive Google UX Design Professional Certificate (8 Courses developed by Google). Fully equipped with end-to-end UX/UI competencies: empathizing with users, defining pain points, ideating design solutions, creating wireframes and interactive high-fidelity prototypes in Figma, conducting usability studies, designing dynamic responsive web interfaces, and building portfolio-ready social good applications.",
    highlights: [
      {
        title: "Foundations of User Experience (UX) Design",
        desc: "Core UX principles, accessibility standards, user research methodologies, and design thinking frameworks.",
        icon: <Award className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Empathize, Define & Ideate Process",
        desc: "Conducting user interviews, creating user personas, mapping user journeys, and problem statement definition.",
        icon: <Briefcase className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Wireframing & Low-Fidelity Prototyping",
        desc: "Creating storyboards, paper wireframes, digital wireframes, and interactive low-fidelity prototypes in Figma.",
        icon: <Code2 className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Conduct UX Research & Test Early Concepts",
        desc: "Planning & conducting moderated and unmoderated usability studies, affinity diagramming, and synthesizing actionable insights.",
        icon: <Laptop className="w-4 h-4 text-purple-400" />
      },
      {
        title: "High-Fidelity Designs & Figma Prototypes",
        desc: "Building visual design mockups, components, design systems, visual hierarchy, and interactive high-fidelity prototypes in Figma.",
        icon: <Layers className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Build Dynamic User Interfaces (UI) for Websites",
        desc: "Designing responsive website layouts, information architectures, navigation systems, and cross-platform web interfaces.",
        icon: <CheckCircle2 className="w-4 h-4 text-[#00a8ff]" />
      }
    ],
    tags: ["Google UX Design", "Empathy Mapping", "User Personas", "Figma Prototyping", "High-Fidelity UI", "Wireframing", "Storyboarding", "Usability Testing", "UX Research", "Responsive Web Design"],
    badgeLinks: [
      { label: "VERIFY PROFESSIONAL CERTIFICATE (8 COURSES)", url: "https://coursera.org/share/6f2e8634c90f95a73015407e37009484" },
      { label: "VERIFY FOUNDATIONS OF UX", url: "https://www.coursera.org/account/accomplishments/verify/85A0AOC3RPPJ" },
      { label: "VERIFY UX DESIGN PROCESS", url: "https://www.coursera.org/account/accomplishments/verify/IUC2I6UABYI2" },
      { label: "VERIFY WIREFRAMES & PROTOTYPES", url: "https://coursera.org/share/7d2bda6a1d4b6f618ad91ff048555fe8" },
      { label: "VERIFY CONDUCT UX RESEARCH", url: "https://coursera.org/share/83a01b78ff6657c3ad69a95f4a04e033" },
      { label: "VERIFY HIGH-FIDELITY FIGMA", url: "https://coursera.org/share/f31c7f1bb788899ff2261a8942058e17" },
      { label: "VERIFY DYNAMIC UI FOR WEBSITES", url: "https://coursera.org/share/2d95b10a4ca55b28cfe922dba919da6b" }
    ]
  },
  {
    id: "k-youth",
    title: "K-YOUTH x GIFT PROGRAMME",
    subtitle: "Khazanah Nasional & MTDC Talent Acceleration (Dec 2025 - Jul 2026)",
    badge: "COMPLETED",
    badgeColor: "bg-[#2ecc71]",
    badgeTextColor: "text-black",
    description: "Khazanah Nasional & MTDC talent accelerator specializing in Strategic Analysis, Data Visualization, and 1.4M Row Telecom Data Analytics.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000",
    overview: "Selected for the prestigious K-Youth x GIFT Programme funded by Khazanah Nasional & MTDC (Dec 2025 - Jul 2026). Completed five intensive industry domain projects spanning Cinergi strategic analysis, Grab data visualization, Maybank customer persona pitching, IHH Healthcare GenAI video workflows, and Infini 1.4M row telecom data analytics capstone.",
    highlights: [
      {
        title: "Strategic Analysis (Cinergi)",
        desc: "Authored a comprehensive business report and formal executive memo, demonstrating professional technical writing and corporate analysis skills.",
        icon: <FileText className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Data Visualization (Grab)",
        desc: "Processed large datasets using Microsoft Excel, developing pivot tables and pivot charts to identify trends and provide data-driven solutions.",
        icon: <BarChart3 className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Customer Centricity (Maybank)",
        desc: "Developed a comprehensive customer persona for Maybank to tailor a balanced-loan pitch, focusing on stakeholder needs and persuasion.",
        icon: <Briefcase className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Digital Innovation (IHH Healthcare)",
        desc: "Designed detailed employee onboarding workflows and utilized GenAI video tools to automate training content generation.",
        icon: <Award className="w-4 h-4 text-purple-400" />
      },
      {
        title: "Data Analytics Capstone (Infini)",
        desc: "Data analytics using Jupyter Notebook and Power BI on 1.4 Million rows of raw data, applying K-Means Clustering and interactive dashboards.",
        icon: <Building2 className="w-4 h-4 text-[#fabb15]" />
      }
    ],
    tags: ["Strategic Analysis", "Excel Visualization", "Customer Personas", "GenAI Video Tools", "Power BI", "K-Means Clustering"]
  },
  {
    id: "degree",
    title: "SOFTWARE ENGINEERING DEGREE",
    subtitle: "Bachelor of Computer Science (Software Engineering) with Honours",
    badge: "DEGREE",
    badgeColor: "bg-[#4a90e2]",
    badgeTextColor: "text-white",
    description: "Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA). Specializing in Full-Stack Architecture, Machine Learning, and Software QA.",
    image: "/Degree_Convocation.webp",
    modalImages: [
      "/Degree_Convocation.webp",
      "/Degree_Dinner.PNG",
      "/Degree_Class.webp",
      "/Degree_Coursemate.JPG",
      "/Degree_Formal.webp"
    ],
    modalImageTitle: "GALLERY / IMAGES",
    overview: "Bachelor of Computer Science (Software Engineering) with Honours at Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA, Pekan). Specialized degree curriculum focusing on enterprise full-stack development, database architecture, machine learning integration, software testing methodologies, and UI/UX design.",
    highlights: [
      {
        title: "Software Engineering & Data Structures",
        desc: "Object-oriented programming (OOP), data structures, algorithms, relational database engineering (MySQL/MariaDB), and software architecture.",
        icon: <GraduationCap className="w-4 h-4 text-[#fabb15]" />
      },
      {
        title: "Degree Final Year Project & Thesis (AutoMate)",
        desc: "Architected API-driven AutoMate platform with Decision Tree AI model (96% prediction accuracy) and authored formal degree research thesis.",
        icon: <Laptop className="w-4 h-4 text-[#00a8ff]" />
      },
      {
        title: "Full-Stack Development & UI/UX Design",
        desc: "Designing responsive interfaces in Figma (20+ wireframes) and engineering full-stack applications with Laravel, React, and REST APIs.",
        icon: <Code2 className="w-4 h-4 text-[#2ecc71]" />
      },
      {
        title: "Software Quality Assurance & Testing",
        desc: "Specialized coursework and practical implementation in automated test execution, Selenium WebDriver, Tricentis Tosca, and unit testing.",
        icon: <ShieldCheck className="w-4 h-4 text-purple-400" />
      }
    ],
    tags: ["Software Engineering", "Full-Stack Web Dev", "System Architecture", "Laravel & React", "Machine Learning", "Software QA"]
  }
];

const SIMPLE_NAV_SECTIONS = [
  { id: "about", label: "ABOUT" },
  { id: "work", label: "EXPERIENCE" },
  { id: "education", label: "EDUCATION" },
  { id: "projects", label: "PROJECTS" },
  { id: "certs", label: "CERTS" },
  { id: "life", label: "LIFE" },
  { id: "connect", label: "CONNECT" },
];

export default function SimpleView() {
  const router = useRouter();
  const [selectedCard, setSelectedCard] = useState<SimpleCardItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isScrolledPastTop, setIsScrolledPastTop] = useState<boolean>(false);

  const currentSectionItem = SIMPLE_NAV_SECTIONS.find(s => s.id === activeSection) || SIMPLE_NAV_SECTIONS[0];

  // In the mobile floating capsule:
  // - When at the top of the page (<70px scroll), show "HAZEEQ NAJMUDDIN" in place of "ABOUT".
  // - When the user scrolls down, "HAZEEQ NAJMUDDIN" hides.
  // - As subsequent sections come into view (Experience, Education, etc.), the section title replaces it.
  const headerCenterTitle = 
    activeSection === "about"
      ? (isScrolledPastTop ? null : "HAZEEQ NAJMUDDIN")
      : (currentSectionItem?.label || null);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = ["about", "work", "education", "projects", "certs", "life", "connect"];

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolledPastTop(currentScrollY > 70);

      // If scrolled near bottom of page, activate last section ('connect')
      const isAtBottom = window.innerHeight + Math.round(currentScrollY) >= document.documentElement.scrollHeight - 120;
      if (isAtBottom) {
        setActiveSection("connect");
        return;
      }

      const scrollPosition = currentScrollY + 250; // Offset for sticky header
      
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen to 'M' key shortcut to toggle back to Interactive GTA mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'm' && !selectedCard) {
        gtaSound.playToggle();
        router.push("/");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router, selectedCard]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#fabb15] selection:text-black pb-20">
      
      {/* ------------------------------------------------------------- */}
      {/* DESKTOP RECRUITER NAVIGATION HEADER (lg and up) */}
      {/* ------------------------------------------------------------- */}
      <header className="hidden lg:block sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10 py-3.5">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Pricedown Emblem Badge */}
            <div className="w-8 h-8 bg-gradient-to-br from-[#fabb15] to-[#c79207] text-black font-gta font-bold flex items-center justify-center text-xl rounded-sm shadow-md">
              H
            </div>
            <div>
              <div className="font-gta text-white text-base sm:text-xl tracking-wider leading-none">
                HAZEEQ NAJMUDDIN
              </div>
              <div className="text-[10px] sm:text-xs text-[#fabb15] font-bold tracking-widest uppercase">
                SIMPLE MODE
              </div>
            </div>
          </div>

          {/* Center Quick Jump Section Pills */}
          <nav className="flex items-center gap-1 xl:gap-2 py-1">
            {SIMPLE_NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <motion.button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-3.5 sm:px-4 py-1.5 font-gta tracking-wider text-sm sm:text-base font-bold select-none cursor-pointer transition-colors duration-200 ${
                    isActive
                      ? "text-black"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSimpleSectionPill"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 bg-[#fabb15] rounded-sm shadow-md z-0"
                    />
                  )}
                  <span className="relative z-10">{sec.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Right Toggle Back to GTA Interactive Mode & Mute Button */}
          <div className="flex items-center gap-2 shrink-0">
            <SoundMuteButton />
            <ModeToggleSwitch isSimpleMode={true} />
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------- */}
      {/* MOBILE FLOATING CAPSULE HEADER & EXPANDABLE MENU (lg:hidden)  */}
      {/* ------------------------------------------------------------- */}
      {/* Background Overlay when mobile menu is expanded */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Floating Capsule / Expanded Menu Container */}
      <div 
        className="fixed left-3.5 right-3.5 z-50 max-w-md mx-auto lg:hidden transition-all duration-300 pointer-events-auto"
        style={{ top: "max(0.75rem, env(safe-area-inset-top, 12px))" }}
      >
        <AnimatePresence mode="wait">
          {!isMobileMenuOpen ? (
            /* CLOSED STATE: FLOATING PILL CAPSULE */
            <motion.div
              key="mobile-capsule"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-12 px-3.5 rounded-full bg-[#121316]/95 backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.6)] flex items-center justify-between gap-2"
            >
              {/* Left: GTA Emblem */}
              <button
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="flex items-center text-left focus:outline-none shrink-0"
              >
                <div className="w-7 h-7 bg-gradient-to-br from-[#fabb15] to-[#c79207] text-black font-gta font-bold flex items-center justify-center text-base rounded shadow-sm shrink-0 active:scale-95 transition-transform">
                  H
                </div>
              </button>

              {/* Center: Dynamic Active Section / Name Indicator */}
              <div className="flex-1 flex items-center justify-center overflow-hidden px-2 min-h-[24px]">
                <AnimatePresence mode="wait">
                  {headerCenterTitle && (
                    <motion.div
                      key={headerCenterTitle}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="font-gta tracking-wider text-sm sm:text-base text-[#fabb15] font-bold uppercase truncate text-center"
                    >
                      {headerCenterTitle}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Hamburger Toggle Button */}
              <button
                onClick={() => {
                  gtaSound.playSelect();
                  setIsMobileMenuOpen(true);
                }}
                aria-label="Open mobile navigation menu"
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition-all shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
            </motion.div>
          ) : (
            /* OPEN STATE: EXPANDED MENU CARD */
            <motion.div
              key="mobile-expanded"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="p-3.5 rounded-3xl bg-[#121316]/98 backdrop-blur-2xl border border-white/15 shadow-[0_12px_48px_rgba(0,0,0,0.8)] flex flex-col"
            >
              {/* Top Header Row: Logo, Active Section, Close Button */}
              <div className="flex items-center justify-between px-1 py-1">
                <button
                  onClick={() => {
                    scrollToTop();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-left focus:outline-none shrink-0"
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-[#fabb15] to-[#c79207] text-black font-gta font-bold flex items-center justify-center text-base rounded shadow-sm shrink-0">
                    H
                  </div>
                  <span className="font-gta text-white text-xs sm:text-sm font-bold tracking-wider whitespace-nowrap">
                    HAZEEQ NAJMUDDIN
                  </span>
                </button>

                <div className="font-gta tracking-wider text-sm text-[#fabb15] font-bold uppercase">
                  {currentSectionItem.label}
                </div>

                <button
                  onClick={() => {
                    gtaSound.playSelect();
                    setIsMobileMenuOpen(false);
                  }}
                  aria-label="Close mobile navigation menu"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-white/10 my-2.5" />

              {/* Navigation Section Buttons */}
              <nav className="flex flex-col gap-1 py-1">
                {SIMPLE_NAV_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => {
                        gtaSound.playSelect();
                        scrollToSection(sec.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl font-gta text-sm tracking-wider font-bold transition-all flex items-center justify-between ${
                        isActive
                          ? "bg-[#fabb15] text-black shadow-md font-extrabold"
                          : "text-gray-300 hover:text-white hover:bg-white/5 active:bg-white/10"
                      }`}
                    >
                      <span>{sec.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-black shrink-0" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Divider */}
              <div className="h-[1px] bg-white/10 my-2.5" />

              {/* Bottom Controls: Switch to GTA Mode + Sound Toggle */}
              <div className="flex items-center gap-2 pt-0.5">
                <button
                  onClick={() => {
                    gtaSound.playToggle();
                    setIsMobileMenuOpen(false);
                    router.push("/");
                  }}
                  className="flex-1 py-2.5 px-4 bg-[#fabb15] hover:bg-[#e0a710] text-black font-gta text-xs sm:text-sm font-bold tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Gamepad2 className="w-4 h-4 shrink-0" />
                  <span>SWITCH TO GTA MODE</span>
                </button>

                <div className="p-1 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <SoundMuteButton />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pt-20 lg:pt-10 space-y-16 sm:space-y-20">

        {/* ------------------------------------------------------------- */}
        {/* SECTION 1: HERO / RECRUITER SUMMARY (#about) */}
        {/* ------------------------------------------------------------- */}
        <section id="about" className="pt-2 scroll-mt-20">
          <div className="relative overflow-hidden rounded-md border-2 border-white/20 bg-gradient-to-r from-black via-[#141414] to-black p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-[#fabb15]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
              <div className="xl:col-span-8 space-y-5">
                <div className="space-y-2">
                  <h1 className="font-gta text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none drop-shadow-md">
                    MUHAMMAD HAZEEQ NAJMUDDIN
                  </h1>
                  <p className="text-gray-300 text-base sm:text-xl font-medium">
                    Full-Stack Software Engineer & Software Quality Assurance Specialist
                  </p>
                </div>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-4xl font-normal">
                  Software Engineering honors graduate from <span className="text-[#fabb15] font-semibold">Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)</span> with corporate experience in <span className="text-white font-semibold">GienTech (UOB Intermark)</span> delivering automated test execution pipelines (Perfecto Cloud, Selenium, Tosca, Maven). Experienced full-stack developer in Laravel, React, Next.js, and Flutter cross-platform applications.
                </p>

                {/* Recruiter Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="/Resume_Muhammad Hazeeq Najmuddin Roshidi.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#fabb15] hover:bg-[#e0a710] text-black font-gta text-sm sm:text-base font-bold tracking-wider rounded-sm shadow-lg flex items-center gap-2 transition-all hover:scale-105"
                  >
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD RESUME (PDF)</span>
                  </a>

                  <a
                    href="https://wa.me/601124759458?text=Hi%20Hazeeq,%20I'm%20reaching%20out%20from%20your%20portfolio!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#25d366] hover:bg-[#20bd5a] text-black font-gta text-sm sm:text-base font-bold tracking-wider rounded-sm shadow-lg flex items-center gap-2 transition-all hover:scale-105"
                  >
                    <Send className="w-4 h-4" />
                    <span>WHATSAPP DIRECT</span>
                  </a>

                  <a
                    href="mailto:hazeeqnajmuddin@gmail.com?subject=Hello%20Hazeeq"
                    className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-gta text-sm font-bold tracking-wider rounded-sm border border-white/20 flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#fabb15]" />
                    <span>EMAIL INBOX</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/hazeeqnajmuddin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-[#0077b5]/20 hover:bg-[#0077b5]/30 text-[#0077b5] font-gta text-sm font-bold tracking-wider rounded-sm border border-[#0077b5]/40 flex items-center gap-2 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>LINKEDIN</span>
                  </a>

                  <a
                    href="https://github.com/hazeeqnajmuddin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-gta text-sm font-bold tracking-wider rounded-sm border border-white/20 flex items-center gap-2 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>GITHUB</span>
                  </a>
                </div>
              </div>

              {/* Right-Side Quick Snapshot Cards utilizing wide desktop space */}
              <div className="xl:col-span-4 grid grid-cols-2 gap-3">
                <div className="bg-white/[0.04] border border-white/10 hover:border-[#fabb15]/40 rounded-sm p-3.5 transition-colors">
                  <div className="text-[10px] text-[#fabb15] font-bold tracking-widest uppercase">CURRENT ROLE</div>
                  <div className="font-gta text-lg text-white tracking-wide uppercase mt-0.5 leading-tight">Test Analyst Associate</div>
                  <div className="text-gray-400 text-xs mt-1">GienTech @ UOB Intermark</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 hover:border-[#00a8ff]/40 rounded-sm p-3.5 transition-colors">
                  <div className="text-[10px] text-[#00a8ff] font-bold tracking-widest uppercase">HONOURS DEGREE</div>
                  <div className="font-gta text-lg text-white tracking-wide uppercase mt-0.5 leading-tight">Software Engineering</div>
                  <div className="text-gray-400 text-xs mt-1">UMPSA Bachelor&apos;s (Hons)</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 hover:border-[#2ecc71]/40 rounded-sm p-3.5 transition-colors">
                  <div className="text-[10px] text-[#2ecc71] font-bold tracking-widest uppercase">CORE TECH STACK</div>
                  <div className="font-gta text-lg text-white tracking-wide uppercase mt-0.5 leading-tight">Full-Stack & QA</div>
                  <div className="text-gray-400 text-xs mt-1">Laravel, Next.js, Tosca, Selenium</div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 hover:border-purple-400/40 rounded-sm p-3.5 transition-colors">
                  <div className="text-[10px] text-purple-400 font-bold tracking-widest uppercase">VERIFIED CERTS</div>
                  <div className="font-gta text-lg text-white tracking-wide uppercase mt-0.5 leading-tight">AWS, Tosca & Google</div>
                  <div className="text-gray-400 text-xs mt-1">Cloud, AS1/AS2 & 8-Course UX</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SECTION 2: WORK EXPERIENCES (#work) */}
        {/* ------------------------------------------------------------- */}
        <section id="work" className="scroll-mt-20 space-y-5">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-3 h-8 bg-[#fabb15] rounded-sm shrink-0" />
            <h2 className="font-gta text-2xl sm:text-4xl text-white tracking-wider uppercase">
              WORK EXPERIENCES & ENTERPRISE ROLES
            </h2>
          </div>

          {/* Main Software & QA Career Progression (Primary Featured Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {WORK_EXPERIENCES.filter((w) => !w.isCompact).map((work) => (
              <div
                key={work.id}
                onClick={() => setSelectedCard(work)}
                className="group relative bg-[#141414] border border-white/15 hover:border-[#fabb15] rounded-sm overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-lg hover:shadow-2xl"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/40 to-transparent" />

                  {work.badge && (
                    <div className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold tracking-wider rounded-sm ${work.badgeColor} ${work.badgeTextColor}`}>
                      {work.badge}
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-gta text-xl text-white tracking-wide uppercase group-hover:text-[#fabb15] transition-colors">
                        {work.title}
                      </h3>
                      <span className="text-gray-400 text-xs font-medium flex items-center gap-1 group-hover:text-[#fabb15] transition-colors shrink-0">
                        <span>INSPECT</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <p className="text-[#fabb15] text-xs font-semibold">
                      {work.subtitle}
                    </p>

                    <p className="text-gray-300 text-xs sm:text-sm line-clamp-3 font-normal">
                      {work.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10 mt-4">
                    {work.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300 text-[10px] font-medium rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Earlier Part-Time & Customer Service Roles (Compact Secondary Cards) */}
          <div className="pt-2 space-y-2.5">
            <div className="text-[11px] font-bold tracking-widest uppercase text-gray-400 flex items-center gap-2">
              <span>EARLIER PART-TIME & SERVICE EXPERIENCE</span>
              <div className="h-[1px] flex-1 bg-white/10" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {WORK_EXPERIENCES.filter((w) => w.isCompact).map((work) => (
                <div
                  key={work.id}
                  onClick={() => setSelectedCard(work)}
                  className="group bg-[#121212] border border-white/10 hover:border-[#fabb15]/60 rounded-sm p-3 flex items-center gap-3.5 transition-all duration-200 cursor-pointer shadow"
                >
                  <div className="relative w-16 h-16 sm:w-20 sm:h-16 rounded-sm overflow-hidden shrink-0 border border-white/10">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <h3 className="font-gta text-base sm:text-lg text-white tracking-wide uppercase truncate group-hover:text-[#fabb15] transition-colors">
                          {work.title}
                        </h3>
                        {work.badge && (
                          <span className={`hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded-sm shrink-0 ${work.badgeColor} ${work.badgeTextColor}`}>
                            {work.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-gray-500 text-[11px] font-medium flex items-center gap-1 group-hover:text-[#fabb15] transition-colors shrink-0">
                        <span className="hidden sm:inline">INSPECT</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                    <p className="text-gray-400 text-[11px] font-medium truncate">
                      {work.subtitle}
                    </p>
                    <p className="text-gray-500 text-xs truncate mt-0.5">
                      {work.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SECTION 3: EDUCATION (#education) */}
        {/* ------------------------------------------------------------- */}
        <section id="education" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-3 h-8 bg-[#00a8ff] rounded-sm shrink-0" />
            <h2 className="font-gta text-2xl sm:text-4xl text-white tracking-wider uppercase">
              ACADEMIC EDUCATION & DEGREES
            </h2>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
            {/* Primary Spotlight Card: Software Engineering Honours Degree */}
            {EDUCATION_ITEMS.filter((e) => !e.isCompact).map((edu) => (
              <div
                key={edu.id}
                onClick={() => setSelectedCard(edu)}
                className="xl:col-span-7 group relative bg-[#141414] border border-white/15 hover:border-[#00a8ff] rounded-sm overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-lg"
              >
                <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                  <img
                    src={edu.image}
                    alt={edu.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/35 to-transparent" />

                  {edu.badge && (
                    <div className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 text-[10px] font-bold tracking-wider rounded-sm ${edu.badgeColor} ${edu.badgeTextColor}`}>
                      {edu.badge}
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-gta text-2xl sm:text-3xl text-white tracking-wide uppercase group-hover:text-[#00a8ff] transition-colors">
                        {edu.title}
                      </h3>
                      <span className="text-gray-400 text-xs font-medium flex items-center gap-1 group-hover:text-[#00a8ff] transition-colors shrink-0">
                        <span>INSPECT</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <p className="text-[#00a8ff] text-xs sm:text-sm font-semibold">
                      {edu.subtitle}
                    </p>

                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-normal">
                      {edu.overview}
                    </p>

                    {/* Key Degree Highlights visible directly on spotlight card */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                      {edu.highlights.map((hl) => (
                        <div key={hl.title} className="bg-white/[0.03] border border-white/10 rounded-sm p-2.5 space-y-1">
                          <div className="flex items-center gap-1.5 text-white text-xs font-bold">
                            {hl.icon}
                            <span className="truncate">{hl.title}</span>
                          </div>
                          <p className="text-gray-400 text-[11px] line-clamp-2 leading-snug">
                            {hl.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                    {edu.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300 text-[10px] font-medium rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Smaller Compact Cards: Matriculation & Secondary Schools */}
            <div className="xl:col-span-5 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-1 gap-3.5">
              {EDUCATION_ITEMS.filter((e) => e.isCompact).map((edu) => (
                <div
                  key={edu.id}
                  onClick={() => setSelectedCard(edu)}
                  className="group bg-[#121212] border border-white/12 hover:border-[#00a8ff]/70 rounded-sm p-3.5 flex items-center gap-4 transition-all duration-200 cursor-pointer shadow"
                >
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 xl:w-24 xl:h-24 rounded-sm overflow-hidden shrink-0 border border-white/10">
                    <img
                      src={edu.image}
                      alt={edu.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      {edu.badge && (
                        <span className={`px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded-sm ${edu.badgeColor} ${edu.badgeTextColor}`}>
                          {edu.badge}
                        </span>
                      )}
                      <span className="text-gray-500 text-[11px] font-medium flex items-center gap-1 group-hover:text-[#00a8ff] transition-colors shrink-0 ml-auto">
                        <span>INSPECT</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>

                    <h3 className="font-gta text-base sm:text-lg text-white tracking-wide uppercase leading-tight group-hover:text-[#00a8ff] transition-colors line-clamp-1">
                      {edu.title}
                    </h3>

                    <p className="text-[#00a8ff] text-[11px] font-semibold truncate">
                      {edu.subtitle}
                    </p>

                    <p className="text-gray-400 text-xs line-clamp-2 font-normal leading-snug">
                      {edu.overview}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SECTION 4: FEATURED PROJECTS (#projects) */}
        {/* ------------------------------------------------------------- */}
        <section id="projects" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-3 h-8 bg-[#2ecc71] rounded-sm shrink-0" />
            <h2 className="font-gta text-2xl sm:text-4xl text-white tracking-wider uppercase">
              FEATURED SYSTEMS & PROJECTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_PROJECTS.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedCard(project)}
                className="group relative bg-[#141414] border border-white/15 hover:border-[#2ecc71] rounded-sm overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-lg"
              >
                <div className={`relative w-full overflow-hidden ${project.mobileImage ? "aspect-[9/16] sm:h-[460px] sm:aspect-auto md:h-48" : "h-44 md:h-48"}`}>
                  <picture>
                    {project.mobileImage && (
                      <source media="(max-width: 767px)" srcSet={project.mobileImage} />
                    )}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/40 to-transparent" />

                  {project.badge && (
                    <div className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold tracking-wider rounded-sm ${project.badgeColor} ${project.badgeTextColor}`}>
                      {project.badge}
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-gta text-lg text-white tracking-wide uppercase group-hover:text-[#2ecc71] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-xs line-clamp-3 font-normal">
                      {project.overview}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-1.5 py-0.5 bg-white/5 text-gray-300 text-[9px] font-medium rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-[#2ecc71] text-xs font-bold uppercase tracking-wider flex items-center gap-1 shrink-0">
                      <span>DETAILS</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SECTION 5: CERTIFICATIONS (#certs) */}
        {/* ------------------------------------------------------------- */}
        <section id="certs" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-3 h-8 bg-purple-500 rounded-sm shrink-0" />
            <h2 className="font-gta text-2xl sm:text-4xl text-white tracking-wider uppercase">
              OFFICIAL CERTIFICATIONS & CREDENTIALS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xl:grid-flow-dense gap-5">
            {CERTIFICATIONS_ITEMS.map((cert) => {
              const isWideCert = cert.id === "google-ux";
              const hasBadges = Boolean(cert.badgeLinks && cert.badgeLinks.length > 0);

              return (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCard(cert)}
                  className={`group relative bg-[#141414] border border-white/15 hover:border-purple-400 rounded-sm overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-lg ${
                    isWideCert ? "md:col-span-2 xl:col-span-2" : ""
                  }`}
                >
                  <div className={`relative w-full overflow-hidden ${isWideCert ? "h-52 sm:h-60" : "h-48"}`}>
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/40 to-transparent" />

                    {cert.badge && (
                      <div className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold tracking-wider rounded-sm ${cert.badgeColor} ${cert.badgeTextColor}`}>
                        {cert.badge}
                      </div>
                    )}
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-gta text-xl text-white tracking-wide uppercase group-hover:text-purple-400 transition-colors">
                          {cert.title}
                        </h3>
                        <span className="text-purple-400 text-xs font-medium flex items-center gap-1 group-hover:underline shrink-0">
                          <span>{hasBadges ? "VERIFY" : "INSPECT"}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <p className="text-purple-400 text-xs font-semibold">
                        {cert.subtitle}
                      </p>

                      <p className="text-gray-300 text-xs sm:text-sm line-clamp-3 font-normal">
                        {cert.overview}
                      </p>

                      {/* Direct Clickable Credential & Sub-Certificate Verification Links */}
                      {cert.badgeLinks && cert.badgeLinks.length > 0 && (
                        <div className="pt-2 space-y-1.5">
                          <div className="text-[10px] font-bold tracking-widest uppercase text-gray-400">
                            VERIFIED CREDENTIALS ({cert.badgeLinks.length})
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cert.badgeLinks.map((badgeLink) => (
                              <a
                                key={badgeLink.url}
                                href={badgeLink.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="px-2.5 py-1 bg-purple-500/15 hover:bg-purple-500/30 border border-purple-400/35 hover:border-purple-400 text-purple-200 hover:text-white text-[10px] font-bold tracking-wider rounded-sm inline-flex items-center gap-1.5 transition-colors"
                              >
                                <ShieldCheck className="w-3 h-3 text-purple-400 shrink-0" />
                                <span>{badgeLink.label.replace(/^VERIFY\s+/i, "")}</span>
                                <ExternalLink className="w-2.5 h-2.5 opacity-80 shrink-0" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10 mt-4">
                      {cert.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300 text-[10px] font-medium rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SECTION 6: LIFE & VOLUNTEERING (#life) */}
        {/* ------------------------------------------------------------- */}
        <section id="life" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-3 h-8 bg-[#e84393] rounded-sm shrink-0" />
            <h2 className="font-gta text-2xl sm:text-4xl text-white tracking-wider uppercase">
              VOLUNTEERING, LEADERSHIP & COMMUNITY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {LIFE_ITEMS.map((life) => (
              <div
                key={life.id}
                onClick={() => setSelectedCard(life)}
                className="group relative bg-[#141414] border border-white/15 hover:border-[#e84393] rounded-sm overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-lg"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={life.image}
                    alt={life.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/40 to-transparent" />

                  {life.badge && (
                    <div className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold tracking-wider rounded-sm ${life.badgeColor} ${life.badgeTextColor}`}>
                      {life.badge}
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-gta text-xl text-white tracking-wide uppercase group-hover:text-[#e84393] transition-colors">
                        {life.title}
                      </h3>
                      <span className="text-gray-400 text-xs font-medium flex items-center gap-1 group-hover:text-[#e84393] transition-colors shrink-0">
                        <span>INSPECT</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <p className="text-[#e84393] text-xs font-semibold">
                      {life.subtitle}
                    </p>

                    <p className="text-gray-300 text-xs sm:text-sm line-clamp-3 font-normal">
                      {life.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10 mt-4">
                    {life.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300 text-[10px] font-medium rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SECTION 7: CONNECT & CONTACT (#connect) */}
        {/* ------------------------------------------------------------- */}
        <section id="connect" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-3 h-8 bg-[#25d366] rounded-sm shrink-0" />
            <h2 className="font-gta text-2xl sm:text-4xl text-white tracking-wider uppercase">
              GET IN TOUCH & SOCIAL NETWORKS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <a
              href="https://wa.me/601124759458?text=Hi%20Hazeeq,%20I'm%20reaching%20out%20from%20your%20portfolio!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#141414] border border-[#25d366]/30 hover:border-[#25d366] p-5 rounded-sm flex flex-col justify-between transition-all hover:scale-[1.02] shadow-lg group"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 bg-[#25d366]/20 text-[#25d366] rounded flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <h3 className="font-gta text-xl text-white tracking-wide uppercase group-hover:text-[#25d366]">
                  WHATSAPP DIRECT
                </h3>
                <p className="text-gray-300 text-xs font-normal">
                  Connect via WhatsApp for quick inquiries & project chats.
                </p>
              </div>
              <span className="text-[#25d366] text-xs font-bold uppercase mt-4 flex items-center gap-1">
                <span>SEND MESSAGE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="mailto:hazeeqnajmuddin@gmail.com?subject=Hello%20Hazeeq"
              className="bg-[#141414] border border-[#fabb15]/30 hover:border-[#fabb15] p-5 rounded-sm flex flex-col justify-between transition-all hover:scale-[1.02] shadow-lg group"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 bg-[#fabb15]/20 text-[#fabb15] rounded flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-gta text-xl text-white tracking-wide uppercase group-hover:text-[#fabb15]">
                  DIRECT EMAIL
                </h3>
                <p className="text-gray-300 text-xs font-normal">
                  Send formal inquiries or project specs to hazeeqnajmuddin@gmail.com.
                </p>
              </div>
              <span className="text-[#fabb15] text-xs font-bold uppercase mt-4 flex items-center gap-1">
                <span>OPEN EMAIL CLIENT</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="/Resume_Muhammad Hazeeq Najmuddin Roshidi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#141414] border border-blue-400/30 hover:border-blue-400 p-5 rounded-sm flex flex-col justify-between transition-all hover:scale-[1.02] shadow-lg group"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded flex items-center justify-center">
                  <Download className="w-5 h-5" />
                </div>
                <h3 className="font-gta text-xl text-white tracking-wide uppercase group-hover:text-blue-400">
                  DOWNLOAD RESUME
                </h3>
                <p className="text-gray-300 text-xs font-normal">
                  Download the latest PDF resume formatted for HR & tech recruiters.
                </p>
              </div>
              <span className="text-blue-400 text-xs font-bold uppercase mt-4 flex items-center gap-1">
                <span>VIEW PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </section>

      </div>

      {/* ------------------------------------------------------------- */}
      {/* RECRUITER FOOTER */}
      {/* ------------------------------------------------------------- */}
      <footer className="mt-20 border-t border-white/10 pt-8 pb-12 px-4 sm:px-8 lg:px-12 xl:px-16 text-center space-y-4 w-full max-w-[1600px] mx-auto">
        <div className="flex items-center justify-center gap-3">
          <div className="w-6 h-6 bg-[#fabb15] text-black font-gta font-bold flex items-center justify-center text-sm rounded-sm">
            H
          </div>
          <span className="font-gta text-lg text-white tracking-wider">
            HAZEEQ NAJMUDDIN PORTFOLIO
          </span>
        </div>

        <p className="text-gray-400 text-xs max-w-xl mx-auto font-normal">
          Software Engineer & Software Quality Assurance Specialist. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.
        </p>

        <div className="flex items-center justify-center gap-4 pt-2">
          <button
            onClick={scrollToTop}
            className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white font-gta text-xs font-bold tracking-wider rounded-sm flex items-center gap-1.5 transition-colors"
          >
            <ChevronUp className="w-4 h-4" />
            <span>BACK TO TOP</span>
          </button>

          <button
            onClick={() => router.push("/")}
            className="px-4 py-1.5 bg-[#fabb15] hover:bg-[#e0a710] text-black font-gta text-xs font-bold tracking-wider rounded-sm flex items-center gap-1.5 transition-colors"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>INTERACTIVE MODE</span>
          </button>
        </div>
      </footer>

      {/* ------------------------------------------------------------- */}
      {/* DETAIL INSPECTION MODAL */}
      {/* ------------------------------------------------------------- */}
      {selectedCard && (
        <GtaModal
          card={selectedCard}
          isOpen={Boolean(selectedCard)}
          onClose={() => setSelectedCard(null)}
        />
      )}

    </div>
  );
}
