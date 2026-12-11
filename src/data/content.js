// All copy lives here. `placeholder: true` marks anything still waiting for a real image/link.
export const person = {
  name: 'Kartika Nana Naulita',
  program: "Informatics Engineering '24",
  tagline: 'UI/UX Design · Web Development · Computer Networks',
  school: 'Institut Teknologi Sepuluh Nopember (ITS)'
}

export const contacts = {
  email: 'kartikanananaulita@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kartikanana',
  github: 'https://github.com/K-naulita',
  loop: 'https://its.id/m/loopnaulita',
  instagram: 'https://www.instagram.com/k.naulita'
}

// 7 pages; the reel has 14 windows = each page twice (window i -> page i % 7)
export const pages = [
  { n: 1, title: 'About Me', route: '/about', blurb: 'Who is behind the pond' },
  { n: 2, title: 'Code Lab', route: '/code', blurb: "Web projects, teaching sessions, and C and Go materials for **140+** participants" },
  { n: 3, title: 'Leadership', route: '/leadership', blurb: "Led a **29**-member division, with tutoring for **1,500+** participants" },
  { n: 4, title: 'Design', route: '/design', blurb: "UI/UX in Figma, plus ETC Instagram growth from **0** to **500** followers in **6** months" },
  { n: 5, title: 'Milestones', route: '/milestones', blurb: "GPA **3.88**, **Rp25 million** research funding, OSN Informatics **4th** and **5th**" },
  { n: 6, title: 'Say Hi', route: '/contact', blurb: "Send a message" },
  { n: 7, title: 'Toolkit', route: '/toolkit', blurb: "**7** programming languages, plus React, Figma, Wireshark and Docker" }
]
export const reelWindows = Array.from({ length: 14 }, (_, i) => ({ index: i, page: pages[i % 7], image: null, placeholder: true }))

export const about = {
  dates: 'Aug 2024 – Aug 2028 (expected)',
  gpa: '3.88 / 4.00',
  interests: ['Computer Networks', 'Human-Computer Interaction', 'Social activities, committees and organizations'],
  strengths: ['Problem-solving', 'Quick decisions', 'Adaptability', 'Technical material development', 'Structured research through stakeholder interviews'],
  portrait: { src: 'img/foto-diri.jpg', card: 'img/foto-kartu.jpg', alt: 'Portrait of Kartika Nana Naulita' }
}

export const milestones = [
  { big: '3.88', label: 'GPA', text: 'Out of 4.00, Informatics Engineering at ITS.' },
  { big: 'Rp25M', label: 'HETI ITS Innovation Program', text: 'Research funding awarded in 2026; it funds Pulih.kan.' },
  { big: '3rd', label: 'Rank in MIPA', text: 'SMAN 1 Bojonegoro.' },
  { big: '4th', label: 'OSN Informatics 2022', text: 'Regency level; advanced to provincial.' },
  { big: '5th', label: 'OSN Informatics 2023', text: 'Regency level; advanced to provincial.' },
  { big: 'Semi', label: 'Schematics NLC 2023', text: 'Semifinalist, third of five stages.' },
  { big: '1st', label: 'Rocket Acceleration', text: 'Pulih.kan selected for the first stage.' }
]

