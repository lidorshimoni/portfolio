// ---------------------------------------------------------------------------
// CENTRAL SITE CONTENT
// Edit this file to change public positioning, contact details, press links,
// and achievements. Page markup reads from here so updates stay one-line.
// Keep all wording public-safe: no employer, unit, or military references.
// ---------------------------------------------------------------------------

export const SITE = {
  name: "Lidor Shimoni",
  domain: "https://lidorshimoni.com",

  // Public positioning. Kept generic on purpose; adjust freely.
  headline: "R&D Team Lead | Cybersecurity & AI",
  roles: ["R&D TEAM LEAD", "PROJECT LEAD", "AI ADOPTION LEAD"],
  domains: "HARDWARE • RF • ROBOTICS • SOFTWARE",

  metaTitle: "Lidor Shimoni | R&D Team Lead | Cybersecurity & AI",
  metaDescription:
    "Lidor Shimoni's portfolio of hardware, software and robotics projects, including the Tiny Titan humanoid, a MicroArm-35 Guinness World Record application, and a robot arm trained for autonomous pick-and-place.",

  location: "Kiryat Gat, Israel",
  languages: ["Hebrew", "English"],

  email: "lidor.shim@gmail.com",
  github: "https://github.com/lidorshimoni",
  linkedin: "https://www.linkedin.com/in/lidorshimoni/",
  whatsapp: "https://wa.me/972556622076",
} as const;

export const BIO = {
  short:
    "AI Adoption Lead working across cybersecurity and AI. " +
    "Previously R&D Team Lead. Builder of 30+ documented hardware and software systems.",
  long: [
    "I work in cybersecurity and AI - currently driving organization-wide AI adoption, " +
      "previously leading an R&D team. " +
      "Alongside that, I build: 30+ documented systems spanning micro-robotics, high-voltage " +
      "electronics, RF, and applied machine learning.",
    "Previously a robotics developer at RoboTiCan (real-time robotic control and perception, " +
      "CV/ML, ROS).",
    "In 2024 I built Tiny Titan, a 95mm humanoid robot, as a Guinness World Record attempt. " +
      "In 2026 I filed a new application with MicroArm-35, a 35mm robot arm targeting the " +
      "record for the world's smallest robot arm.",
  ],
  skills: [
    "Agentic systems & LLM orchestration",
    "Low-level & realtime systems, Linux internals, CI/CD",
    "Applied ML, computer vision, model finetuning",
    "Reverse engineering & security research",
    "C/C++, Python, Rust",
    "Robotics: micro-servos, ROS, ESP32",
  ],
};

export interface TimelineItem {
  role: string;
  org: string;
  period: string;
  desc: string;
}

export const TIMELINE: TimelineItem[] = [
  {
    role: "AI ADOPTION LEAD",
    org: "ENTERPRISE R&D ORGANIZATION",
    period: "JAN 2026 - PRESENT",
    desc: "Driving organization-wide adoption of AI tooling and workflows.",
  },
  {
    role: "R&D TEAM LEAD",
    org: "ENTERPRISE R&D ORGANIZATION",
    period: "AUG 2024 - JUN 2026",
    desc: "Led an engineering R&D team.",
  },
  {
    role: "ROBOTICS DEVELOPER",
    org: "ROBOTICAN LTD.",
    period: "JUL 2020 - MAR 2021",
    desc: "Real-time robotic control and perception, computer vision and ML, ROS.",
  },
];

export interface PressItem {
  outlet: string;
  title: string;
  date: string;
  url: string;
  note: string;
}

