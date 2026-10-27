// Everything the page says lives here, so wording and facts can be edited in one place.

export type Line = "work" | "edu" | "prod";

/** Files in public/ need the site's base path when it is served under a sub-path. */
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** A sentence with optional bold runs: plain strings, or { b: "..." } for emphasis. */
export type Rich = (string | { b: string })[];

export type Station = {
  id: string;
  bullet: string;
  line: Line;
  /** Full name used as the section heading. */
  name: string;
  /** Short name used on the map and in the next-stop bar. */
  short: string;
  role?: string;
  place?: string;
  when?: string;
  link?: { href: string; label: string };
  summary?: string;
  facts?: Rich[];
  stack?: string[];
  schools?: { name: string; detail: string }[];
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  /** The stop where Roger is now: drawn as an interchange. */
  interchange?: boolean;
  /** A small stop: shorter section. */
  local?: boolean;
};

export const person = {
  name: "Roger Luo",
  lead: "Full-stack software engineer. I build enterprise backends at JPMorgan Chase and ship my own product, CardCata.",
  email: "rogerluo.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/roger-j-luo",
  resume: asset("/Roger_Luo_Resume.pdf"),
};

export const stations: Station[] = [
  {
    id: "jpmorgan",
    bullet: "J",
    line: "work",
    name: "JPMorgan Chase & Co.",
    short: "JPMorgan Chase",
    role: "Senior Software Engineer",
    place: "Plano, TX",
    when: "May 2023 to now",
    interchange: true,
    summary: "Loan servicing, document platforms and cloud migrations for a regulated bank.",
    facts: [
      [
        "Shipped a CQRS loan-servicing microservice that generates repayment schedules in ",
        { b: "one quarter instead of an estimated three" },
        ", using parallel and adversarial AI agents.",
      ],
      [
        "Scaled a document platform by ",
        { b: "100 million+ rows" },
        " through query rewrites, partitioning and indexing while holding p95 latency.",
      ],
      [
        "Moved a platform serving ",
        { b: "60+ clients" },
        " from on-prem Oracle to AWS Aurora PostgreSQL with Liquibase and Terraform.",
      ],
      [
        "Broke stakeholder needs into epics, then designed a push-pull API for file search and transfer to third-party storage.",
      ],
    ],
    stack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Oracle", "Kubernetes (EKS)", "Liquibase", "Terraform"],
  },
  {
    id: "sbb",
    bullet: "S",
    line: "work",
    name: "SBB Research Group",
    short: "SBB Research Group",
    role: "Software Engineer",
    place: "Northbrook, IL",
    when: "Dec 2018 to Aug 2021",
    summary: "Lead developer of the firm's internal equity trading, historical records and position system.",
    facts: [
      [
        "Cut trading and inventory runtime by ",
        { b: "more than 40%" },
        " with new logic flows and modules, while giving analysts new metrics.",
      ],
      ["Rebuilt the MySQL schema and rewrote queries: ", { b: "up to 80% faster" }, " while storing more data."],
    ],
    stack: ["Java", "Spring Boot", "MySQL"],
  },
  {
    id: "amazon",
    bullet: "A",
    line: "work",
    name: "Amazon",
    short: "Amazon",
    role: "Software Development Engineer Intern",
    place: "Denver, CO",
    when: "Summer 2022",
    local: true,
    summary: "Designed and built a Kotlin Android app that sets up Echo Show devices for in-store demos.",
  },
  {
    id: "cardcata",
    bullet: "C",
    line: "prod",
    name: "CardCata",
    short: "CardCata",
    role: "Founder and full-stack engineer",
    when: "2026 to now",
    link: { href: "https://www.cardcata.com", label: "cardcata.com" },
    summary:
      "A marketplace for trading card shows: collectors search every vendor's stock at a show, vendors run inventory and pricing from their phone.",
    facts: [
      [
        "One TypeScript codebase for iOS, Android and web: React Native (Expo), an Express REST API and PostgreSQL, in Docker on AWS ECS/Fargate.",
      ],
      [
        "Replaced a paid LLM vision API with self-hosted models: a fine-tuned DINOv2 matcher picks the right card ",
        { b: "92% of the time on the first try and 99% in the top five" },
        ", up from 70% and 85% with CLIP.",
      ],
      [
        "233 merged pull requests and about 1,150 tests behind GitHub Actions CI, built with parallel Claude Code agents grounded by CLAUDE.md and AGENTS.md guides.",
      ],
    ],
    image: {
      src: asset("/cardcata-shows.jpg"),
      alt: "CardCata shows list with upcoming card shows in Texas",
      caption: "Pick a show, then search every vendor's cards at it.",
      width: 720,
      height: 1367,
    },
  },
  {
    id: "education",
    bullet: "E",
    line: "edu",
    name: "Education",
    short: "Education",
    schools: [
      { name: "Carnegie Mellon University", detail: "Master of Information Systems Management, Dec 2022. GPA 3.91." },
      { name: "University of Pennsylvania", detail: "BSE in Computer Science, minor in Economics, May 2018." },
    ],
  },
];

export const skills: { title: string; usedAt: string[]; items: string }[] = [
  { title: "Backend", usedAt: ["jpmorgan", "sbb", "cardcata"], items: "Java, Spring Boot, Kafka, REST, GraphQL, CQRS, Node.js and Express" },
  { title: "Data", usedAt: ["jpmorgan", "sbb", "cardcata"], items: "PostgreSQL, Aurora, Oracle, MySQL, DynamoDB, Liquibase" },
  {
    title: "Cloud and delivery",
    usedAt: ["jpmorgan", "cardcata"],
    items: "AWS (EKS, ECS, EC2, S3), Kubernetes, Docker, Terraform, GitHub Actions, feature flags",
  },
  { title: "Frontend and mobile", usedAt: ["amazon", "cardcata"], items: "React, React Native, TypeScript, Kotlin, Swift" },
  { title: "AI-assisted", usedAt: ["jpmorgan", "cardcata"], items: "Claude Code, GitHub Copilot, agent orchestration, MCP servers, ONNX Runtime" },
];