export const roles = [
  { n: 1, start: '2026-10', group: 'Event Committees', title: 'Coordinator of Material Commission', org: 'LKMM Pra-TD FTEIC ITS 2026', dates: 'Oct – Nov 2026', big: '1,000+', bigLabel: 'first-year students', bullets: ['Materials for 1,000+ first-year students', 'Led a 20-member team', 'Slides and resources', 'Learning assignments'], photo: { src: 'img/leadership/lkmm-pratd2026.jpeg', alt: 'LKMM Pra-TD FTEIC ITS 2026 activity', pos: '50% 50%' } },
  { n: 2, start: '2026-02', group: 'Organizations and Departments', title: 'Vice Head of Competition Development Bureau, Research and Technology Dept.', org: 'HMTC ITS', dates: 'Feb 2026 – present', bullets: ['Competition programs', 'ETC (Elite TC Champion), SkenaIT and TC Quadrathlon curriculum', 'Incentive proposals'], photo: { src: 'img/leadership/hmtc.jpg', alt: 'HMTC ITS activity', pos: '50% 45%' } },
  { n: 3, start: '2026-05', group: 'Event Committees', title: 'Coordinator of Materials', org: 'LKMM TD HMTC ITS 2026', dates: 'May – Jun 2026', big: '150+', bigLabel: 'participants', bullets: ['Division for 150+ participants', 'Speakers, facilitators, materials'], photo: { src: 'img/leadership/lkmm-td.jpg', alt: 'LKMM TD HMTC ITS 2026 group photo', pos: '50% 55%' } },
  { n: 4, start: '2026-03', group: 'Communities and Ventures', title: 'Co-Founder and Program Development Manager', org: 'SHealth Community', dates: 'Mar 2026 – present', big: '40+', bigLabel: 'participants', bullets: ['Women-led Gen Z health community', 'Programs with 40+ participants', 'MC'], photo: { src: 'img/leadership/shealth.jpg', alt: 'Five SHealth Community team members posing together', pos: '50% 30%' } },
  { n: 5, start: '2026-01', group: 'Communities and Ventures', title: 'Chief Marketing Officer', org: 'Pulih.kan Indonesia', dates: 'Jan 2026 – present', bullets: ['Marketing and branding', 'Recruitment and onboarding', 'Figma UI/UX', 'Promotional content and outreach'], tools: ['Figma'], photo: { src: 'img/leadership/pulihkan-bpbd.jpg', alt: 'Pulih.kan team in front of the BPBD Kota Bogor office', pos: '50% 50%' } },
  { n: 6, start: '2025-10', group: 'Event Committees', title: 'Vice Head of Material and Method', org: 'INI LHO ITS! 2026', dates: 'Oct 2025 – Apr 2026', big: '300–800', bigLabel: 'tryout participants', bullets: ['Presentations, guidebooks, resources', 'Pre-tryout tutoring for 300 to 800 participants over four days', 'Recorded solutions', 'Presentation introducing 40 ITS departments'], photo: { src: 'img/leadership/ini-lho.jpg', alt: 'INI LHO ITS! committee group photo in front of the live tutoring screen', pos: '50% 50%' } },
  { n: 7, start: '2025-10', group: 'Event Committees', title: 'Data Center Facilitator', org: 'LKMM Pra-TD', dates: 'Oct 2025 – Jan 2026', big: '800+', bigLabel: 'new students', bullets: ['Data for 800+ new students', 'Attendance and scores', 'Class organization', 'Foundational training'], photo: { src: 'img/leadership/data-center.jpg', alt: 'Group photo of the LKMM Pra-TD data center team, all giving a thumbs up', pos: '50% 40%' } },
  { n: 8, start: '2025-07', group: 'Event Committees', title: 'Staff Material and Method', org: 'GERIGI x UKM EXPO ITS 2025', dates: 'Jul 2025 – Feb 2026', big: '96', bigLabel: 'presidium members (MC)', bullets: ['Materials and booklets', 'Mentor frameworks, Mentor School', 'MC for 96 presidium members'], photo: { src: 'img/leadership/gerigi.jpg', alt: 'GERIGI x UKEX 2025 committee group photo', pos: '50% 50%' } },
  { n: 9, start: '2025-03', group: 'Organizations and Departments', title: 'Staff Material BST', org: 'Schematics ITS', dates: 'Mar – Dec 2025', bullets: ['See the Schematics BST 2025 book on the Code Lab shelf'], book: 'schematics-bst-2025', photo: { src: 'img/leadership/bst.jpeg', alt: 'Schematics BST 2025 activity', pos: '50% 50%' } },
  { n: 10, start: '2025-03', group: 'Organizations and Departments', title: 'Staff Robotika Mengajar', org: 'ITS Robotics', dates: 'Mar 2025 – Jan 2026', bullets: ['See the Robotika Mengajar book on the Code Lab shelf'], book: 'robotika-mengajar', photo: { src: 'img/leadership/robotika.jpg', alt: 'Robotika Mengajar session with high-school students', pos: '50% 35%' } },
  { n: 11, start: '2024-10', group: 'Event Committees', title: 'Staff Material and Method', org: 'INI LHO ITS! 2025', dates: 'Oct 2024 – Mar 2025', bullets: ['Materials and liaison', 'Stakeholder interviews and content checks', 'Backup questions and verified solutions'], photo: { src: 'img/leadership/ini-lho2025.jpeg', alt: 'INI LHO ITS 2025 committee activity', pos: '50% 50%' } },
  { n: 12, start: '2022-07', group: 'Teaching and Mentoring', title: 'Head of Extracurricular, OSN Informatics Club', org: 'SMAN 1 Bojonegoro', dates: 'Jul 2022 – Aug 2023', bullets: ['Competition preparation', 'Logic and algorithm training', 'Registration'], photo: { src: 'img/leadership/osn.jpeg', alt: 'OSN Informatics club activity', pos: '50% 50%' } },
  { n: 13, start: '2024-01', group: 'Teaching and Mentoring', title: 'Private Tutor', org: 'Independent', dates: 'Jan 2024 – Apr 2025', big: '664', bigLabel: 'PM score, UTBK 2025 (one student)', bullets: ['Math reasoning and UTBK prep'], photo: { src: 'img/leadership/utbk.jpg', alt: 'UTBK tutoring activity', pos: '50% 35%' } },
  { n: 14, start: '2026-01', group: 'Communities and Ventures', title: 'Volunteer, Marketing and Design', org: 'Chaturbumi (Pulih.kan sub-branch)', dates: 'Jan 2026 – present', bullets: ['Marketing and branding', 'Recruitment and onboarding', 'Promotional content and outreach', 'Instagram @chaturbumi and its design work'], photo: { src: 'img/leadership/chaturbumi.jpeg', alt: 'Chaturbumi volunteer activity', pos: '50% 50%' } },
  { n: 15, start: '2026-09', group: 'Teaching and Mentoring', title: 'Computer Networks Teaching Assistant', org: 'Informatics Engineering, ITS', dates: 'Sep – Dec 2026', bullets: ['Lab sessions', 'Evaluating pre-lab and practical work', 'Helping students'], photo: { src: 'img/leadership/cn-ta.jpg', alt: 'Subnetting exercise: a network topology with ten numbered subnets', pos: '48% 50%' } }
]
export const roleGroups = [
  { n: 1, name: 'Event Committees', ids: [1, 3, 6, 7, 8, 11] },
  { n: 2, name: 'Organizations and Departments', ids: [2, 9, 10] },
  { n: 3, name: 'Communities and Ventures', ids: [4, 5, 14] },
  { n: 4, name: 'Teaching and Mentoring', ids: [12, 13, 15] }
]

