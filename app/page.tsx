"use client";

import {
  ArrowDownRight, ArrowUpRight, Award, Binary, ChevronRight, Cloud, Code2,
  CircleUserRound, Crosshair, ExternalLink, GraduationCap, LockKeyhole,
  Mail, Menu, MessageCircle, Network, Newspaper, Phone, Radar,
  SearchCode, ShieldCheck, Terminal, Waypoints,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const linkedinUrl = "https://www.linkedin.com/in/zaid-ziad-almaiah-219b28336/";
const profileImage = "/zaid-almaiah.jpg";
const navItems = [["About", "#about"], ["Expertise", "#expertise"], ["Experience", "#experience"], ["Development", "#development"], ["Projects", "#projects"], ["Media", "#media"], ["Credentials", "#credentials"], ["Contact", "#contact"]];
const stats = [["04", "Global CTF rank"], ["77", "Challenges solved"], ["32", "Credentials"], ["500+", "Connections"]];
const services = [
  { icon: Crosshair, number: "01", title: "Penetration Testing", text: "Real-world testing across web applications, networks, and Active Directory environments to expose weaknesses before they become incidents.", tags: ["Web", "Network", "Active Directory"] },
  { icon: SearchCode, number: "02", title: "Vulnerability Assessment", text: "Systematic discovery, validation, and prioritization of security gaps with clear technical findings and practical remediation guidance.", tags: ["Scanning", "Validation", "Reporting"] },
  { icon: Radar, number: "03", title: "OSINT & Threat Research", text: "Open-source intelligence gathering to uncover exposed assets, sensitive data leaks, and the external risks surrounding an organization.", tags: ["Recon", "Exposure", "Intelligence"] },
  { icon: ShieldCheck, number: "04", title: "Incident Response", text: "Log analysis, investigation, and response support that helps contain security incidents, understand impact, and move toward recovery.", tags: ["SIEM", "Forensics", "Recovery"] },
  { icon: Network, number: "05", title: "Network Security", text: "Security reviews for network infrastructure, firewalls, monitoring controls, and layered defenses against modern attack paths.", tags: ["Firewalls", "IDS", "Monitoring"] },
  { icon: Cloud, number: "06", title: "Cloud Security", text: "Assessment of cloud services, storage, and SaaS configurations to identify unsafe exposure and strengthen deployment posture.", tags: ["AWS", "SaaS", "Hardening"] },
];
const securityTools = [
  "Burp Suite", "Nmap", "Metasploit", "Wireshark", "Acunetix", "sqlmap",
  "Nikto", "Hydra", "Gobuster", "John the Ripper", "Hashcat", "Aircrack-ng",
];
const developmentSkills = [
  { name: "HTML", type: "Markup" },
  { name: "CSS", type: "Styling" },
  { name: "JavaScript", type: "Language" },
  { name: "PHP", type: "Backend" },
  { name: "React", type: "Frontend" },
  { name: "Node.js", type: "Runtime" },
  { name: "Python", type: "Language" },
  { name: "C++", type: "Systems" },
  { name: "OOP", type: "Concept" },
  { name: "Data Structures", type: "Foundation" },
  { name: "Bash", type: "Scripting" },
  { name: "Linux", type: "Operating System" },
  { name: "Git", type: "Version Control" },
  { name: "C#", type: "Language" },
];
const credentials = [
  { title: "Certified Red Team Analyst (CRTA)", issuer: "CyberWarFare Labs", date: "Jul 2026", id: "6a54ff468aed14e94c853da5", short: "CRTA", accent: "red", url: "https://labs.cyberwarfare.live/credential/achievement/6a54ff468aed14e94c853da5" },
  { title: "Getting Started with DevOps on AWS", issuer: "Amazon Web Services (AWS)", date: "Jul 2025", id: "5f061633-cddd-4a94-8370-2405d5d61c4d", short: "DEV", accent: "orange", url: "https://skillbuilder.aws/5f061633-cddd-4a94-8370-2405d5d61c4d" },
  { title: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services (AWS)", date: "Jul 2025", id: "2e4917b6-6f1a-4b5e-a2b2-c10bb57bf064", short: "AWS", accent: "orange", url: "https://skillbuilder.aws/2e4917b6-6f1a-4b5e-a2b2-c10bb57bf064" },
  { title: "SEC450 - GSOC", issuer: "Netriders - NetRiders", date: "Jul 2025", id: "#3f219607b97b6b64", short: "GSOC", accent: "green", url: "https://netriders.academy/completion-certificate/?cert_hash=3f219607b97b6b64" },
  { title: "SEC504 - GCIH", issuer: "Netriders - NetRiders", date: "Jul 2025", id: "#26eda777d4a57750", short: "GCIH", accent: "violet", url: "https://netriders.academy/completion-certificate/?cert_hash=26eda777d4a57750" },
  { title: "eCIRPrep", issuer: "Netriders - NetRiders", date: "Jun 2025", id: "#2400b2f2dccf1255", short: "eCIR", accent: "violet", url: "https://netriders.academy/completion-certificate/?cert_hash=2400b2f2dccf1255" },
  { title: "Ethical Hacker", issuer: "Cisco", date: "May 2025", id: "450e666e-b9f9-435d-9919-ac87d381c458", short: "EHE", accent: "blue", url: "https://www.netacad.com/certificates?issuanceId=450e666e-b9f9-435d-9919-ac87d381c458" },
  { title: "Cyber Threat Management", issuer: "Cisco", date: "May 2025", id: "5f7fd233-754a-4088-a908-9540403da106", short: "CTM", accent: "cyan", url: "https://www.netacad.com/certificates?issuanceId=5f7fd233-754a-4088-a908-9540403da106" },
  { title: "Introduction to Critical Infrastructure Protection", issuer: "OPSWAT", date: "Oct 2024 · Expired Sep 2025", id: "gWthM6bXaQ", short: "CIP", accent: "red", url: "https://learn.opswatacademy.com/certificate/gWthM6bXaQ" },
  { title: "Network Defense", issuer: "Cisco Networking Academy", date: "Jul 2025", id: "5d356707-7892-4513-81c0-c8082dec4f28", short: "NDEF", accent: "blue", url: "https://www.netacad.com/certificates?issuanceId=5d356707-7892-4513-81c0-c8082dec4f28" },
  { title: "Endpoint Security", issuer: "Cisco Networking Academy", date: "Jun 2025", id: "d7291157-ecb1-4348-88f8-a827dd4317b4", short: "END", accent: "blue", url: "https://www.netacad.com/certificates?issuanceId=d7291157-ecb1-4348-88f8-a827dd4317b4" },
  { title: "Network Support and Security", issuer: "Cisco Networking Academy", date: "Jul 2025", id: "afc1ece0-98dd-4c15-bf12-748a8eeed94", short: "NSS", accent: "cyan", url: "https://www.netacad.com/certificates?issuanceId=afc1ece0-98dd-4c15-bf12-748a8eeed94" },
  { title: "Network Addressing and Basic Troubleshooting", issuer: "Cisco Networking Academy", date: "Jul 2025", id: "13b3baa3-0bce-4c05-a900-4d0fe828b267", short: "NABT", accent: "cyan", url: "https://www.netacad.com/certificates?issuanceId=13b3baa3-0bce-4c05-a900-4d0fe828b267" },
  { title: "Network Devices and Initial Configuration", issuer: "Cisco Networking Academy", date: "Jul 2025", id: "915215ff-45a2-4a76-b4b3-a813ff0469ea", short: "NDIC", accent: "blue", url: "https://www.netacad.com/certificates?issuanceId=915215ff-45a2-4a76-b4b3-a813ff0469ea" },
  { title: "Network Basics", issuer: "Cisco Networking Academy", date: "Jul 2025", id: "43d5b30f-4a00-4931-97f7-a97d5e809f22", short: "NET", accent: "blue", url: "https://www.netacad.com/certificates?issuanceId=43d5b30f-4a00-4931-97f7-a97d5e809f22" },
  { title: "Introduction to IoT and Digital Transformation", issuer: "Cisco Networking Academy", date: "Jul 2025", id: "e65bfd0d-88db-4248-bd28-f7a35424f2f4", short: "IoT", accent: "cyan", url: "https://www.netacad.com/certificates?issuanceId=e65bfd0d-88db-4248-bd28-f7a35424f2f4" },
  { title: "Cyber Security Specialist mit eidg.", issuer: "HSO Business School Switzerland", date: "Date not listed", id: "Not listed", short: "CSS", accent: "green", url: null },
  { title: "Digital Collaboration Specialist mit eidg.", issuer: "HSO Business School Switzerland", date: "Date not listed", id: "Not listed", short: "DCS", accent: "green", url: null },
  { title: "COBIT 2019 Foundation", issuer: "XPLOIT Cyber Security", date: "Jul 2024", id: "9236706-esLo2M82s", short: "COBIT", accent: "violet", url: "https://www.xploitacademy.com/certificate/9236706-esLo2M82s" },
  { title: "Cyber Security Attack Techniques", issuer: "Edraak إدراك", date: "Date not listed", id: "Not listed", short: "CSAT", accent: "red", url: null },
  { title: "Cyber Threat Intelligence 101", issuer: "arcX", date: "Date not listed", id: "Not listed", short: "CTI", accent: "violet", url: null },
  { title: "CompTIA PenTest", issuer: "Middle East University Jordan", date: "Nov 2023", id: "Not listed", short: "PENT", accent: "red", url: null },
  { title: "Network Security", issuer: "Cisco", date: "Sep 2024", id: "BA9XOU5WOC6O", short: "NSEC", accent: "blue", url: "https://www.coursera.org/account/accomplishments/verify/BA9XOU5WOC6O" },
  { title: "CompTIA Security+", issuer: "CompTIA", date: "Date not listed", id: "Not listed", short: "SEC+", accent: "red", url: null },
  { title: "CompTIA Network+", issuer: "CompTIA", date: "Date not listed", id: "Not listed", short: "NET+", accent: "blue", url: null },
  { title: "CCNP", issuer: "Cisco", date: "Date not listed", id: "Not listed", short: "CCNP", accent: "blue", url: null },
  { title: "CCNA", issuer: "Cisco", date: "Date not listed", id: "Not listed", short: "CCNA", accent: "blue", url: null },
  { title: "Ethical Hacking Essentials", issuer: "EC-Council", date: "Sep 2024", id: "7CYHJ1M5VXN", short: "EHE", accent: "red", url: "https://www.coursera.org/account/accomplishments/verify/7CYHJ1JM5VXN" },
  { title: "Network Defense Essentials", issuer: "EC-Council", date: "Date not listed", id: "Not listed", short: "NDE", accent: "green", url: null },
  { title: "Cyber Security Analyst", issuer: "CyberWarFare Labs", date: "Date not listed", id: "6acfadb103911c6e37d8fbca", short: "CSA", accent: "green", url: "https://labs.cyberwarfare.live/credential/certificate/6acfadb103911c6e37d8fbca" },
  { title: "Web-Rat", issuer: "CyberWarFare Labs", date: "Date not listed", id: "6a55c94e345e0a581609ddb8", short: "WEB", accent: "red", url: "https://labs.cyberwarfare.live/credential/achievement/6a55c94e345e0a581609ddb8" },
  { title: "AI Security Fundamental", issuer: "CyberWarFare Infinity", date: "Date not listed", id: "7c80391b-7393-4c77-a39b-95be261ca45a", short: "AI-S", accent: "violet", url: "https://infinity.cyberwarfare.live/certification/achievement/7c80391b-7393-4c77-a39b-95be261ca45a" },
];
const mediaItems = [
  {
    source: "Zad Jordan",
    type: "Press",
    date: "29 Jul 2026",
    title: "تزايد التهديدات السيبرانية يستدعي الانتقال من ردّ الفعل إلى الاستعداد الاستباقي",
    summary: "A call for organizations to move from reactive security toward proactive cyber-risk readiness.",
    url: "https://www.jordanzad.com/index.php?id=749521&page=article",
  },
  {
    source: "Zad Jordan",
    type: "Feature",
    date: "27 Dec 2025",
    title: "الأمن السيبراني في عصر الذكاء الاصطناعي: لماذا لا تزال البصمة البشرية هي خط الدفاع الأخير؟",
    summary: "A feature on the balance between machine speed and human judgment in modern cybersecurity.",
    url: "https://www.jordanzad.com/index.php?id=710476&page=article",
  },
  {
    source: "Zad Jordan",
    type: "Press",
    date: "22 Jan 2025",
    title: "تحذير عاجل من مخاطر ملفات PDF عبر واتساب وكيفية الحماية منها",
    summary: "Practical guidance on malicious PDF files, hidden payloads, and safer handling on WhatsApp.",
    url: "https://www.jordanzad.com/index.php?id=652306&page=article",
  },
  {
    source: "Zad Jordan",
    type: "Press",
    date: "28 Nov 2024",
    title: "مخاطر رسائل الاحتيال وروابط التصيد الإلكتروني وكيفية الحماية منها",
    summary: "An awareness piece on phishing, impersonation, two-factor authentication, and digital safety.",
    url: "https://www.jordanzad.com/index.php?id=643417&page=article",
  },
  {
    source: "Akka Net",
    type: "Article",
    date: "04 Oct 2024",
    title: "نصائح لحماية الحسابات من الاختراق",
    summary: "Account-security recommendations covering passwords, privacy, suspicious links, updates, and recovery.",
    url: "https://akkanet.net/115734/",
  },
  {
    source: "Manhom",
    type: "Profile",
    date: "Profile",
    title: "من هو زيد المعايعه؟",
    summary: "A public professional profile highlighting cybersecurity studies, technical work, and expertise.",
    url: "https://manhom.com/%D8%B4%D8%AE%D8%B5%D9%8A%D8%A7%D8%AA/%D8%B2%D9%8A%D8%AF-%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D9%8A%D8%B9%D9%87/",
  },
  {
    source: "Nahno",
    type: "Community",
    date: "12 Mar 2025",
    title: "التعرف على مفهوم الأمن السيبراني",
    summary: "A community awareness workshop on cyberattack types and foundational protection practices for students.",
    url: "https://www.nahno.org/project_volunteer/%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%81-%D8%B9%D9%84%D9%89-%D9%85%D9%81%D9%87%D9%88%D9%85-%D8%A7%D9%84%D8%A3%D9%85%D9%86-%D8%A7%D9%84%D8%B3%D9%8A%D8%A8%D8%B1%D8%A7%D9%86%D9%8A-31831",
  },
];
const contactMethods = [
  { label: "Email", value: "zaidhp2004@gmail.com", href: "mailto:zaidhp2004@gmail.com", icon: Mail },
  { label: "Phone", value: "+962 77 250 9964", href: "tel:+962772509964", icon: Phone },
  { label: "WhatsApp", value: "Send a message", href: "https://wa.me/962772509964", icon: MessageCircle },
  { label: "Instagram", value: "@ilt9", href: "https://www.instagram.com/ilt9/", icon: CircleUserRound },
  { label: "GitHub", value: "alm6no5", href: "https://github.com/alm6no5/", icon: Code2 },
];

function Brand() {
  return <a href="#top" className="group flex items-center gap-3" aria-label="Home"><span className="brand-mark" aria-hidden="true">Z</span><span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">Zaid<span className="text-emerald-400">{"//"}</span>Security</span></a>;
}
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span className="h-px w-7 bg-emerald-400" />{children}</div>;
}
function Header() {
  return <header className="site-header"><div className="shell flex h-20 items-center justify-between"><Brand />
    <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">{navItems.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}</nav>
    <div className="hidden lg:block"><Button asChild className="rounded-none bg-emerald-400 px-5 text-black hover:bg-emerald-300"><a href={linkedinUrl} target="_blank" rel="noreferrer">Let&apos;s connect <ArrowUpRight /></a></Button></div>
    <Sheet><SheetTrigger asChild><Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white lg:hidden"><Menu className="size-5" /><span className="sr-only">Open menu</span></Button></SheetTrigger>
      <SheetContent className="border-white/10 bg-[#08110f] text-white"><SheetHeader className="border-b border-white/10 px-6 py-7 text-left"><SheetTitle className="font-mono text-sm uppercase tracking-[0.16em] text-white">Navigation</SheetTitle><SheetDescription className="text-zinc-500">Zaid Ziad Almaiah · Portfolio</SheetDescription></SheetHeader>
        <nav className="flex flex-col px-3 py-6" aria-label="Mobile navigation">{navItems.map(([label, href], index) => <SheetClose asChild key={href}><a href={href} className="flex items-center justify-between border-b border-white/10 px-3 py-5 text-lg"><span><span className="mr-3 font-mono text-xs text-emerald-400">0{index + 1}</span>{label}</span><ChevronRight className="size-4 text-zinc-500" /></a></SheetClose>)}</nav>
      </SheetContent></Sheet>
  </div></header>;
}

export default function Home() {
  return <main id="top" className="overflow-hidden bg-[#07100e] text-white"><Header />
    <section className="hero-grid relative min-h-[860px] pt-20"><div className="shell relative z-10 grid min-h-[780px] items-center gap-16 py-20 lg:grid-cols-[1.08fr_.92fr] lg:py-24">
      <div><div className="mb-8 flex flex-wrap items-center gap-3"><span className="status-dot" /><p className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-300">Open to cybersecurity opportunities</p></div>
        <h1 className="max-w-4xl text-[clamp(3.4rem,7.4vw,7rem)] font-semibold leading-[.88] tracking-[-0.065em] text-white">I find the cracks<span className="block text-outline">before attackers do.</span></h1>
        <p className="mt-9 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">I&apos;m <strong className="font-medium text-white">Zaid Ziad Almaiah</strong>, an offensive security engineer and penetration tester focused on turning real-world attack paths into stronger, more resilient systems.</p>
        <div className="mt-10 flex flex-wrap gap-3"><Button asChild size="lg" className="h-12 rounded-none bg-emerald-400 px-7 text-black hover:bg-emerald-300"><a href="#expertise">Explore my work <ArrowDownRight /></a></Button><Button asChild size="lg" variant="outline" className="h-12 rounded-none border-white/20 bg-transparent px-7 text-white hover:bg-white/10 hover:text-white"><a href={linkedinUrl} target="_blank" rel="noreferrer"><ExternalLink /> LinkedIn</a></Button></div>
      </div>
      <div className="relative mx-auto w-full max-w-[530px] lg:mr-0"><div className="profile-frame"><div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400"><span>Profile // 001</span><span className="flex items-center gap-2 text-emerald-300"><span className="status-dot small" /> Online</span></div>
        <img src={profileImage} alt="Zaid Ziad Almaiah" className="h-[570px] w-full object-cover object-top grayscale transition duration-700 hover:grayscale-0" /><div className="profile-scan" aria-hidden="true" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07100e] via-[#07100e]/90 to-transparent p-7 pt-28"><p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-300">Offensive Security Engineer</p><p className="mt-2 text-3xl font-semibold tracking-tight">Zaid Ziad Almaiah</p><p className="mt-2 flex items-center gap-2 text-sm text-zinc-400"><Waypoints className="size-4 text-emerald-400" /> Amman, Jordan</p></div></div>
        <div className="absolute -bottom-7 -left-5 hidden border border-emerald-400/30 bg-[#0d1a17]/95 p-4 backdrop-blur md:block"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center border border-emerald-400/30 bg-emerald-400/10"><Terminal className="size-5 text-emerald-300" /></span><div><p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Current focus</p><p className="mt-1 text-sm font-medium">Red Team Operations</p></div></div></div>
      </div>
    </div><div className="shell relative z-10 grid border-x border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([value, label]) => <div key={label} className="border-b border-r border-white/10 p-6 last:border-r-0 lg:border-b-0"><p className="font-mono text-3xl font-semibold tracking-tight text-white">{value}</p><p className="mt-2 text-xs uppercase tracking-[0.14em] text-zinc-500">{label}</p></div>)}</div></section>

    <section id="about" className="section-pad border-t border-white/10 bg-[#f1f3ee] text-[#0b1512]"><div className="shell grid gap-14 lg:grid-cols-[.72fr_1.28fr]"><div><SectionLabel>About me</SectionLabel><p className="mt-5 font-mono text-sm text-zinc-500">ZAID // ALMAIAH<br />AMMAN // JORDAN</p></div><div>
      <h2 className="max-w-4xl text-[clamp(2.45rem,5vw,4.9rem)] font-semibold leading-[.98] tracking-[-0.055em]">Security is strongest when we think like the adversary—and build like the defender.</h2>
      <div className="mt-10 grid gap-7 text-base leading-8 text-zinc-600 md:grid-cols-2"><p>I help organizations identify and understand their digital risks through hands-on penetration testing, vulnerability assessment, OSINT, network security, and incident response.</p><p>My approach combines technical depth with clear communication: validate what is exploitable, explain why it matters, and turn every finding into an actionable path forward.</p></div>
      <div className="mt-10 flex flex-wrap gap-2">{["Security+", "Network+", "CRTA", "EHE", "CND", "CTF Player"].map(item => <span key={item} className="light-chip">{item}</span>)}</div>
    </div></div></section>

    <section id="expertise" className="section-pad bg-[#0b1512]"><div className="shell"><div className="grid items-end gap-8 lg:grid-cols-[1fr_.62fr]"><div><SectionLabel>Security expertise</SectionLabel><h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.95] tracking-[-0.055em]">Built to investigate.<br /><span className="text-zinc-600">Trained to protect.</span></h2></div><p className="max-w-xl text-base leading-8 text-zinc-400 lg:pb-2">Focused security services that move from discovery to evidence, prioritization, and practical remediation.</p></div>
      <div className="mt-16 grid border-l border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">{services.map(service => { const Icon = service.icon; return <article key={service.title} className="service-card group"><div className="flex items-start justify-between"><span className="grid size-12 place-items-center border border-white/10 text-emerald-300 transition group-hover:border-emerald-400/40 group-hover:bg-emerald-400/10"><Icon className="size-5" /></span><span className="font-mono text-[11px] text-zinc-600">{"// "}{service.number}</span></div><h3 className="mt-8 text-2xl font-semibold tracking-tight">{service.title}</h3><p className="mt-4 min-h-24 text-sm leading-7 text-zinc-400">{service.text}</p><div className="mt-7 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="dark-chip">{tag}</span>)}</div></article>; })}</div>
    </div></section>

    <section id="experience" className="section-pad bg-[#07100e]"><div className="shell grid gap-16 lg:grid-cols-[.68fr_1.32fr]"><div><SectionLabel>Experience</SectionLabel><h2 className="mt-6 text-5xl font-semibold tracking-[-0.05em]">Field-tested<br />experience.</h2><p className="mt-6 max-w-sm text-base leading-8 text-zinc-500">Hands-on work in offensive security, real-world vulnerability discovery, and continuous technical development.</p></div><div className="timeline">
      <article className="timeline-item"><div className="timeline-dot"><Crosshair className="size-4" /></div><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="eyebrow">Mar 2026 — May 2026</p><h3>Penetration Tester Intern</h3><p className="company">National Cyber Security Center (NCSCJO)</p></div><span className="place">Remote · Jordan</span></div><p className="description">Developed practical experience in identifying, analyzing, and addressing security vulnerabilities while working with tools and techniques used to test systems and improve security posture.</p></article>
      <article className="timeline-item"><div className="timeline-dot"><LockKeyhole className="size-4" /></div><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="eyebrow">Oct 2024 — May 2026</p><h3>Penetration Tester</h3><p className="company">JoHub</p></div><span className="place">Full-time</span></div><p className="description">Worked across penetration testing and product development, strengthening practical skills in web security, responsive design, back-end network development, and problem solving.</p></article>
      <article className="timeline-item"><div className="timeline-dot"><GraduationCap className="size-4" /></div><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="eyebrow">Sep 2026 — Nov 2026</p><h3>Cybersecurity &amp; Web Development Program</h3><p className="company">42 Amman</p></div><span className="place">Amman · Jordan</span></div><p className="description">Completed hands-on training in HTML, CSS, JavaScript, web vulnerability discovery and security testing, Linux fundamentals, and Git version control. Collaborated on SecLabs, an interactive web security graduation project demonstrating attacks and mitigations.</p><a className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 hover:text-emerald-200" href="https://github.com/Professor606/42GraduationProject" target="_blank" rel="noreferrer">Explore the graduation project <ArrowUpRight className="size-4" /></a></article>
      <article className="timeline-item"><div className="timeline-dot"><GraduationCap className="size-4" /></div><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="eyebrow">2022 — 2026</p><h3>Bachelor&apos;s in Cyber Security</h3><p className="company">Middle East University Jordan</p></div><span className="place">Amman · Jordan</span></div><p className="description">Academic foundation in cybersecurity, networking, secure systems, development, and the technical disciplines behind modern offensive and defensive security operations.</p></article>
    </div></div></section>

    <section className="section-pad border-y border-white/10 bg-[#0d1a17]"><div className="shell grid gap-14 lg:grid-cols-2"><div className="achievement-panel"><div className="flex items-center justify-between"><SectionLabel>CTF achievement</SectionLabel><Binary className="size-6 text-emerald-400" /></div><p className="mt-10 font-mono text-[clamp(5rem,13vw,9rem)] font-semibold leading-none tracking-[-0.08em] text-white">#04</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">Globally ranked on Infinity Learning</h2><p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">Placed fourth among more than 22,217 users after solving 77 cybersecurity challenges and reaching the Competent level with 1,440 points.</p><div className="mt-9 grid grid-cols-3 border border-white/10">{[["22K+", "Users"], ["77", "Challenges"], ["1,440", "Points"]].map(([v,l]) => <div key={l} className="border-r border-white/10 p-4 last:border-r-0"><p className="font-mono text-xl text-white">{v}</p><p className="mt-1 text-[10px] uppercase tracking-widest text-zinc-600">{l}</p></div>)}</div></div>
      <div className="flex flex-col justify-center"><SectionLabel>Security & Kali toolkit</SectionLabel><h2 className="mt-6 max-w-xl text-5xl font-semibold leading-[.98] tracking-[-0.05em]">The offensive toolkit behind the work.</h2><p className="mt-6 max-w-xl text-base leading-8 text-zinc-500">Hands-on tools for reconnaissance, web application testing, exploitation, traffic analysis, password auditing, and vulnerability assessment.</p><div className="mt-10 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3">{securityTools.map((tool, index) => <div key={tool} className="flex items-center gap-3 border-b border-r border-white/10 p-4 font-mono text-xs text-zinc-300"><span className="text-emerald-400">{String(index + 1).padStart(2, "0")}</span>{tool}</div>)}</div></div>
    </div></section>

    <section id="development" className="section-pad bg-[#f1f3ee] text-[#0b1512]"><div className="shell grid gap-14 lg:grid-cols-[.72fr_1.28fr]"><div><SectionLabel>Programming & Development</SectionLabel><h2 className="mt-6 max-w-xl text-[clamp(2.7rem,5vw,5rem)] font-semibold leading-[.96] tracking-[-0.055em]">Code that supports the security mindset.</h2><p className="mt-7 max-w-md text-base leading-8 text-zinc-600">A practical development stack spanning web interfaces, back-end systems, automation, programming foundations, and structured problem solving. Applied HTML, CSS, and JavaScript in the 42 Amman Cybersecurity & Web Development program, alongside Linux and Git workflows.</p></div>
      <div className="grid border-l border-t border-black/10 sm:grid-cols-2 xl:grid-cols-3">{developmentSkills.map((skill, index) => <article key={skill.name} className="dev-skill-card group"><div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]"><span className="dev-skill-meta">{skill.type}</span><span className="text-zinc-400">DEV // {String(index + 1).padStart(2, "0")}</span></div><h3 className="mt-9 text-2xl font-semibold tracking-[-0.035em]">{skill.name}</h3><div className="mt-auto h-px w-10 bg-emerald-500 transition-all duration-300 group-hover:w-full" /></article>)}</div>
    </div></section>

    <section id="projects" className="section-pad border-t border-white/10 bg-[#0b1512]"><div className="shell"><div className="grid items-end gap-8 lg:grid-cols-[1fr_.6fr]"><div><SectionLabel>Featured team project</SectionLabel><h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.96] tracking-[-0.055em]">SecLabs.<br /><span className="text-zinc-500">Learn the vulnerability. Test the defense.</span></h2></div><p className="max-w-xl text-base leading-8 text-zinc-400">42 Amman · Cybersecurity &amp; Web Development graduation project · Sep–Nov 2026. Developed collaboratively with the team credited in the project repository.</p></div>
      <div className="mt-12 grid gap-6 lg:grid-cols-[.95fr_1.05fr]"><div className="border border-emerald-400/20 bg-[#0d1a17] p-7 md:p-10"><div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-emerald-300"><ShieldCheck className="size-5" /> Interactive Web Security Sandbox</div><p className="mt-6 text-base leading-8 text-zinc-300">A browser-based educational sandbox built with HTML, CSS, and JavaScript. It demonstrates how common web vulnerabilities work and lets learners compare vulnerable and protected implementations in controlled simulations.</p><div className="mt-8 flex flex-wrap gap-2">{["HTML", "CSS", "JavaScript", "Web Security", "OWASP", "Git"].map(item => <span className="dark-chip" key={item}>{item}</span>)}</div><div className="mt-9 flex flex-wrap gap-5"><a href="https://professor606.github.io/42GraduationProject/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200">Live demo <ArrowUpRight className="size-4" /></a><a href="https://github.com/Professor606/42GraduationProject" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-emerald-300">Source code &amp; team credits <ExternalLink className="size-4" /></a></div></div>
      <div className="grid gap-3"><article className="border border-white/10 p-6"><p className="font-mono text-xs text-emerald-300">LAB // 01</p><h3 className="mt-3 text-xl font-semibold">Clickjacking</h3><p className="mt-3 text-sm leading-7 text-zinc-400">Explore deceptive UI overlays and iframe-based attacks, then compare framing defenses such as CSP frame-ancestors.</p></article><article className="border border-white/10 p-6"><p className="font-mono text-xs text-emerald-300">LAB // 02</p><h3 className="mt-3 text-xl font-semibold">Open Redirect</h3><p className="mt-3 text-sm leading-7 text-zinc-400">Test simulated untrusted redirect destinations and understand URL validation and allow-list defenses.</p></article><article className="border border-white/10 p-6"><p className="font-mono text-xs text-emerald-300">LAB // 03</p><h3 className="mt-3 text-xl font-semibold">DOM Clobbering</h3><p className="mt-3 text-sm leading-7 text-zinc-400">Inspect how injected DOM elements affect JavaScript globals and how type checking and scoping reduce risk.</p></article></div></div></div></section>

    <section id="media" className="section-pad bg-[#07100e]"><div className="shell"><div className="grid items-end gap-8 lg:grid-cols-[1fr_.62fr]"><div><SectionLabel>Media & public impact</SectionLabel><h2 className="mt-6 max-w-5xl text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.95] tracking-[-0.055em]">Cybersecurity insights,<br /><span className="text-zinc-600">carried beyond the lab.</span></h2></div><p className="max-w-xl text-base leading-8 text-zinc-400 lg:pb-2">Press coverage, published awareness guidance, a professional profile, and community education focused on making digital safety practical.</p></div>
      <div className="mt-16 grid border-l border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">{mediaItems.map((item, index) => <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="media-card group"><div className="flex items-center justify-between"><span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300"><Newspaper className="size-4" />{item.source}</span><span className="font-mono text-[10px] text-zinc-600">{String(index + 1).padStart(2, "0")}</span></div><div className="mt-8 flex items-center gap-2"><span className="dark-chip">{item.type}</span><span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">{item.date}</span></div><h3 dir="rtl" className="mt-7 text-right text-xl font-semibold leading-8 tracking-tight">{item.title}</h3><p className="mt-5 text-sm leading-7 text-zinc-500">{item.summary}</p><div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-xs font-medium text-zinc-400"><span>Read original</span><ArrowUpRight className="size-4 text-emerald-400 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div></a>)}</div>
    </div></section>

    <section id="credentials" className="section-pad bg-[#f1f3ee] text-[#0b1512]"><div className="shell"><div className="grid items-end gap-8 lg:grid-cols-[1fr_.6fr]"><div><SectionLabel>Licenses & Certifications</SectionLabel><h2 className="mt-6 max-w-4xl text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[.96] tracking-[-0.055em]">Every credential.<br />One complete record.</h2></div><p className="max-w-lg text-base leading-8 text-zinc-600 lg:pb-2">All 32 licenses and certifications across red teaming, ethical hacking, networking, incident response, cloud, governance, IoT, and critical infrastructure protection.</p></div>
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{credentials.map((credential, index) => <article key={`${credential.title}-${credential.issuer}`} className="credential-card"><div className="flex items-start justify-between"><span className={`credential-icon ${credential.accent}`}><Award className="size-5" /></span><span className="font-mono text-[10px] text-zinc-400">CERT // {String(index + 1).padStart(2, "0")}</span></div><p className="mt-8 font-mono text-3xl font-semibold tracking-[-0.05em]">{credential.short}</p><h3 className="mt-3 min-h-14 text-lg font-semibold leading-6">{credential.title}</h3><p className="mt-3 text-sm text-zinc-600">{credential.issuer}</p><p className="mt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-400">Credential ID: <span className="normal-case tracking-normal text-zinc-600">{credential.id}</span></p><div className="mt-auto flex items-center justify-between border-t border-black/10 pt-4 text-xs text-zinc-500"><span>{credential.date}</span>{credential.url ? <a href={credential.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-semibold text-[#0b1512] hover:text-emerald-700">Verify <ArrowUpRight className="size-3.5" /></a> : <span>Listed credential</span>}</div></article>)}</div>
    </div></section>

    <section id="contact" className="relative overflow-hidden bg-emerald-400 py-28 text-[#06100d] md:py-36"><div className="contact-grid absolute inset-0 opacity-25" aria-hidden="true" /><div className="shell relative z-10"><p className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">Ready when you are // 2026</p><div className="mt-7 grid items-end gap-10 lg:grid-cols-[1fr_auto]"><h2 className="max-w-5xl text-[clamp(3.5rem,8vw,8rem)] font-semibold leading-[.85] tracking-[-0.075em]">Let&apos;s make the<br />next system safer.</h2><a href={linkedinUrl} target="_blank" rel="noreferrer" className="contact-button group" aria-label="Connect with Zaid on LinkedIn"><ExternalLink className="size-7" /><ArrowUpRight className="size-7 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a></div>
      <div className="contact-methods">{contactMethods.map(method => { const Icon = method.icon; return <a key={method.label} href={method.href} target={method.href.startsWith("http") ? "_blank" : undefined} rel={method.href.startsWith("http") ? "noreferrer" : undefined} className="contact-method group"><span className="grid size-10 place-items-center border border-black/20"><Icon className="size-5" /></span><span><span className="block font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">{method.label}</span><span className="mt-1 block text-sm font-semibold">{method.value}</span></span><ArrowUpRight className="ml-auto size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>; })}</div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-black/20 pt-7"><p className="font-mono text-xs uppercase tracking-[0.15em]">Penetration testing · Security engineering · Incident response</p><a href={linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold underline decoration-black/30 underline-offset-4 hover:decoration-black">Connect on LinkedIn <ArrowUpRight className="size-4" /></a></div></div></section>
    <footer className="bg-[#07100e] py-8"><div className="shell flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><Brand /><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">© 2026 Zaid Ziad Almaiah · Amman, Jordan</p></div></footer>
  </main>;
}