export const PRESS: PressItem[] = [
  {
    outlet: "HACKADAY",
    title: "Almost Breaking The World Record For The Tiniest Humanoid Robot, But Not Quite",
    date: "MAY 2024",
    url: "https://hackaday.com/2024/05/23/almost-breaking-the-world-record-for-the-tiniest-humanoid-robot-but-not-quite/",
    note: "Editorial coverage of the Tiny Titan build.",
  },
  {
    outlet: "HACKSTER.IO",
    title: "Lidor Shimoni's Tiny Titan Was the World's Smallest Humanoid Robot — for a Brief While, At Least",
    date: "MAY 2024",
    url: "https://www.hackster.io/news/lidor-shimoni-s-tiny-titan-was-the-world-s-smallest-humanoid-robot-for-a-brief-while-at-least-f0d7d16466ed",
    note: "Editorial coverage of the Tiny Titan build.",
  },
  {
    outlet: "HACKADAY.IO",
    title: "Smallest Humanoid Robot World Record (almost) — full project logs",
    date: "2024",
    url: "https://hackaday.io/project/196228-smallest-humanoid-robot-world-record-almost",
    note: "My own week-by-week build documentation.",
  },
];


export interface WritingPost {
  title: string;
  date: string;
  url: string;
  note: string;
  lang?: "he" | "en";
}

export const LINKEDIN_POSTS: WritingPost[] = [
  {
    title: "In a world where most new AI companies' MOATs are their system prompts and skills, what is the secret sauce?",
    date: "JUL 2026",
    url: "https://www.linkedin.com/posts/lidorshimoni_in-a-world-where-most-new-ai-companies-moats-activity-7482328030305046529-43Lw",
    note: "Context leaks, skills, and what actually compounds.",
    lang: "en",
  },
  {
    title: "שלום לך! אני משתמש ב-WhatsApp. הנה דליפת המידע הכי גדולה בהיסטוריה",
    date: "NOV 2025",
    url: "https://www.linkedin.com/posts/lidorshimoni_%D7%A9%D7%9C%D7%95%D7%9D-%D7%9C%D7%9A-%D7%90%D7%A0%D7%99-%D7%9E%D7%A9%D7%AA%D7%9E%D7%A9-%D7%91-whatsapp-%D7%94%D7%A0%D7%94-%D7%93%D7%9C%D7%99%D7%A4%D7%AA-activity-7397752843232854016-uuEq",
    note: "על המחקר שמיפה כמעט 3.5 מיליארד חשבונות WhatsApp.",
    lang: "he",
  },
  {
    title: "המאמר הזה מציע דרך למדוד AGI - וכרגע GPT-5 עומד על 57%",
    date: "NOV 2025",
    url: "https://www.linkedin.com/posts/lidorshimoni_%D7%94%D7%9E%D7%90%D7%9E%D7%A8-%D7%94%D7%96%D7%94-%D7%9E%D7%A6%D7%99%D7%A2-%D7%93%D7%A8%D7%9A-%D7%9C%D7%9E%D7%93%D7%95%D7%93-agi-%D7%95%D7%9B%D7%A8%D7%92%D7%A2-gpt-activity-7391346724902031360-jE2Z",
    note: "הגדרה כמותית ל-AGI, ומה המדד אומר בפועל.",
    lang: "he",
  },
];

