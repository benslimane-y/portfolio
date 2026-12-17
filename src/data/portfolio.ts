/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type OrgId =
  | "microsoft"
  | "huawei"
  | "anthropic"
  | "microsoft-linkedin"
  | "unesco"
  | "unodc"
  | "open-moocs"
  | "lvmh"
  | "google"
  | "goldman-sachs"
  | "estin"
  | "ef"
  | "sap"
  | "origo"
  | "aws-sbg"
  | "copado";

export type CertCategory = "data-cloud" | "ia-agents" | "cyber-langues" | "business";

export interface Credential {
  /** Visible label, e.g. "Code" or "ID". */
  label: string;
  value: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  org: OrgId;
  category: CertCategory;
  /** Human-readable date, e.g. "7 Nov. 2026". */
  date: string;
  /** Machine-readable date for <time dateTime>. */
  dateISO: string;
  credential?: Credential;
  verifyUrl?: string;
  tags: string[];
  summary: string;
}

export interface FeaturedCert {
  id: string;
  title: string;
  /** Short role name used in compact contexts (command palette). */
  role: string;
  exam: string;
  level: string;
  issuer: string;
  issuedOn: string;
  issuedISO: string;
  validUntil: string;
  validISO: string;
  credentialId: string;
  certificationNumber: string;
  skills: string[];
  verifyUrl: string;
}

export interface Simulation {
  id: string;
  index: string;
  title: string;
  date: string;
  dateISO: string;
  missions: string[];
  enrolmentCode: string;
  userCode: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  org: OrgId;
}

export interface Kpi {
  value: string;
  /** Small unit rendered after the value, e.g. "/20". */
  suffix?: string;
  label: string;
  detail: string;
}

export interface LeadershipRole {
  id: string;
  org: OrgId;
  organization: string;
  context: string;
  role: string;
  period: string;
  status: string;
  tags: string[];
  description: string;
  /** Responsibilities, listed one by one. */
  missions: string[];
  /** Background atmosphere of the role's panel. */
  atmosphere: "british" | "espresso";
}

export interface SemesterResult {
  label: string;
  grade: number;
  note?: string;
}

export interface NavSection {
  id: string;
  label: string;
  /** Longer label used in the command palette. */
  paletteLabel: string;
}

/* ------------------------------------------------------------------ */
/* Identity                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Yanis Benslimane",
  firstName: "Yanis",
  lastName: "Benslimane",
  monogram: "YB",
  school: "ESTIN",
  schoolFull:
    "École Supérieure en Sciences et Technologies de l'Informatique et du Numérique",
  country: "Algérie",
  badge: "ESTIN · 2ème Année Cycle Préparatoire (2CP)",
  headline: "Ingénierie des Données, Cloud & IA.",
  /** Triple profile shown under the headline. */
  highlights: [
    "Excellence académique 2CP ESTIN",
    "Double certifié Microsoft Fabric",
    "Leadership associatif tech (Origo & AWS Student Builder Group)",
  ],
  bio: "J'allie la rigueur mathématique du cycle préparatoire d'ingénieur — 15,78/20 de moyenne en 1CP — à des compétences industrielles vérifiées en Data Engineering, Cloud Computing, IA générative et analyse des risques financiers, que je prolonge par un engagement associatif dans l'écosystème tech de l'ESTIN.",
  linkedin: "https://www.linkedin.com/in/yanis-b-64929a448/",
} as const;

export const navSections: NavSection[] = [
  { id: "microsoft", label: "Microsoft", paletteLabel: "Microsoft Fabric" },
  { id: "leadership", label: "Leadership", paletteLabel: "Leadership & engagement associatif" },
  { id: "certifications", label: "Certifications", paletteLabel: "Coffre-fort des certifications" },
  { id: "simulations", label: "Simulations", paletteLabel: "Simulations Goldman Sachs" },
  { id: "parcours", label: "Parcours", paletteLabel: "Parcours & Roadmap" },
];

/* ------------------------------------------------------------------ */
/* Microsoft — featured                                                */
/* ------------------------------------------------------------------ */

