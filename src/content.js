export const profile = {
  name: 'Gautam Lasgotra',
  email: 'glasgotra578@gmail.com',
  whatsapp: '917051135222',
  resume: '/Resume_Gautam.pdf',
  github: 'https://github.com/igautamlasgotra',
  linkedin: 'https://linkedin.com/in/igautamlasgotra',
};

/* group: 'internship' and 'personal' show on the main page; everything shows in the archive */
export const projects = [
  {
    id: 'sangam', title: 'LEAD Sangam', group: 'internship', tag: 'Internship at LEAD · Full-Stack Platform', jp: '集会', image: '/work/sangam.webp',
    desc: 'Lead developer of a meeting & member-management platform for a ~200-member organisation, running on a single Firebase backend across a Flutter Android app, a live web dashboard, and a WhatsApp bot on a production number — with ~20 serverless Cloud Functions, role-based access, Gemini-powered directory ranking, and HMAC-verified webhooks.',
    tech: ['Flutter', 'Firebase', 'Cloud Functions', 'Node.js', 'Gemini API'],
    links: [{ name: 'Live Site', url: 'https://lead-sangam.web.app' }],
  },
  {
    id: 'marketbell', title: 'Market Bell', group: 'internship', tag: 'Internship at Yenew Technologies · Live on Google Play', jp: '学習', image: '/work/marketbell.webp',
    desc: 'An online learning marketplace, live on Google Play, with video courses, live classes, quizzes, certificates and course purchases. I built the Flutter app during my internship at Yenew Technologies in a team of 3 developers, owning the app layer, service integrations, Google Play Console setup and Android publishing. I also built and deployed its website.',
    tech: ['Flutter', 'Razorpay', 'Google Play'],
    links: [
      { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.billionit.market_bell' },
      { name: 'Website', url: 'https://marketbell.in' },
    ],
  },
  {
    id: 'shramik', title: 'Shramik', group: 'personal', tag: 'Personal Project · Flutter App', jp: '職人', image: '/work/shramik.webp',
    desc: 'A role-based local-service marketplace (Android) connecting customers, workers, hardware approvers, and admin — with pincode-based discovery, real-time job tracking, document-backed worker verification, and a full UPI-proof → commission → complaint lifecycle. Tested on-device against a live backend.',
    tech: ['Flutter', 'Dart', 'Firebase'],
    links: [
      { name: 'GitHub', url: 'https://github.com/igautamlasgotra/shramik-app' },
      { name: 'Release APK v1.0', url: 'https://github.com/igautamlasgotra/shramik-app/releases/tag/v1.0' },
    ],
  },
  {
    id: 'foundit', title: 'FoundIt', group: 'personal', tag: 'Personal Project · Full-Stack Web App', jp: '発見', image: '/work/foundit.webp',
    desc: 'A campus lost-and-found web app for SMVDU, built and deployed solo — a React front end, an Express REST API with JWT login and user/admin roles, and MongoDB data models. AI matching pairs lost and found reports: a database filter first, then Gemini ranking with a confidence score and a readable reason.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    links: [
      { name: 'Live Site', url: 'https://foundit-phi.vercel.app/' },
      { name: 'GitHub', url: 'https://github.com/igautamlasgotra/FoundIt' },
    ],
  },
  {
    id: 'billionit', title: 'billionitwealth.in', group: 'archive', tag: 'Internship at Yenew Technologies · Website', jp: '投資', image: '/work/billionit.webp',
    desc: 'The website for Billionit Wealth. Built and deployed during my internship at Yenew Technologies.',
    links: [{ name: 'Live Site', url: 'https://billionitwealth.in' }],
  },
];

export const crafts = [
  {
    title: 'Mobile', jp: '携帯', time: 'Primary stack',
    desc: 'Flutter is my primary stack. I take apps end to end, from the data model to a Google Play release.',
    tags: ['Flutter', 'Dart', 'Android Studio', 'Google Play'],
  },
  {
    title: 'Web', jp: '開発', time: 'Full stack',
    desc: 'Web projects built and deployed with Next.js, React and TypeScript, with Node.js and REST APIs behind them.',
    tags: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    title: 'Data & Backend', jp: '基盤', time: 'Systems',
    desc: 'Firebase backends, serverless functions, role-based access and the databases behind them.',
    tags: ['Firebase', 'Cloud Functions', 'MongoDB', 'MySQL', 'SQLite'],
  },
  {
    title: 'AI & Integrations', jp: '知能', time: 'Integrations',
    desc: 'Gemini-powered ranking and matching, plus payments, messaging and sign-in.',
    tags: ['Gemini API', 'Razorpay', 'WhatsApp API', 'Google Sign In', 'Claude Code'],
  },
  {
    title: 'Languages & Tools', jp: '道具', time: 'Day to day',
    desc: 'The rest of the kit I build, test and ship with.',
    tags: ['Python', 'C', 'Git', 'GitHub', 'Vercel', 'VS Code', 'Postman', 'ServiceNow Basics'],
  },
];

export const experience = [
  {
    period: 'May – Jul 2026', title: 'Mobile Application Developer', company: 'LEAD — LJK Economic Growth & Development Dialogue · Internship',
    desc: 'As lead developer, built and shipped LEAD Sangam — a meeting & member-management platform for a ~200-member organisation — on one Firebase backend spanning a Flutter Android app, a live web dashboard, and a WhatsApp bot on a production number. Built ~20 serverless Cloud Functions (Node) with role-based access, Gemini-powered directory ranking, and HMAC-verified webhooks.',
  },
  {
    period: 'Jun – Sep 2026', title: 'Mobile Application Developer Intern', company: 'Yenew Technologies Pvt. Ltd. · Internship',
    desc: 'Built the Flutter app for Market Bell, an online learning marketplace live on Google Play, with video courses, live classes, quizzes, certificates and course purchases. Owned the app layer, service integrations, Google Play Console setup and Android publishing in a team of 3 developers. Also built and deployed marketbell.in and billionitwealth.in.',
  },
  {
    period: 'Jun – Aug 2025', title: 'Full Stack Web Developer Intern', company: 'IIT Jammu · Internship',
    desc: 'Built a MERN-based lost-and-found platform under faculty mentorship — responsive React/Bootstrap interfaces and REST APIs on MongoDB, with Google OAuth 2.0 and role-based protected routes — replacing informal WhatsApp/Telegram channels with a centralized, searchable campus system.',
  },
];

export const learning = [
  {
    jp: '学歴', tag: '2023 – 2027 · Ongoing', title: 'B.Tech in Computer Science & Engineering', place: 'Shri Mata Vaishno Devi University',
    desc: 'Relevant coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, OOP (Java), Software Engineering.',
  },
  {
    jp: '認定', tag: 'Dec 2026 · Certified', title: 'Micro-Certification: Welcome to ServiceNow', place: 'ServiceNow',
    desc: 'Covers ServiceNow platform basics: lists, forms, tasks, dashboards, knowledge and the service catalog.',
  },
];