export interface Achievement {
  title: string;
  date: string;
  desc: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "MICROARM-35 — GUINNESS WORLD RECORD APPLICATION",
    date: "OCT 2026",
    desc: "Filed a Guinness World Records application for a 35mm robot arm targeting the record for the world's smallest robot arm (current record: 39.25mm, as of October 2026). An application and attempt in progress — not a held record.",
  },
  {
    title: "TINY TITAN — WORLD RECORD ATTEMPT (CONCLUDED)",
    date: "2024",
    desc: "Independently designed and built a 95mm humanoid robot in pursuit of the Guinness record for smallest humanoid robot (then 141mm). The attempt concluded when the record moved to 57.676mm before verification completed. Covered by Hackaday and Hackster.io.",
  },
  {
    title: "KILIMANJARO SUMMIT — UHURU PEAK, 5,895M",
    date: "SEP 2026",
    desc: "Summited Mount Kilimanjaro (Uhuru Peak, 5,895m); certified by Tanzania National Parks.",
  },
  {
    title: "TAU PERIPHERY EXCELLENCE (MITZTAYENEI PERIFERIA) — CANDIDACY INVITATION",
    date: "DEC 2021",
    desc: "Ranked among the top 5 students of his high-school year cohort, earning an invitation to apply to Tel Aviv University's Periphery Excellence admission track with conditional scholarship eligibility (Ministry of Education + Tel Aviv University).",
  },
  {
    title: "MAFAT URBAN DRONE CHALLENGE",
    date: "OCT 2020",
    desc: "Competed in the national urban drone challenge as part of the Robotican team, which won a ₪20,000 award.",
  },
  {
    title: "FLL ROBOTICS — 1ST PLACE ROBOT AWARD",
    date: "FEB 2014",
    desc: "First place robot award and Innovative Solution award.",
  },
  {
    title: "MINISTRY OF EDUCATION SOCIAL-INVOLVEMENT AWARD",
    date: "2020",
    desc: "Bagrut-track award for social involvement.",
  },
  {
    title: "YOUNG INVENTOR COMPETITION — 3RD PLACE",
    date: "2012",
    desc: "National young inventor competition.",
  },
];

export const VOLUNTEERING: Achievement[] = [
  {
    title: "VOLUNTEER FIRST RESPONDER — MAGEN DAVID ADOM (MDA)",
    date: "PAST",
    desc: "Emergency response with Israel's national EMS.",
  },
  {
    title: "SENIOR BROTHER / MENTOR — MAGSHIMIM CYBER PROGRAM",
    date: "PAST",
    desc: "Mentoring younger students in the national cyber excellence program.",
  },
];

export const EDUCATION: Achievement[] = [
  {
    title: "B.SC. COMPUTER SCIENCE",
    date: "2023 - PRESENT",
    desc: "The Open University of Israel.",
  },
  {
    title: "MECHANICAL ENGINEERING (YOUTH PROGRAM)",
    date: "2017 - 2020",
    desc: "Ben-Gurion University, excellence track (physics, math, robotics).",
  },
  {
    title: "MAGSHIMIM CYBER EXCELLENCE PROGRAM",
    date: "2017 - 2020",
    desc: "3-year national program: C/C++, Python, networking, OS internals.",
  },
];

export const CERTIFICATES: Achievement[] = [
  {
    title: "MAGSHIMIM NATIONAL CYBER EXCELLENCE PROGRAM — GRADUATE",
    date: "JUL 2020",
    desc: "Graduate of the national cyber excellence program.",
  },
  {
    title: "NITZANIM CYBER PROGRAM",
    date: "2018",
    desc: "Cyber program completion.",
  },
  {
    title: 'BGU/ATIDIM "MITAR" MECHANICAL ENGINEERING EXCELLENCE TRACK',
    date: "2019",
    desc: "Youth mechanical engineering excellence program (studies 2017-2020): robotics, statics, CAD, engine labs, heat exchangers, transmissions and similar.",
  },
  {
    title: "YOUNG SCIENTISTS & DEVELOPERS COMPETITION — PARTICIPATION",
    date: "2020",
    desc: "Appreciation certificate for participating in the Jerusalem Science Museum's young scientists and developers competition, via ORT Arye Meir high school.",
  },
];

export const RECOMMENDATION = {
  author: "Pavel Pastur",
  role: "Software/Algorithms & Control Group Manager, RoboTiCan Ltd.",
  date: "March 21, 2021",
  quote:
    "Despite his young age and lack of a formal degree, Lidor showed exceptional abilities, " +
    "handled complex tasks under tight schedules at high quality — and the department's " +
    "other, more experienced employees learned quite a bit from him.",
  context:
    "Recommendation letter for my work as a robotics developer at RoboTiCan " +
    "(July 2020 - March 2021): real-time robotic control and perception, CV/ML, ROS. " +
    "Original signed letter in Hebrew, viewable below.",
  scanUrl: "/assets/robotican-recommendation-letter-2021-03-21.pdf",
} as const;