export const featuredCerts: FeaturedCert[] = [
  {
    id: "dp-600",
    title: "Microsoft Certified: Fabric Analytics Engineer Associate",
    role: "Fabric Analytics Engineer Associate",
    exam: "DP-600",
    level: "Associate",
    issuer: "Microsoft",
    issuedOn: "21 Nov. 2026",
    issuedISO: "2026-11-21",
    validUntil: "22 Nov. 2027",
    validISO: "2027-11-22",
    credentialId: "DFAA10C1DADF6DB3",
    certificationNumber: "61L8DA-39356A",
    skills: [
      "Microsoft Fabric",
      "Analytics Engineering",
      "Data Warehousing",
      "KQL & T-SQL",
      "Power BI",
      "Modélisation de données",
    ],
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/yanis-benslimane/credentials/certification/fabric-analytics-engineer-associate?wt.mc_id=certnurture_eml14_email_wwI&tab=credentials-tab",
  },
  {
    id: "dp-700",
    title: "Microsoft Certified: Fabric Data Engineer Associate",
    role: "Fabric Data Engineer Associate",
    exam: "DP-700",
    level: "Associate",
    issuer: "Microsoft",
    issuedOn: "25 Sept. 2026",
    issuedISO: "2026-09-25",
    validUntil: "26 Sept. 2027",
    validISO: "2027-09-26",
    credentialId: "ABE9ABFC2BC655ED",
    certificationNumber: "8A164E-4Y2550",
    skills: [
      "Data Engineering",
      "Architecture Lakehouse",
      "Pipelines ETL/ELT",
      "Apache Spark",
      "Gouvernance des données",
    ],
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/yanis-benslimane/credentials/certification/fabric-data-engineer-associate?wt.mc_id=certnurture_eml14_email_wwl&tab=credentials-tab",
  },
];

/* ------------------------------------------------------------------ */
/* Certification vault                                                 */
/* ------------------------------------------------------------------ */

export const categories: { id: CertCategory; label: string }[] = [
  { id: "data-cloud", label: "Data & Cloud" },
  { id: "ia-agents", label: "IA & Agents" },
  { id: "cyber-langues", label: "Cybersécurité & Langues" },
  { id: "business", label: "Business & Stratégie" },
];

export const categoryLabel: Record<CertCategory, string> = {
  "data-cloud": "Data & Cloud",
  "ia-agents": "IA & Agents",
  "cyber-langues": "Cybersécurité & Langues",
  business: "Business & Stratégie",
};