// Shelves on the Code Lab page. `cover` drives the builder-designed cover (src/components/CoverArt.vue).
// `facing: true` = the cover faces front on the shelf. `h` = spine height in px.
export const shelves = [
  { id: 'projects', title: 'Projects', note: 'Things I designed and built' },
  { id: 'teaching', title: 'Teaching and labs', note: 'Material, sessions and mentoring' },
  { id: 'github', title: 'GitHub', note: 'Repositories on github.com/K-naulita' },
  { id: 'github2', title: '', note: '', label: 'GitHub, continued' }
]
export const books = [
  { id: 'pulihkan', shelf: 'projects', title: 'Pulih.kan', short: 'Pulih.kan', kind: 'Web platform', facing: true, h: 250, spine: '#2f6a6a',
    text: 'A disaster response and recovery platform that connects company CSR programs with on-the-ground recovery, including home repair. My role in the product: UI/UX in Figma. Funded through the HETI ITS Innovation Program (Rp25 million, 2026) and passed the first stage of Rocket Acceleration.', tools: ['Figma'], repo: null, demo: 'https://pulihkan.space', demoLabel: 'Live demo: pulihkan.space',
    cover: { type: 'roof', bg: ['#2f6a6a', '#183C42'], fg: '#F2E8DA', accent: '#E9A9B9', title: 'pulih.kan', sub: 'web platform · UI/UX' } },
  { id: 'kppl', w: 46, sx: { font: "800 1.02rem/1 'Playfair Display',serif", color: '#394a43', ls: '.2em', up: true, band: '#394a43' }, shelf: 'projects', title: 'KPPL community service', short: 'KPPL', kind: 'Websites', h: 215, spine: '#E9A9B9',
    text: 'Websites for TK Tunas Bangsa and TK Roudlotul Jannah, Surabaya, for promotion and simpler registration. Built with Google Sites. The TK Roudlotul Jannah site is linked below.', tools: ['Google Sites'], demo: 'https://sites.google.com/view/tkroudhotuljannah11', demoLabel: 'View the TK Roudlotul Jannah site',
    cover: { type: 'type', bg: ['#F6EBD8', '#F6EBD8'], fg: '#394a43', accent: '#E9A9B9', title: 'KPPL', sub: 'community service · two kindergarten websites' } },
  { id: 'asteria-python', w: 74, sx: { font: "800 1.12rem/1 Inter,sans-serif", color: '#183C42', ls: '-.01em', up: true, band: '#183C42' }, shelf: 'teaching', title: 'Python Instructor, Asteria Community', short: 'Asteria Python', kind: 'Teaching', h: 195, spine: '#F2C14E',
    text: 'Feb – Jun 2026. Lesson plans and project-based learning for elementary students.', tools: ['Python'],
    cover: { type: 'circles', bg: ['#F6E3A1', '#F2C14E'], fg: '#394a43', accent: '#4D8580', title: 'Python for little learners', sub: 'Asteria Community' } },
  { id: 'schematics-bst-2025', w: 54, sx: { font: "italic 400 1.45rem/1 'Instrument Serif',serif", color: '#fffaf0', ls: '.01em', up: false, band: '#F6EBD8' }, shelf: 'teaching', title: 'Schematics BST 2025', short: 'Schematics BST', kind: 'Teaching', h: 230, spine: '#c24a73',
    text: 'C basics and advanced Go (concurrency, goroutines), quizzes, final projects. I wrote these materials, and they are published on the Schematics BST wiki.', tools: ['C', 'Go'],
    demo: 'https://github.com/Schematics-BST/BootcampBasic2025/wiki', demoLabel: 'Open the BST 2025 materials wiki',
    cover: { type: 'grid', bg: ['#c24a73', '#8c3550'], fg: '#fffaf0', accent: '#F6EBD8', title: 'BST 2025', sub: 'C · Go · goroutines' } },
  { id: 'robotika-mengajar', w: 64, sx: { font: "500 .86rem/1 Inter,sans-serif", color: '#fffaf0', ls: '.32em', up: true, band: '#F28C38' }, shelf: 'teaching', title: 'Robotika Mengajar, ITS Robotics', short: 'Robotika Mengajar', kind: 'Teaching', h: 205, spine: '#4D8580',
    text: 'Mar 2025 – Jan 2026. Sensors, microcontrollers, basic programming materials, videos, high-school sessions. Platforms used: ESP32 and ESP8266 (Wi-Fi and Bluetooth microcontrollers for beginner to intermediate projects), Arduino Uno and Mega (reading sensors and controlling basic components), and Raspberry Pi and Jetson Nano (mini computers for heavier processing, edge computing and camera-based projects).', tools: ['ESP32', 'ESP8266', 'Arduino Uno / Mega', 'Raspberry Pi', 'Jetson Nano'],
    cover: { type: 'circuit', bg: ['#B9DAD2', '#8ccdc6'], fg: '#183C42', accent: '#F28C38', title: 'Robotika Mengajar', sub: 'ITS Robotics' } },
  { id: "rekamku", w: 56, sx: { font: "800 1.02rem/1 'Playfair Display',serif", color: "#F2E8DA", ls: ".14em", up: true, band: "#E9A9B9" }, shelf: "github", title: "RekamKu", short: "RekamKu", kind: "Web · Security · Team", h: 236, spine: "#183C42", team: "Team project; one of the main contributors.",
    text: "A personal medical-record web app for patients with chronic illness. Files are encrypted in layers (DES-CBC, RC4, AES-256-GCM), access is shared with RSA, and PDFs carry digital signatures. An Information Security course project.", tools: [], repo: "https://github.com/mashitaaa/RekamKu", demo: null,
    cover: {"type": "grid", "bg": ["#183C42", "#0b2b33"], "fg": "#F2E8DA", "accent": "#E9A9B9", "title": "RekamKu", "sub": "encrypted medical vault"} },
  { id: "tiketin", w: 62, sx: { font: "800 1.1rem/1 Inter,sans-serif", color: "#fffaf0", ls: ".06em", up: true, band: "#F6EBD8" }, shelf: "github", title: "TIKETIN Concert", short: "TIKETIN", kind: "Web · Team of 2", h: 222, spine: "#c24a73", team: "Team of two.",
    text: "A concert ticket platform: numbered seat selection, simulated QR payment, e-ticket, a gate scanner, and admin, organizer, officer and customer roles. Midtrans integration is not tested yet.", tools: ["CodeIgniter 4", "PHP", "MySQL", "Bootstrap", "Chart.js"], repo: "https://github.com/K-naulita/Tiketin", demo: null,
    cover: {"type": "type", "bg": ["#F6EBD8", "#F6EBD8"], "fg": "#c24a73", "accent": "#c24a73", "title": "TIKETIN", "sub": "concert tickets · seats · QR"} },
  { id: "career-path-advisor", w: 66, sx: { font: "italic 400 1.45rem/1 'Instrument Serif',serif", color: "#fffaf0", ls: ".01em", up: false, band: "#F6EBD8" }, shelf: "github", title: "Career Path Advisor", short: "Career Path", kind: "Web · Knowledge-based system · Solo", h: 246, spine: "#4D8580", team: "Solo project.",
    text: "A career map for ITS Informatics students: profession match, competency gaps, and course recommendations with explanations. It holds 89 courses, 26 professions, 60 competencies and 10 inference rules. Final project for Knowledge-Based Systems Engineering.", tools: ["HTML", "JavaScript", "Neo4j (Cypher)"], repo: "https://github.com/K-naulita/CareerPathAdvisor", demo: "https://careerpathadvisor.naulita.workers.dev/",
    cover: {"type": "nodes", "bg": ["#4D8580", "#244C50"], "fg": "#F2E8DA", "accent": "#F2C14E", "title": "Career Path Advisor", "sub": "profession match · gaps · courses"} },
  { id: "praktikum-jarkom", w: 60, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#F2E8DA", ls: ".02em", up: false, band: "#A6B88B" }, shelf: "github", title: "Computer Networks Practicum", short: "Jarkom Praktikum", kind: "Networks · Individual report", h: 212, spine: "#244C50", team: "Individual report.",
    text: "Packet analysis, VLSM subnetting, routing, DHCP, DNS, an Nginx reverse proxy and a firewall in GNS3. The final topology has 31 nodes.", tools: ["GNS3", "Docker", "Wireshark", "iptables", "FRRouting", "BIND9", "ISC DHCP", "Nginx"], repo: "https://github.com/K-naulita/Praktikum-Jaringan-Komputer-2025", demo: null,
    cover: {"type": "nodes", "bg": ["#244C50", "#0b2b33"], "fg": "#F2E8DA", "accent": "#A6B88B", "title": "Jaringan Komputer", "sub": "31-node GNS3 topology"} },
  { id: "health-api", w: 50, sx: { font: "500 .86rem/1 Inter,sans-serif", color: "#fffaf0", ls: ".3em", up: true, band: "#183C42" }, shelf: "github", title: "Health API Deployment", short: "Health API", kind: "Networks · DevOps · Individual", h: 196, spine: "#F28C38", team: "Individual project.",
    text: "A Flask REST API in a Docker container, deployed to an Azure VPS behind an Nginx reverse proxy, configured with Ansible and shipped by GitHub Actions CI/CD. A Netics 2026 assignment.", tools: ["Flask", "Docker", "Nginx", "Ansible", "GitHub Actions"], repo: "https://github.com/K-naulita/health-api", demo: null,
    cover: {"type": "circuit", "bg": ["#F6D3A5", "#F28C38"], "fg": "#183C42", "accent": "#183C42", "title": "Health API", "sub": "Flask · Docker · Nginx · Ansible"} },
  { id: "its-view", w: 58, sx: { font: "italic 400 1.45rem/1 'Instrument Serif',serif", color: "#F2E8DA", ls: ".01em", up: false, band: "#F2C14E" }, shelf: "github", title: "ITS View and Sea Escape", short: "ITS View", kind: "Visual · Computer graphics · Team of 2", h: 230, spine: "#2f6a6a", team: "Team of two.",
    text: "ITS View is a 3D scene of the ITS roundabout with lighting, shadows, day and night, and an interactive camera. My part: the roundabout, roads, gate and pedestrian bridge; the camera, lighting, textures and page were done with my partner. Sea Escape is a 2D underwater animation.", tools: ["WebGL", "JavaScript"], repo: "https://github.com/K-naulita/GrafikaKomputer", demo: null,
    cover: {"type": "circles", "bg": ["#2f6a6a", "#183C42"], "fg": "#F2E8DA", "accent": "#F2C14E", "title": "ITS View", "sub": "WebGL roundabout · Sea Escape"} },
  { id: "momakan", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#183C42", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github', title: "MoMakan", short: "MoMakan", kind: "Desktop · Individual", h: 150, spine: "#F2C14E", team: "Individual.",
    text: "A cheap-eats catalog around ITS: WPF with the MVVM pattern, SQL Server, light and dark themes.", tools: [], repo: "https://github.com/K-naulita/MoMakan_ETSPBKK-", demo: null,
    cover: {"type": "grid", "bg": ["#F2C14E", "#F2C14E"], "fg": "#183C42", "accent": "#183C42", "title": "MoMakan", "sub": "Desktop"} },
  { id: "signifyid", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#F2E8DA", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github2', title: "SignifyID", short: "SignifyID", kind: "Web · Team", h: 170, spine: "#4D8580", team: "Team.",
    text: "A React app. She worked on pages including Register, Permission, TranscribeMe, TranslateMe, Navbar and Dashboard.", tools: [], repo: "https://github.com/K-naulita/SignifyID", demo: null,
    cover: {"type": "circuit", "bg": ["#4D8580", "#4D8580"], "fg": "#F2E8DA", "accent": "#F6EBD8", "title": "SignifyID", "sub": "Web"} },
  { id: "pda-simulator", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#F2E8DA", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github2', title: "PDA Simulator", short: "PDA Simulator", kind: "Web · Automata · Team of 3", h: 160, spine: "#c24a73", team: "Team of 3.",
    text: "A pushdown automata simulator that tests whether a string is accepted.", tools: [], repo: "https://github.com/K-naulita/PDASimulator", demo: "https://k-naulita.github.io/PDASimulator/",
    cover: {"type": "circles", "bg": ["#c24a73", "#c24a73"], "fg": "#F2E8DA", "accent": "#F6EBD8", "title": "PDA Simulator", "sub": "Web · Automata"} },
  { id: "sistem-terdistribusi", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#F2E8DA", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github2', title: "Distributed Systems", short: "Distributed", kind: "Systems · Individual", h: 175, spine: "#183C42", team: "Individual.",
    text: "Bully election, a FUSE filesystem and total-order multicast, all in Go.", tools: [], repo: "https://github.com/K-naulita/SistemTerdistribusi", demo: null,
    cover: {"type": "nodes", "bg": ["#183C42", "#183C42"], "fg": "#F2E8DA", "accent": "#F6EBD8", "title": "Distributed Systems", "sub": "Systems"} },
  { id: "goroutine-dad-jokes", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#183C42", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github2', title: "GoRoutine Dad Jokes", short: "GoRoutine", kind: "Systems · Individual", h: 150, spine: "#F28C38", team: "Individual.",
    text: "50 goroutines reaching an API with a cache and a mutex.", tools: [], repo: "https://github.com/K-naulita/GoRoutineDadJokes_SISTER", demo: null,
    cover: {"type": "grid", "bg": ["#F28C38", "#F28C38"], "fg": "#183C42", "accent": "#183C42", "title": "GoRoutine Dad Jokes", "sub": "Systems"} },
  { id: "wazuh-rules", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#F2E8DA", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github2', title: "Wazuh Rules", short: "Wazuh Rules", kind: "Security · Individual", h: 165, spine: "#244C50", team: "Individual.",
    text: "Custom SIEM rules: SSH brute force, critical file changes, SQL injection, reverse shell and more.", tools: [], repo: "https://github.com/K-naulita/Wazuh-Rules-Task2", demo: null,
    cover: {"type": "circuit", "bg": ["#244C50", "#244C50"], "fg": "#F2E8DA", "accent": "#F6EBD8", "title": "Wazuh Rules", "sub": "Security"} },
  { id: "robot-path-planning", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#183C42", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github2', title: "Robot Path Planning", short: "Robot Path", kind: "AI · Team of 4", h: 155, spine: "#E9A9B9", team: "Team of 4.",
    text: "A comparison of A* and IDA* on a grid with obstacles.", tools: [], repo: "https://github.com/K-naulita/KKA-Robot-Path-Planning-di-Grid-dengan-Rintangan", demo: null,
    cover: {"type": "circles", "bg": ["#E9A9B9", "#E9A9B9"], "fg": "#183C42", "accent": "#183C42", "title": "Robot Path Planning", "sub": "AI"} },
  { id: "whats-on-bojonegoro", w: 46, sx: { font: "italic 500 1.05rem/1 'Cormorant Garamond',serif", color: "#183C42", ls: '.04em', up: false, band: 'transparent' }, shelf: 'github2', title: "What's on Bojonegoro", short: "Bojonegoro", kind: "Web · Individual", h: 145, spine: "#6f7f4a", team: "Individual.",
    text: "A website about Bojonegoro: profile, food and tourism, in HTML, CSS and Bootstrap.", tools: [], repo: "https://github.com/K-naulita/Quiz1PWEBD-Whats-on-Bojonegoro", demo: "https://k-naulita.github.io/Quiz1PWEBD-Whats-on-Bojonegoro",
    cover: {"type": "nodes", "bg": ["#6f7f4a", "#6f7f4a"], "fg": "#183C42", "accent": "#183C42", "title": "What's on Bojonegoro", "sub": "Web"} }
]

