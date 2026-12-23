// Everything you'd normally edit lives in this file.
// To add a project: copy a { } block, change it, and put its picture in shots/.
// The page, the terminal commands and the project count all update by themselves.

const ME = {
  name: "Akshat Kumar",
  user: "akshat-52",
  location: "Bengaluru, India",
  github: "https://github.com/akshat-52",
  builds: "TypeScript, JavaScript, Java",
  about: "I build small web apps that keep your data on your own devices.",
  avatar: "shots/duck.png", // 64 by 64 PNG with a clear background
  resume: "Akshat_Kumar_Resume.pdf", // replace this file to update it. Empty hides the button.
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/akshat-kumar-3221ab203/" },
    { label: "Contact me", mail: "YWtzaGF0c2F0eWFtNTJAZ21haWwuY29t" }  // address in base64, so it never shows on the page
  ]
};

const PROJECTS = [
  {
    id: "hush",
    name: "Hush",
    line: "Private one-on-one chat that leaves nothing behind.",
    points: [
      "Messages travel straight between two browsers, encrypted with AES‑256‑GCM.",
      "The key lives in the invite link, in a part browsers never send to a server.",
      "Photos and videos open once, then get wiped on both sides.",
      "A safety code lets both people check that nobody is in the middle."
    ],
    stack: "JavaScript, WebRTC, PeerJS, Web Crypto",
    story: [
      { q: "Why I built it", a: "I wanted a chat where nothing is kept: no history, no account, and no copy of a photo after it has been opened." },
      { q: "The hard part", a: "If no server is trusted, how do two people share a key, and how do they know nobody is sitting in the middle?" },
      { q: "How I solved it", a: "The key travels in the part of the link that browsers keep to themselves. Both screens then show a short code made from the two devices' connection certificates. If the codes match, the line is direct." }
    ],
    live: "https://akshat-52.github.io/hush/",
    code: "https://github.com/akshat-52/hush",
    shot: "shots/hush.webp", alt: "Hush start screen with a Start a private chat button",
    shape: "phone",                       // phone, wide or plain
    bg: "#0f4a40", ink: "#eafff8", accent: "#5fe0c1"
  },
  {
    id: "yohaku",
    name: "Yohaku",
    line: "A Kindle-style reader for the EPUBs you already own.",
    points: [
      "Drop in books and they stay in your browser. Nothing is uploaded.",
      "Turn pages by tap, swipe, arrow key or scroll, with two pages on wide screens.",
      "Highlights in four colours, notes, bookmarks and search inside the book.",
      "White, sepia, green and dark pages, with control over type and spacing."
    ],
    stack: "JavaScript, IndexedDB, JSZip",
    story: [
      { q: "Why I built it", a: "I wanted the Kindle feel on my phone and laptop, using only books I add myself." },
      { q: "The hard part", a: "A page number means nothing once you change the font size or turn the phone. The same sentence lands on a different page." },
      { q: "How I solved it", a: "Your place is saved as a position in the text, not as a page number. Each time the layout changes, the reader works out which page now holds that spot." }
    ],
    live: "https://akshat-52.github.io/yohaku/",
    code: "https://github.com/akshat-52/yohaku",
    shot: "shots/yohaku.webp", alt: "Yohaku library with a row of book covers",
    shape: "wide",
    bg: "#f4f4f1", ink: "#15191a", accent: "#0b7a70"
  },
  {
    id: "notes",
    name: "Notes",
    line: "Tasks, notes and events, synced through my own laptop.",
    points: [
      "Tasks, notes, events and a log of important things, with search across them.",
      "Works offline first, then syncs changes to a small server I run myself.",
      "The server is one TypeScript file on Node with SQLite.",
      "My phone reaches it from anywhere over Tailscale."
    ],
    stack: "TypeScript, Vite, Node, SQLite",
    story: [
      { q: "Why I built it", a: "I wanted my tasks and notes on both my laptop and phone without handing them to a cloud service." },
      { q: "The hard part", a: "Edits made while the server is out of reach must not be replaced by an older copy when it comes back." },
      { q: "How I solved it", a: "Every change saves on the device first and is marked as pending. Pending changes are always sent before anything is downloaded. Next up is merging edits item by item." }
    ],
    live: "", code: "",                   // empty links are left out
    status: "Runs privately, so there is no public link.",
    shot: "shots/notes.webp", alt: "Notes on two phones: upcoming events in dark mode, and a note being edited in light mode",
    shape: "plain",
    bg: "#ffd0da", ink: "#2b0715", accent: "#8c1540"
  }
];

// Newest first. Any job can have points: [ "...", "..." ].
const JOBS = [
  { role: "Associate Software Engineer", at: "MatrixCare", when: "Sep 2026 to present", where: "Full-time, hybrid, Bengaluru", skills: "Java, JavaServer Pages (JSP)" },
  { role: "Associate Software Engineer", at: "Resmed India", when: "Jun 2025 to Aug 2026", where: "Full-time, hybrid, Bengaluru", skills: "Java, React.js" },
  { role: "Software Engineer Intern", at: "Resmed India", when: "Jul 2024 to Jun 2025", where: "Internship, on-site, Bengaluru", skills: "React.js, TypeScript",
    points: [
      "Built REST APIs for cash deposits and distribution across multiple systems.",
      "Added security tokens to control access to corporate financial processes.",
      "Helped move older JSP screens to React and REST APIs."
    ] }
];

const SCHOOLS = [
  { name: "Vellore Institute of Technology", what: "MTech, Computer Software Engineering", when: "2020 to 2025", grade: "9.21" },
  { name: "SL DAV Public School, Khagaria", what: "", when: "2014 to 2020", grade: "93.4%" },
  { name: "St. Paul's School, Begusarai", what: "", when: "2007 to 2014", grade: "" }
];

// Exact words from LinkedIn recommendations. Leave the list empty to hide the section.
const WORDS = [
  { text: "Akshat has been working as intern under me and he proved himself to be a quick learner.", who: "Vijaya Kumar Bukkambudi", as: "Senior EM, managed Akshat directly" },
  { text: "He approached tasks with curiosity and showed a willingness to learn.", who: "Aarthi Poondi Ananthachari", as: "Senior Software Engineer at MatrixCare, Akshat's mentor" }
];

const SKILLS = [
  { group: "Languages", items: ["Java", "JavaScript", "TypeScript", "SQL", "CSS"] },
  { group: "Frontend", items: ["React.js", "Bootstrap", "JavaServer Pages (JSP)"] },
  { group: "Backend", items: ["Spring Boot", "Node.js", "Express.js"] },
  { group: "Data and tools", items: ["Microsoft SQL Server", "Postman"] }
];

const CERTS = [
  { name: "Security, Compliance, and Identity Fundamentals (SC-900)", by: "Microsoft" },
  { name: "Interactivity with JavaScript", by: "Coursera" }
];
