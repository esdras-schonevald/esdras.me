export const profile = {
  name: 'Esdras Schönevald',
  fullName: 'Adiel Esdras Schonevald Tolentino',
  role: 'Lead Software Engineer',
  location: 'Osasco, São Paulo — Brazil',
  email: 'esdraschonevald@gmail.com',
  links: {
    github: 'https://github.com/esdras-schonevald',
    linkedin: 'https://linkedin.com/in/esdras-schonevald',
    phprise: 'https://phprise.org',
    phpriseOrg: 'https://github.com/phprise-foundation',
    manifesto: 'https://otakumanifesto.org/manifesto/',
    openWarden: 'https://github.com/esdras-schonevald/open-warden',
  },
  positioning:
    'I design PHP systems that outlive the frameworks they were built in — payment platforms, identity and the architecture underneath.',
  currently: {
    role: 'Tech Lead / Symfony Specialist',
    org: 'Split Pay',
    since: 'Nov 2023',
  },
};

export const focus = [
  {
    tag: '01 — Architecture',
    title: 'Structure before code',
    body:
      'Domain-Driven Design, Clean Architecture and design patterns used as constraints, not decoration. The domain stays ignorant of frameworks, databases and transports.',
  },
  {
    tag: '02 — Payments',
    title: 'Financial systems that reconcile',
    body:
      'Card processing, PIX, TED, DOC and bank slips. Idempotency, settlement and reconciliation treated as first-class requirements — money is a correctness problem before it is a feature.',
  },
  {
    tag: '03 — Platform',
    title: 'Boring infrastructure, advanced outcomes',
    body:
      'Symfony, API Platform, PostgreSQL, Redis, Docker, Kubernetes and AWS. CI/CD that makes the safe path the fast path, and observability that answers questions before they are asked.',
  },
  {
    tag: '04 — Leadership',
    title: 'Technical direction, not only delivery',
    body:
      'Leading teams through architecture decisions, code review, technical debt and mentoring. Writing the decision down so it can be disagreed with — and revisited.',
  },
];

export const principles = [
  {
    title: 'Contracts before implementation',
    body:
      'The interface is the promise. Design-first, then make the smallest thing that keeps it.',
  },
  {
    title: 'Protect the core',
    body:
      'Business rules are the only irreplaceable asset. Everything else — database, broker, framework — is a detail that can be replaced.',
  },
  {
    title: 'Restriction as liberation',
    body:
      'Fewer options, smaller files, one level of indentation. Constraints remove the space where accidental complexity grows.',
  },
  {
    title: 'Delete more than you add',
    body:
      'The best refactor is the one that removes a concept. Every abstraction must pay rent with a second real use case.',
  },
  {
    title: 'Measure before optimizing',
    body:
      'Complexity in a system is just like cyclomatic complexity in a method: it can be counted, and it should be paid for.',
  },
];