export const toolkit = {
  tools: [
    { name: 'C', icon: 'siC' }, { name: 'C++', icon: 'siCplusplus' }, { name: 'Python', icon: 'siPython' },
    { name: 'Go', icon: 'siGo' }, { name: 'HTML', icon: 'siHtml5' }, { name: 'CSS', icon: 'siCss3' },
    { name: 'MySQL / SQL', icon: 'siMysql' }, { name: 'Bash', icon: 'siGnubash' },
    { name: 'Figma', icon: 'siFigma' }, { name: 'Canva', icon: 'siCanva' },
    { name: 'Google Docs', icon: 'siGoogledocs' }, { name: 'Google Sheets', icon: 'siGooglesheets' }, { name: 'Google Slides', icon: 'siGoogleslides' },
    { name: 'Word', letter: 'W', color: '#2B579A' }, { name: 'Excel', letter: 'X', color: '#217346' }, { name: 'PowerPoint', letter: 'P', color: '#D24726' },
    { name: 'GitHub', icon: 'siGithub' }
  ],
  areas: ['Computer Networks', 'Troubleshooting', 'UI/UX', 'HCI', 'Web Development', 'Programming Education', 'Robotics / IoT', 'Technical Writing', 'Program Management', 'Team Leadership', 'Public Speaking', 'Stakeholder Coordination', 'Social Media and Brand Communication']
}