export const certifications: Certification[] = [
  {
    id: "hcia-datacom",
    title: "HCIA-Datacom",
    issuer: "Huawei Certification",
    org: "huawei",
    category: "data-cloud",
    date: "Déc. 2026",
    dateISO: "2026-12",
    credential: { label: "N°", value: "01010390149810462691409" },
    verifyUrl: "https://e.huawei.com/cn/talent/#/cert/certificate-verification",
    tags: ["Réseaux de données", "Routage & Commutation", "TCP/IP"],
    summary:
      "Certification officielle Huawei Certified ICT Associate (HCIA) en communication de données : fondamentaux des réseaux, routage et commutation. Valide jusqu'au 15 déc. 2029.",
  },
  {
    id: "copado-data-360",
    title: "Copado Certified: Copado Data 360",
    issuer: "Copado",
    org: "copado",
    category: "data-cloud",
    date: "16 Déc. 2026",
    dateISO: "2026-12-16",
    credential: { label: "ID", value: "090545" },
    tags: ["Copado Data 360", "Salesforce", "DevOps"],
    summary:
      "Certification Copado Data 360, délivrée dans le cadre du programme de certification Copado Salesforce DevOps.",
  },
  {
    id: "hcia-cloud-computing-v55",
    title: "HCIA-Cloud Computing V5.5 Course",
    issuer: "Huawei ICT Academy",
    org: "huawei",
    category: "data-cloud",
    date: "7 Nov. 2026",
    dateISO: "2026-11-07",
    credential: { label: "Code", value: "20261107002585" },
    tags: ["Virtualisation", "Architecture Cloud", "Stockage & Réseaux"],
    summary:
      "Complétion du cursus et de l'évaluation HCIA-Cloud Computing V5.5 couvrant les infrastructures cloud, la virtualisation et la gestion des ressources.",
  },
  {
    id: "huawei-cloud-development-concepts",
    title: "Development and Basic Concepts of Cloud Computing",
    issuer: "Huawei ICT Academy",
    org: "huawei",
    category: "data-cloud",
    date: "24 Oct. 2026",
    dateISO: "2026-10-24",
    credential: { label: "Code", value: "ICT20261024000578" },
    tags: ["Cloud Fundamentals", "Infrastructure", "Évolution Cloud"],
    summary: "Fondamentaux technologiques et évolution des architectures Cloud Computing.",
  },
  {
    id: "huawei-cloud-general-knowledge",
    title: "General Knowledge of Cloud Computing",
    issuer: "Huawei ICT Academy",
    org: "huawei",
    category: "data-cloud",
    date: "24 Oct. 2026",
    dateISO: "2026-10-24",
    credential: { label: "Code", value: "ICT20261024000918" },
    tags: ["IaaS / PaaS / SaaS", "Déploiement Cloud"],
    summary: "Modèles de services, architectures de déploiement et concepts essentiels du cloud.",
  },
  {
    id: "copado-agentia-advanced",
    title: "Copado Certified: Agentia Advanced",
    issuer: "Copado",
    org: "copado",
    category: "ia-agents",
    date: "17 Déc. 2026",
    dateISO: "2026-12-17",
    credential: { label: "ID", value: "090670" },
    tags: ["Agents IA", "Copado Agentia", "Salesforce DevOps"],
    summary:
      "Certification avancée Copado Agentia sur les agents IA, délivrée dans le cadre du programme de certification Copado Salesforce DevOps.",
  },
  {
    id: "copado-ai",
    title: "Copado Certified: Copado AI",
    issuer: "Copado",
    org: "copado",
    category: "ia-agents",
    date: "15 Déc. 2026",
    dateISO: "2026-12-15",
    credential: { label: "ID", value: "090330" },
    tags: ["Copado AI", "IA générative", "Salesforce DevOps"],
    summary:
      "Certification Copado AI, délivrée dans le cadre du programme de certification Copado Salesforce DevOps.",
  },
  {
    id: "claude-code-in-action",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    org: "anthropic",
    category: "ia-agents",
    date: "2026",
    dateISO: "2026",
    tags: ["Agentic Coding", "Claude Code", "Automatisation"],
    summary:
      "Ingénierie logicielle assistée par agent IA, orchestration de workflows de développement et productivité technique avec Claude Code.",
  },
  {
    id: "career-essentials-generative-ai",
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn",
    org: "microsoft-linkedin",
    category: "ia-agents",
    date: "16 Nov. 2026",
    dateISO: "2026-11-16",
    credential: {
      label: "ID",
      value: "7b313f746478d3f4bf8a6e7b009ea47e480742258645f70c43f7b9377a45c69c",
    },
    tags: ["Microsoft Copilot", "Generative AI", "Responsible AI"],
    summary:
      "Parcours complet (4h25) sur les fondations de l'IA générative, son intégration métier et les principes d'IA responsable.",
  },
  {
    id: "unesco-ethics-of-ai",
    title: "Global MOOC on the Ethics of AI",
    issuer: "UNESCO & LG AI Research (Coursera)",
    org: "unesco",
    category: "ia-agents",
    date: "1 Oct. 2026",
    dateISO: "2026-10-01",
    credential: { label: "Code", value: "L4DTTAZS6CX5" },
    verifyUrl: "https://coursera.org/verify/L4DTTAZS6CX5",
    tags: ["Éthique IA", "Gouvernance", "Biais algorithmiques"],
    summary:
      "Cadre international de gouvernance, équité algorithmique et enjeux éthiques de l'intelligence artificielle.",
  },
  {
    id: "unodc-cybercrime",
    title: "Cybercrime (SPARK eLearning)",
    issuer: "UNODC — Nations Unies",
    org: "unodc",
    category: "cyber-langues",
    date: "12 Août 2026",
    dateISO: "2026-08-12",
    tags: ["Cybercriminalité", "Sécurité Numérique", "Droit Cyber"],
    summary:
      "Formation officielle de l'Office des Nations Unies contre la drogue et le crime sur les enjeux et mécanismes de la cybercriminalité.",
  },
  {
    id: "english-business-entrepreneurship",
    title: "English for Business and Entrepreneurship MOOC",
    issuer: "OPEN MOOCs (U.S. Dept. of State)",
    org: "open-moocs",
    category: "cyber-langues",
    date: "20 Août 2026",
    dateISO: "2026-08-20",
    tags: ["Business English", "Entrepreneuriat", "International"],
    summary:
      "Programme financé par le Département d'État américain (FHI 360) dédié à la communication professionnelle et entrepreneuriale en anglais.",
  },
  {
    id: "english-career-development",
    title: "English for Career Development MOOC",
    issuer: "OPEN MOOCs (U.S. Dept. of State)",
    org: "open-moocs",
    category: "cyber-langues",
    date: "18 Août 2026",
    dateISO: "2026-08-18",
    tags: ["Career English", "Communication Pro"],
    summary:
      "Programme OPEN MOOCs axé sur la rédaction professionnelle et le développement de carrière en environnement international.",
  },
  {
    id: "inside-lvmh",
    title: "INSIDE LVMH Certificate",
    issuer: "LVMH",
    org: "lvmh",
    category: "business",
    date: "10 Nov. 2026",
    dateISO: "2026-11-10",
    credential: { label: "ID", value: "22ecc8c1-dcfa-4638-a45e-b027420c1814" },
    tags: ["Operations & Supply-Chain", "Retail", "Client Experience"],
    summary:
      "Immersion dans l'écosystème LVMH et ses défis industriels avec double spécialisation Operations & Supply-Chain et Retail & Client Experience.",
  },
  {
    id: "google-digital-marketing",
    title: "Les principes fondamentaux du marketing digital",
    issuer: "Google",
    org: "google",
    category: "business",
    date: "21 Oct. 2026",
    dateISO: "2026-10-21",
    credential: { label: "ID", value: "483165832" },
    tags: ["Stratégie Digitale", "Acquisition", "Analytics"],
    summary:
      "Maîtrise des leviers d'acquisition numérique, présence en ligne et analyse de performance.",
  },
];