export const experience = [
  {
    when: 'Nov 2023 — present',
    role: 'Tech Lead / Symfony Specialist',
    org: 'Split Pay Ltda.',
    bullets: [
      'Lead the team in designing scalable, high-performance solutions for a payment platform.',
      'Promote discussions on innovative and disruptive technologies.',
      'Diagram system flows, review code and identify technical debt.',
    ],
    stack: 'API Platform · Symfony · Doctrine · PostgreSQL · Redis · Keycloak · Mercure',
  },
  {
    when: 'Jun 2022 — Dec 2023',
    role: 'Software Architect / PHP Developer',
    org: 'Pasquali Solution (iClinic / Shosp)',
    bullets: [
      'Identified, documented and resolved technical debt across healthcare products.',
      'Led system architecture discussions and internal TechTalks.',
      'Provided technical guidance to the team and contributed to framework architecture, code review and testing.',
    ],
    stack: 'PHP · Symfony · architecture reviews · testing',
  },
  {
    when: 'Jul 2021 — Jun 2022',
    role: 'PHP Systems Architect',
    org: 'Independent Consultant (SoftExpert, DryCompany and others)',
    bullets: [
      'Delivered product and business understanding documentation.',
      'Identified vulnerabilities and technical debt in software products.',
      'Designed solutions aligned with strategic objectives and supported stakeholders through technical decisions.',
    ],
    stack: 'PHP · architecture assessment · documentation',
  },
  {
    when: 'Oct 2017 — Jul 2021',
    role: 'Senior Systems Analyst',
    org: 'ACG Administradora de Cartões',
    bullets: [
      'Led system optimization and legacy refactoring using clean architecture, design patterns and clean code.',
      'Developed and integrated APIs, dashboards and internal tools with PIX, TED, DOC and bank slips.',
      'Ensured software quality, test automation and infrastructure monitoring; mentored the team on resolving technical debt.',
    ],
    stack: 'Symfony · Doctrine · SQL Server · PostgreSQL · MongoDB · AWS · Redis · RabbitMQ · Grafana · Sentry',
  },
  {
    when: 'Jan 2008 — Oct 2017',
    role: 'Web Developer',
    org: 'Titan Software, E-Catálogos and others',
    bullets: [
      'Built and maintained web systems across a decade, from small business sites to back-office tools.',
    ],
    stack: 'PHP · MySQL · JavaScript · Linux',
  },
];

export const education = [
  {
    when: 'completed Dec 2023',
    title: 'Systems Analysis and Development',
    org: 'Fatec Carapicuíba',
  },
  {
    when: '2013 — 2015 (incomplete)',
    title: 'Digital Games Development',
    org: 'Fatec Carapicuíba',
  },
  {
    when: '2008 (incomplete)',
    title: 'Computer Engineering',
    org: 'Centro Universitário Fieo',
  },
];

export const skills = [
  {
    group: 'Languages',
    items: ['PHP', 'JavaScript', 'TypeScript', 'C#', 'Java', 'Go', 'SQL'],
  },
  {
    group: 'Frameworks & libraries',
    items: ['Symfony', 'API Platform', 'Laravel', 'Doctrine', 'PHPUnit', 'ReactJS'],
  },
  {
    group: 'Data',
    items: ['PostgreSQL', 'MySQL', 'MariaDB', 'SQL Server', 'OracleDB', 'MongoDB', 'Redis'],
  },
  {
    group: 'Platform',
    items: ['Docker', 'Kubernetes', 'AWS', 'Azure', 'Linux', 'Nginx', 'RabbitMQ', 'Mercure', 'Keycloak'],
  },
  {
    group: 'Architecture & practice',
    items: [
      'Clean Architecture',
      'Domain-Driven Design',
      'Design Patterns',
      'Clean Code',
      'Object Calisthenics',
      'REST / OpenAPI',
      'CI/CD',
      'Scrum',
    ],
  },
];

export const inspirations = [
  {
    group: 'Architecture and design',
    names: [
      'Martin Fowler',
      'Robert C. Martin',
      'Eric Evans',
      'Alistair Cockburn',
      'Grady Booch',
      'Rebecca Wirfs-Brock',
      'Barbara Liskov',
    ],
  },
  {
    group: 'Systems, complexity and structure',
    names: [
      'Edsger W. Dijkstra',
      'Fred Brooks',
      'David Parnas',
      'Andrew S. Tanenbaum',
      'Linus Torvalds',
      'Melvin Conway',
      'Thomas J. McCabe',
    ],
  },
  {
    group: 'Language and craft',
    names: ['Alan Kay', 'Kent Beck', 'Ward Cunningham', 'Jeff Bay', 'Erich Gamma'],
  },
  {
    group: 'Web and PHP',
    names: ['Roy Fielding', 'Fabien Potencier'],
  },
  {
    group: 'Brazilian references',
    names: ['Glauber da Rocha Balthazar', 'Dr. Olímpio Murilo Capeli'],
  },
];
