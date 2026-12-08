export type Project = {
  id: string;
  title: string;
  sub: string;
  desc: string;
  chips: string[];
  link?: string | null;
  note?: string;
  noteLink?: string;
  press?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "yucp",
    title: "Yale Undergraduate Capital Partners",
    sub: "Founder & President",
    desc:
      "Yale's only undergraduate VC club. Built from scratch after realizing no space existed for undergrads to learn venture. 15 VC partnerships, $10B AUM network, 50+ students placed in semester-long roles.",
    chips: ["Venture Capital", "Education", "Community"],
    link: "https://www.yucp.org/",
  },
  {
    id: "matchatretta",
    title: "Matchatretta",
    sub: "Founder",
    desc:
      "Started at Yale out of a deep obsession with ceremonial-grade matcha and good conversation. Campus pop-ups for VCs and founders. 5g per serving, sourced from Uji, Japan.",
    note: "Tried by Luana Lopes (co-founder, Kalshi).",
    noteLink: "https://www.linkedin.com/in/luana-lopes-lara-3151068a/",
    chips: ["Consumer", "Community", "Yale"],
    link: null,
  },
  {
    id: "yodoc",
    title: "Yodoc Mexico",
    sub: "Founder & President",
    desc: "Hosted Mexico's first Junior National Medical Congress.",
    press: "El Sol de Puebla",
    chips: ["Healthcare", "Social Impact", "Mexico"],
    link: null,
  },
  {
    id: "bicimix",
    title: "Bici-Mix",
    sub: "Designer & Builder",
    desc:
      "Built the first bicycle-powered concrete mixer @15. Watched a mason hand-mix concrete in a low-income community outside Puebla, Mexico and couldn't let it go.",
    chips: ["Hardware", "Construction", "Mexico"],
    link: null,
  },
];

export type Experience = {
  company: string;
  location: string;
  period: string;
  role: string;
  group?: string;
  bullets: (string | { label: string; href: string })[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: "General Analysis",
    location: "San Francisco, CA",
    period: "Oct 2026 – Present",
    role: "Chief of Staff",
    bullets: [
      "Working on understanding and securing increasingly capable AI systems.",
      {
        label: "Read my writing on MalwareBench",
        href: "https://generalanalysis.com/malwarebench",
      },
    ],
  },
  {
    company: "Centerview Partners",
    location: "Menlo Park, CA",
    period: "Jul 2025 – Sep 2026",
    role: "Investment Banking Analyst",
    group: "Technology Group",
    bullets: ["Figuring out how not to bankrupt a business."],
  },
  {
    company: "McKinsey & Company",
    location: "New York, NY",
    period: "2022 · 2023",
    role: "Summer Business Analyst",
    group:
      "Retail Banking & Payments — sophomore summer · Global Healthcare — freshman summer",
    bullets: [],
  },
  {
    company: "Romulus Capital",
    location: "Remote",
    period: "Feb 2022 – May 2022",
    role: "Venture Capital Fellow",
    group: "Early-stage, B2B, construction",
    bullets: [
      "1 of 8 fellows selected worldwide. Learned to source, diligence, and think like an early-stage investor.",
    ],
  },
  {
    company: "Yale University",
    location: "New Haven, CT",
    period: "2021–2025",
    role: "B.A. Economics & Statistics",
    group: "Cum laude · Distinction in Major",
    bullets: [],
  },
];

export type ReadingItem = {
  title: string;
  author: string;
  tag: string;
  link: string;
};

export const READING: ReadingItem[] = [
  {
    title: "The Song of the Cell",
    author: "Siddhartha Mukherjee",
    tag: "science",
    link: "https://www.simonandschuster.com/books/The-Song-of-the-Cell/Siddhartha-Mukherjee/9781982117351",
  },
  {
    title: "Merger Arbitrage: How to Profit from Event-Driven Arbitrage",
    author: "Thomas Kirchner",
    tag: "finance",
    link: "https://www.amazon.com/Merger-Arbitrage-Profit-Event-Driven-Finance/dp/1118736354",
  },
  {
    title: "Mujeres de Ojos Grandes",
    author: "Ángeles Mastretta",
    tag: "fiction",
    link: "https://www.amazon.com/-/es/Mujeres-grandes-Spanish-%C3%81ngeles-Mastretta/dp/8432217166",
  },
  {
    title: "Down and Out in Paris and London",
    author: "George Orwell",
    tag: "memoir",
    link: "https://www.amazon.com/Down-Paris-London-George-Orwell/dp/015626224X",
  },
  {
    title: "The Vital Question",
    author: "Nick Lane",
    tag: "science",
    link: "https://www.amazon.com/dp/0393352978",
  },
  {
    title: "A Monetary and Fiscal History of the United States, 1961–2021",
    author: "Alan S. Blinder",
    tag: "economics",
    link: "https://www.amazon.com/s?k=9780691238388",
  },
];

export type RecentlyItem = {
  title: string;
  source: string;
  link: string;
  note: string;
};

export const RECENTLY: RecentlyItem[] = [
  {
    title: "RepliBench: Evaluating the Autonomous Replication Capabilities of Language Model Agents",
    source: "Sid Black et al. · Research",
    link: "https://arxiv.org/abs/2504.18565",
    note: "Breaks the broad question of agent autonomy into capabilities that can be measured individually.",
  },
  {
    title: "An Independent Safety Evaluation of Kimi K2.5",
    source: "Zheng-Xin Yong et al. · Research",
    link: "https://arxiv.org/abs/2604.03121",
    note: "An independent assessment of the autonomy and safety risks of a capable model with publicly available weights.",
  },
  {
    title: "Scaling Adaptive Prompt Injection Attacks with Agent Swarms",
    source: "Google DeepMind · Research",
    link: "https://arxiv.org/abs/2611.11861",
    note: "A test of how prompt-injection defenses hold up when the evaluation adapts to the model’s responses.",
  },
  {
    title: "ExploitBench: A Capability Ladder Benchmark for LLM Cybersecurity Agents",
    source: "Seunghyun Lee et al. · Research",
    link: "https://arxiv.org/abs/2605.14153",
    note: "Measuring progress in stages gives a more detailed picture of what a model can do on a cybersecurity evaluation.",
  },
  {
    title: "AuditBench: Evaluating Alignment Auditing Techniques on Models with Hidden Behaviors",
    source: "Anthropic · Research",
    link: "https://arxiv.org/abs/2602.22755",
    note: "Tests whether auditing methods can uncover deliberately hidden model behaviors.",
  },
  {
    title: "Distillation for Incrimination and Distillation for Capabilities",
    source: "Redwood Research · Research",
    link: "https://arxiv.org/abs/2610.11012",
    note: "What stood out to me was how much sharing a base model mattered when distillation was used to surface hidden behavior.",
  },
];