/* ------------------------------------------------------------------ */
/* Goldman Sachs simulations (Forage)                                  */
/* ------------------------------------------------------------------ */

export const simulations: Simulation[] = [
  {
    id: "gs-operations",
    index: "01",
    title: "Operations Job Simulation",
    date: "29 Sept. 2026",
    dateISO: "2026-09-29",
    missions: [
      "Fondamentaux des opérations bancaires",
      "Facilitation de transactions Ultra-High Net Worth (UHNW)",
    ],
    enrolmentCode: "6abb75333ac4dea35e0a2488",
    userCode: "6ab04f0c8b93e7892a0f7d33",
  },
  {
    id: "gs-internal-audit",
    index: "02",
    title: "Internal Audit Job Simulation",
    date: "26 Sept. 2026",
    dateISO: "2026-09-26",
    missions: [
      "Fondamentaux de l'audit interne",
      "Évaluation des risques en Global Banking & Markets",
    ],
    enrolmentCode: "6ab796ae5bf1182d2091aa04",
    userCode: "6ab04f0c8b93e7892a0f7d33",
  },
  {
    id: "gs-risk",
    index: "03",
    title: "Risk Job Simulation",
    date: "21 Sept. 2026",
    dateISO: "2026-09-21",
    missions: [
      "Introduction à la gestion du risque",
      "Évaluation de profils clients et d'investissements immobiliers",
    ],
    enrolmentCode: "6ab055ef875b6871a8d4193d",
    userCode: "6ab04f0c8b93e7892a0f7d33",
  },
];

/* ------------------------------------------------------------------ */
/* Academic track & roadmap                                            */
/* ------------------------------------------------------------------ */