// Design page: three sections (Pulih.kan, Chaturbumi, ETC), same layout each.
// Each section has a `cover` (Instagram profile screenshot) and `rolls` (film rolls, up to 3 frames).
// A frame holds one or more images in `srcs` (path relative to public/). A frame missing from a roll is hidden.
// `src: null` / `srcs: []` = labeled slot waiting for her design. Pulih.kan UI/UX is still a slot.
const D = 'img/design/'
export const designSections = [
  { id: 'pulihkan', n: 1, title: 'Pulih.kan', handle: '@pulih.kan', ring: 'UI/UX · SOCIAL · @PULIH.KAN ·',
    blurb: 'UI/UX in Figma and Instagram designs for Pulih.kan, a platform connecting communities with housing-repair help after disasters.',
    tags: ['UI/UX Design', 'Social Media Design'],
    cover: { srcs: [D + 'pk-profile.jpg'], alt: '@pulih.kan Instagram profile with its post grid', caption: 'The @pulih.kan Instagram profile and feed.' },
    rolls: [
      { id: 'uiux', title: 'UI/UX', frames: [
        { title: 'Landing page hero', story: 'Pulih.kan', caption: 'Pulih.kan UI/UX in Figma: the landing page hero with its navigation bar (Donation, Maps, News, Services, Volunteer, Partners).', tools: ['Figma'], srcs: [D + 'pk-ui-hero.png'] },
        { title: 'Design board', story: 'Pulih.kan', caption: 'Pulih.kan UI/UX in Figma: the working board with login and register screens, the donation page, the volunteer form, news cards and full-page layouts.', tools: ['Figma'], srcs: [D + 'pk-ui-board.png'] },
        { title: 'Footer', story: 'Pulih.kan', caption: 'Pulih.kan UI/UX in Figma: the footer with the platform description and contact links.', tools: ['Figma'], srcs: [D + 'pk-ui-footer.png'] }
      ] },
      { id: 'social', title: 'Social Media', frames: [
        { title: 'Awareness posts', story: '@pulih.kan', caption: 'Instagram posts: Kalimantan, Padang and Sumatra updates, a disaster-data chart, and the story behind Pulih.kan.', tools: [],
          srcs: [D + 'pk-kalimantan.jpg', D + 'pk-top9.jpg', D + 'pk-story.jpg', D + 'pk-padang.jpg', D + 'pk-sumatera.jpg'] },
        { title: 'Campaign and events', story: '@pulih.kan', caption: 'A booth poster (Find Us Here, 14 to 15 October 2026), an open-donation post and a long-format introduction page.', tools: [],
          srcs: [D + 'pk-findus.jpg', D + 'pk-donation.jpg', D + 'pk-intro.jpg'] },
        { title: 'Stickers', story: '@pulih.kan', caption: 'A Pulih.kan sticker set.', tools: [], srcs: [D + 'pk-stickers.png'] }
      ] }
    ] },
  { id: 'chaturbumi', n: 2, title: 'Chaturbumi', handle: '@chaturbumi', ring: 'SOCIAL · INSTAGRAM · @CHATURBUMI ·',
    blurb: 'Instagram design work for Chaturbumi, a Pulih.kan sub-branch.',
    tags: ['Social Media Design', 'Instagram'],
    cover: { srcs: [D + 'cb-profile.jpg'], alt: '@chaturbumi Instagram profile', caption: 'The @chaturbumi Instagram profile.' },
    rolls: [
      { id: 'social', title: 'Social Media', frames: [
        { title: 'Your move, start here', story: '@chaturbumi', caption: 'Instagram post: Your Move, Start Here!', tools: [], srcs: [D + 'cb-move.jpg'] },
        { title: 'Call to volunteers', story: '@chaturbumi', caption: 'Instagram post: Open Call, Volunteers.', tools: [], srcs: [D + 'cb-volunteers.jpg'] },
        { title: 'Chaturbumi campaign', story: '@chaturbumi', caption: 'Campaign creative for Chaturbumi.', tools: [], srcs: [D + 'cb-chatur.png', D + 'cb-ready.png'] }
      ] }
    ] },
  { id: 'etc', n: 3, title: 'ETC', handle: '@etc.champions', ring: 'SOCIAL · INSTAGRAM · @ETC.CHAMPIONS ·',
    blurb: 'Instagram designs for ETC (Elite TC Champions), part of the Research and Technology Department, HMTC ITS.',
    tags: ['Social Media Design', 'Instagram'],
    cover: { srcs: [D + 'etc-profile.jpg'], alt: '@etc.champions Instagram profile', caption: 'The @etc.champions Instagram profile.' },
    rolls: [
      { id: 'social', title: 'Social Media', frames: [
        { title: 'Elite TC Champions', story: '@etc.champions', caption: 'Instagram post introducing ETC and its official logo.', tools: [], srcs: [D + 'etc-champions.jpg'] },
        { title: 'Kawal Tim and Info Lomba', story: '@etc.champions', caption: 'Instagram post: Kawal Tim and Info Lomba.', tools: [], srcs: [D + 'etc-kawal-tim.jpg'] },
        { title: 'Seminar Dosen', story: '@etc.champions', caption: 'ETC Seminar Dosen promotional design.', tools: [], srcs: [D + 'etc-semdos.jpeg'] }
      ] }
    ] }
]
