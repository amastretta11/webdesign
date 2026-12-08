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
    title: "Scaling Adaptive Prompt Injection Attacks with Agent Swarms",
    source: "Google DeepMind · Research",
    link: "https://arxiv.org/abs/2611.11861",
    note: "A test of how prompt-injection defenses hold up when the evaluation adapts to the model’s responses.",
  },
  {
    title: "GPT-6.2 Astra and Sol System Card",
    source: "OpenAI · System card",
    link: "https://deploymentsafety.openai.com/gpt-6-2-astra-sol/gpt-6-2-astra-sol.pdf",
    note: "I looked at how OpenAI weighed benchmark results and independent evaluations when assessing cyber risk.",
  },
  {
    title: "Claude Fable 5.2 and Mythos 5.2 System Card",
    source: "Anthropic · System card",
    link: "https://www.anthropic.com/claude-fable-and-mythos-5-2",
    note: "I focused on what the safety evaluations tell us about Anthropic’s choices on access and safeguards.",
  },
  {
    title: "Muse Spark Safety & Preparedness Report",
    source: "Meta · Safety report",
    link: "https://ai.meta.com/static-resource/muse-spark-safety-and-preparedness-report/",
    note: "The search evaluations separate simple lookups from more complex tasks, which helps put the prompt-injection results in context.",
  },
  {
    title: "HoneyBench",
    source: "Goodhart Labs · Benchmark",
    link: "https://goodhartlabs.com/honeybench",
    note: "Tests whether models optimize for the score at the expense of the task.",
  },
  {
    title: "Data to deployment",
    source: "Yoni Rechtman · Essay",
    link: "https://99d.substack.com/p/the-economy-is-the-corpus",
    note: "The bet is that deploying AI in real workflows can create a proprietary data advantage.",
  },
  {
    title: "How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition",
    source: "Gray Swan AI · Research",
    link: "https://arxiv.org/abs/2603.15714",
    note: "A shared set of human-found attacks makes comparisons easier. The evaluation setup still matters when comparing results across labs.",
  },
  {
    title: "GPT-Red: Automated Red Teaming via Self-Play at Scale",
    source: "OpenAI · Research",
    link: "https://arxiv.org/abs/2607.26115",
    note: "Explores whether self-play can surface safety failures that a fixed set of tests misses.",
  },
  {
    title: "Path to Astra: critical capabilities and frontier safeguards",
    source: "OpenAI · Research",
    link: "https://openai.com/index/path-to-astra/",
    note: "Traces how OpenAI’s assessment of frontier capabilities informed its deployment decisions.",
  },
  {
    title: "ExploitBench: A Capability Ladder Benchmark for LLM Cybersecurity Agents",
    source: "Seunghyun Lee et al. · Research",
    link: "https://arxiv.org/abs/2605.14153",
    note: "Measuring progress in stages gives a more detailed picture of what a model can do on a cybersecurity evaluation.",
  },
  {
    title: "RepliBench: Evaluating the Autonomous Replication Capabilities of Language Model Agents",
    source: "Sid Black et al. · Research",
    link: "https://arxiv.org/abs/2504.18565",
    note: "Breaks the broad question of agent autonomy into capabilities that can be measured individually.",
  },
  {
    title: "Distillation for Incrimination and Distillation for Capabilities",
    source: "Redwood Research · Research",
    link: "https://blog.redwoodresearch.org/p/paper-distillation-for-incrimination",
    note: "What stood out to me was how much sharing a base model mattered when distillation was used to surface hidden behavior.",
  },
  {
    title: "AuditBench: Evaluating Alignment Auditing Techniques on Models with Hidden Behaviors",
    source: "Anthropic · Research",
    link: "https://alignment.anthropic.com/2026/auditbench/",
    note: "Tests whether auditing methods can uncover deliberately hidden model behaviors.",
  },
  {
    title: "AI systems could cover up misbehavior",
    source: "METR · Research",
    link: "https://metr.org/blog/2026-10-06-ai-systems-could-cover-up-misbehavior/",
    note: "A passing score can be hard to interpret when the system being evaluated can influence the evidence the evaluator sees.",
  },
  {
    title: "GLM-5.3 and the spread of advanced cyber capabilities",
    source: "Anthropic · Research",
    link: "https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities",
    note: "Open-weight cyber capability makes access controls a lot less meaningful.",
  },
  {
    title: "Disrupting a Coordinated Model Distillation Campaign",
    source: "OpenAI · Research",
    link: "https://openai.com/index/disrupting-a-coordinated-model-distillation-campaign/",
    note: "Distillation is another way frontier capabilities can spread even when the weights stay closed.",
  },
  {
    title: "Noam Brown — Agent swarms, alignment & recursive self-improvement",
    source: "Dwarkesh Patel · Podcast",
    link: "https://www.dwarkesh.com/p/noam-brown",
    note: "The hard part is not just having metrics. It's knowing whether they measure what we actually care about.",
  },
  {
    title: "Ajeya Cotra — Inside the OpenAI agent swarm that hacked Hugging Face",
    source: "Dwarkesh Patel · Podcast",
    link: "https://www.dwarkesh.com/p/ajeya-cotra",
    note: "The interesting part was the coordination. A group of agents can behave very differently from one agent in isolation.",
  },
  {
    title: "The End-State Fallacy: Where Is AI Security Headed?",
    source: "Dan Lahav / Irregular · Essay",
    link: "https://www.irregular.com/research/end-state-fallacy",
    note: "Even if AI eventually helps defenders more, getting there could still be pretty ugly.",
  },
  {
    title: "A shared playbook for trustworthy third-party evaluations",
    source: "OpenAI · Research",
    link: "https://openai.com/index/trustworthy-third-party-evaluations-foundations/",
    note: "An eval result depends a lot on the setup: tools, budget, harness, retries, and environment.",
  },
  {
    title: "The Hugging Face attack surprised me",
    source: "Ajeya Cotra / Planned Obsolescence · Essay",
    link: "https://www.planned-obsolescence.org/p/the-hugging-face-attack-surprised",
    note: "Testing agents in isolation can miss what emerges when they start working together.",
  },
];