/** Formats a grade the French way: 15.78 → "15,78". */
export function formatGrade(grade: number): string {
  return grade.toFixed(2).replace(".", ",");
}

export const academicResults = {
  year1: {
    label: "1CP",
    status: "Validée avec excellence",
    semesters: [
      { label: "Semestre 1", grade: 15.64 },
      { label: "Semestre 2", grade: 15.92, note: "progression continue" },
    ] satisfies SemesterResult[],
    average: 15.78,
  },
  year2: {
    label: "2CP",
    status: "En cours",
    period: "2026–2027",
  },
} as const;

export const academicPillars: string[] = [
  "Algorithmique & Structures de données",
  "Algèbre & Analyse",
  "Architecture des Ordinateurs",
  "Systèmes d'Exploitation",
  "Programmation",
];

export const roadmap: RoadmapItem[] = [
  {
    id: "ef-set",
    title: "EF SET 50-min English Certificate",
    description:
      "Test d'anglais complet de 50 minutes (compréhension écrite et orale) : certificat officiel du niveau, aligné sur l'échelle CECRL.",
    org: "ef",
  },
  {
    id: "sap-joule-studio",
    title: "SAP Joule Studio",
    description: "Conception et orchestration d'agents IA et automatisation métier.",
    org: "sap",
  },
  {
    id: "huawei-hcia-security",
    title: "Huawei HCIA-Security",
    description: "Passage de l'examen officiel Huawei Certified ICT Associate en sécurité réseau.",
    org: "huawei",
  },
];

/* ------------------------------------------------------------------ */
/* Leadership & student organisations                                  */
/* ------------------------------------------------------------------ */

export const leadership: LeadershipRole[] = [
  {
    id: "origo",
    org: "origo",
    organization: "Club Scientifique Origo",
    context: "ESTIN",
    role: "Secrétaire Général",
    period: "2026 – 2027",
    status: "En cours",
    tags: ["Gouvernance", "Coordination", "Événements Tech", "Vie Scientifique"],
    description:
      "Coordination administrative et organisationnelle du club scientifique de l'ESTIN, suivi des activités, gestion interne et pilotage des initiatives étudiantes.",
    missions: [
      "Coordination administrative et organisationnelle du club scientifique de l'ESTIN",
      "Suivi des activités",
      "Gestion interne",
      "Pilotage des initiatives étudiantes",
    ],
    atmosphere: "british",
  },
  {
    id: "aws-student-builder-group",
    org: "aws-sbg",
    organization: "AWS Student Builder Group",
    context: "Communauté étudiante AWS",
    role: "External Relations & Sponsorships",
    period: "2026 – 2027",
    status: "En cours",
    tags: ["Partenariats", "Sponsoring", "Relations Externes", "Écosystème Cloud"],
    description:
      "Développement des relations externes, recherche de sponsors et mise en place de partenariats stratégiques pour soutenir les ateliers et événements de la communauté AWS étudiante.",
    missions: [
      "Développement des relations externes",
      "Recherche de sponsors",
      "Mise en place de partenariats stratégiques pour soutenir les ateliers et événements de la communauté AWS étudiante",
    ],
    atmosphere: "espresso",
  },
];

/* ------------------------------------------------------------------ */
/* KPIs                                                                */
/* ------------------------------------------------------------------ */

export const totalCredentials = featuredCerts.length + certifications.length + simulations.length;

export const kpis: Kpi[] = [
  {
    value: formatGrade(academicResults.year1.average),
    suffix: "/20",
    label: "Moyenne 1CP · ESTIN",
    detail: academicResults.year1.semesters
      .map((sem, i) => `S${i + 1} ${formatGrade(sem.grade)}`)
      .join(" · "),
  },
  {
    value: `${featuredCerts.length}×`,
    label: "Microsoft Certified Associate",
    detail: featuredCerts.map((cert) => cert.exam).join(" & "),
  },
  {
    value: String(totalCredentials),
    label: "Archives & Simulations",
    detail: "Certificats & simulations complétés",
  },
  {
    value: String(leadership.length).padStart(2, "0"),
    label: "Rôles de Leadership",
    detail: "Origo · AWS Student Builder Group",
  },
];
