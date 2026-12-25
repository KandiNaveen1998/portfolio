export const PROFILE = {
  name: "Naveen Kandi",
  initials: "NK",
  role: "Frontend Developer",
  headline: "React.js • React Native • TypeScript",
  location: "Vizianagaram, India",
  phone: "+91 9182104356",
  email: "kandinaveen1998off@gmail.com",
  linkedin: "https://www.linkedin.com/in/naveen-kandi-45b257365",
  github: "https://github.com/KandiNaveen1998",
  resumeUrl: `${import.meta.env.BASE_URL}Naveen_Kandi_Resume.pdf`,
  company: "Pacteazy Software Services",
  experienceYears: "3+",
  summary: [
    "I'm a Frontend Developer with 3+ years of experience building responsive web applications and cross-platform mobile applications using React.js and React Native. My work centers on practical, business-oriented products across fintech, showroom management, rental ERP, retail operations, and quotation management.",
    "I focus on translating business requirements and Figma designs into clean, reusable UI components, integrating REST APIs, managing application-level state, implementing dynamic validated forms, and generating business documents like PDFs and reports. I'm continuously expanding my technical expertise across both frontend and backend development.",
  ],
};

export const STATS = [
  { value: "3+", label: "Years Exp." },
  { value: "6", label: "Key Products" },
  { value: "Web & Mobile", label: "Cross-Platform" },
  { value: "Live", label: "Independent App" },
];

export const DOMAINS = [
  {
    icon: "₹",
    title: "Fintech & Loan Ops",
    description:
      "NBFC two-wheeler loan processing, EMI tracking, receipts, RBAC, and seizing/release workflows.",
  },
  {
    icon: "▤",
    title: "ERP & Financial Forms",
    description:
      "Dynamic validated forms for quotations, invoices, credit notes, GST/tax logic, and PDF records.",
  },
  {
    icon: "⇄",
    title: "Retail Operations",
    description:
      "End-to-end customer journey tracking across multi-department entry, engagement, billing, and dispatch.",
  },
  {
    icon: "📐",
    title: "Quotation Automation",
    description:
      "Custom dimension-based pricing engines and live browser-based quotation makers with PDF export.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    accent: true,
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks",
    accent: true,
    items: ["React.js", "React Native", "Next.js"],
  },
  {
    title: "Styling",
    accent: false,
    items: ["Tailwind CSS", "SCSS", "CSS"],
  },
  {
    title: "State Management",
    accent: false,
    items: ["Zustand", "Redux"],
  },
  {
    title: "Forms & Validation",
    accent: false,
    items: ["React Hook Form", "Yup"],
  },
  {
    title: "API Integration",
    accent: false,
    items: ["REST APIs", "Axios"],
  },
  {
    title: "Tools & Build",
    accent: false,
    items: ["Git", "GitHub", "VS Code", "Figma", "Vite"],
  },
  {
    title: "Additional Experience",
    accent: false,
    items: ["React Navigation", "PDF Generation", "Excel Integration"],
  },
];

export const EXPERIENCE = [
  {
    role: "Frontend Developer",
    company: "Pacteazy Software Services",
    period: "Sep 2023 – Present",
    highlights: [
      "Developed responsive web applications using React.js and TypeScript.",
      "Built cross-platform mobile applications using React Native.",
      "Converted business requirements and Figma designs into reusable UI components.",
      "Integrated REST APIs and implemented application-level state management.",
      "Developed dynamic forms, validation, reporting interfaces, and PDF-related features.",
      "Collaborated with backend developers to integrate APIs and deliver business functionality.",
      "Worked across multiple business applications and handled feature development, debugging, and maintenance.",
    ],
  },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All Projects (6)" },
  { id: "web-mobile", label: "Web & Mobile" },
  { id: "fintech-erp", label: "Fintech & ERP" },
  { id: "retail-automation", label: "Retail & Automation" },
  { id: "independent", label: "Independent" },
];

export const PROJECTS = [
  {
    id: "nbfc-loan",
    title: "NBFC – Two-Wheeler Loan Management System",
    domain: "Fintech / Financial Management",
    org: "Pacteazy Software Services",
    roleScope: "Web & Mobile Frontend",
    categories: ["web-mobile", "fintech-erp"],
    tech: ["React.js", "React Native", "TypeScript", "REST APIs"],
    summary:
      "Dual-platform (web + mobile) loan management system built to digitize end-to-end two-wheeler financing — from onboarding and EMI schedules to payment receipts, clearance letters, and vehicle seizing/release operations.",
    challenge:
      "Two-wheeler loan operations involve multiple user roles, strict repayment schedules, legal clearance documents, and field-level recovery workflows that must stay consistent across office web dashboards and mobile devices.",
    keyContributionsPreview: [
      "Built web & mobile UIs for loan processing, EMI tracking, and payment history",
      "Implemented payment receipts, clearance docs, and seizing/release workflows",
      "Delivered role-based access control (RBAC), dashboards, and reporting screens",
    ],
    highlights: [
      "Engineered responsive React.js web screens and cross-platform React Native mobile views for loan processing, customer management, EMI schedules, and full payment histories.",
      "Implemented business-critical operational workflows including payment receipt generation, loan clearance documentation, and vehicle seizing and release tracking.",
      "Supported role-based access control (RBAC) so different staff roles see only their permitted dashboards, actions, and financial reports across web and mobile.",
      "Integrated backend REST APIs with TypeScript models to maintain reliable, consistent loan status and payment data across both platforms.",
    ],
    impact:
      "Unified office and field loan operations into one web-and-mobile workflow with structured EMI tracking, documentation, and role-based reporting.",
  },
  {
    id: "showroom-management",
    title: "Showroom Management System",
    domain: "Business Management / Automotive",
    org: "Pacteazy Software Services",
    roleScope: "Web & Mobile Frontend",
    categories: ["web-mobile", "fintech-erp"],
    tech: ["React.js", "React Native", "TypeScript", "REST APIs"],
    summary:
      "End-to-end automotive showroom platform covering vehicle inventory, customer enquiries and leads, payment tracking, expense management, and executive reporting across web and mobile.",
    challenge:
      "Showroom teams needed a single place to track stock availability, follow up on customer leads, and monitor incoming payments alongside daily operating expenses without juggling spreadsheets.",
    keyContributionsPreview: [
      "Developed vehicle inventory & customer lead management modules",
      "Built payment tracking, expense logs, dashboards, and business reports",
      "Delivered consistent TypeScript UI across both web and mobile apps",
    ],
    highlights: [
      "Built structured modules for vehicle inventory tracking and customer enquiry/lead management tailored to day-to-day showroom sales teams.",
      "Implemented payment tracking and expense management workflows giving management clear visibility into showroom cash flow.",
      "Designed dashboards and business reporting screens connected to REST APIs across both React.js web and React Native mobile applications.",
    ],
    impact:
      "Replaced fragmented manual tracking with centralized inventory, lead pipeline, and financial reporting accessible on both desktop and mobile.",
  },
  {
    id: "rental-erp",
    title: "Rental Management ERP",
    domain: "ERP / Business Management",
    org: "Pacteazy Software Services",
    roleScope: "Complex Forms & PDF Workflows",
    categories: ["fintech-erp"],
    tech: ["React.js", "JavaScript", "React Hook Form", "Yup", "REST APIs"],
    summary:
      "Comprehensive rental ERP web application handling quotations, invoices, credit notes, tax/discount calculations, file attachments, consolidated financial reports, and PDF generation.",
    challenge:
      "Rental billing involves multi-row financial documents where small calculation or validation mistakes cascade into invoicing disputes, tax mismatches, and broken audit trails.",
    keyContributionsPreview: [
      "Built dynamic schema-validated forms using React Hook Form & Yup",
      "Engineered tax, discount, attachments, and consolidated report workflows",
      "Developed PDF document generation for invoices & financial records",
    ],
    highlights: [
      "Architected complex dynamic forms with React Hook Form and Yup schema validation for quotations, invoices, and credit notes.",
      "Implemented accurate tax calculation, discount handling, document attachment management, and consolidated financial reporting workflows.",
      "Built PDF generation features so staff can produce clean, transaction-ready financial documents directly from ERP records.",
      "Connected multi-step ERP screens to REST APIs for reliable record persistence and reporting.",
    ],
    impact:
      "Reduced manual billing errors by enforcing strict form validation, automated tax/discount math, and standardized PDF document output.",
  },
  {
    id: "outward-retail",
    title: "Outward – Multi-Department Retail Management System",
    domain: "Retail Technology / Customer Experience",
    org: "Pacteazy Software Services",
    roleScope: "7-Stage Workflow Architecture",
    categories: ["retail-automation"],
    tech: ["React.js", "TypeScript", "REST APIs"],
    summary:
      "Multi-department retail coordination platform orchestrating the complete customer journey inside large stores — from entry registration and department alerts to packing, billing handoff, and dispatch.",
    challenge:
      "Large multi-department stores lose visibility once a customer enters the floor, causing delays between sales engagement, packing teams, billing counters, and final dispatch.",
    workflow: [
      "Customer Entry",
      "Department Notification",
      "Customer Engagement",
      "Purchase Tracking",
      "Packing",
      "Billing",
      "Dispatch",
    ],
    keyContributionsPreview: [
      "Built 7-stage customer journey from entry through final dispatch",
      "Added preferred department assignment & salesperson notification flows",
      "Created purchase vs. non-purchase & department-wise analytics reports",
    ],
    highlights: [
      "Developed customer registration, visit management, preferred department assignment, and salesperson notification workflows to keep floor teams aligned in real time.",
      "Implemented purchase and non-purchase outcome tracking alongside seamless handoffs for packing coordination, billing, and final dispatch.",
      "Built customer visit reports and department-wise reporting interfaces so store managers can evaluate footfall, engagement, and conversion performance.",
    ],
    impact:
      "Gave large retail teams structured end-to-end visibility across every department, minimizing handoff friction from entry to dispatch.",
  },
  {
    id: "glass-upvc",
    title: "Glass & uPVC – Dimension-Based Quotation Application",
    domain: "Business Automation / Quotation Management",
    org: "Pacteazy Software Services",
    roleScope: "Custom Calculation Engine",
    categories: ["retail-automation"],
    tech: ["React.js", "JavaScript", "REST APIs"],
    summary:
      "Specialized quotation platform that replaces manual glass and uPVC pricing sheets with an automated dimension-based calculation engine, rounding measurements up to 6-inch increments and converting to feet.",
    challenge:
      "Manual glass and uPVC quotations require repetitive rounding rules and dimension-to-feet conversions before applying discounts and taxes — slow to prepare and prone to costly misquotes.",
    hasCalcDemo: true,
    keyContributionsPreview: [
      "Built automated 6-inch ceiling rounding & inch-to-feet pricing logic",
      "Developed dynamic product & quotation screens with tax/discount math",
      "Connected quotation generation workflows to backend REST APIs",
    ],
    highlights: [
      "Implemented domain-specific calculation logic that automatically rounds entered measurements UP to the next 6-inch increment and converts them into feet (e.g., 15 in → 18 in → 1.5 ft).",
      "Built dynamic product selection and quotation builder screens supporting quantity, pricing, discount, and tax calculations without manual spreadsheets.",
      "Developed REST API-connected quotation generation interfaces to streamline end-to-end digital quote preparation.",
    ],
    impact:
      "Eliminated error-prone manual dimension math and converted quotation preparation into a fast, repeatable digital workflow.",
  },
  {
    id: "free-quotation-maker",
    title: "Free Quotation Maker",
    domain: "Live Web Application",
    org: "Independent Project",
    roleScope: "Solo Build · Live in Production",
    categories: ["independent"],
    tech: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://free2quote.kandinaveen1998off.workers.dev/",
    summary:
      "Solo-built and publicly deployed web app that enables small businesses and freelancers to create, preview, and export GST-ready professional quotations as PDFs directly in the browser.",
    challenge:
      "Many small businesses still rely on Word or Excel templates to draft quotations manually, leading to inconsistent formatting and calculation mistakes.",
    keyContributionsPreview: [
      "Independently designed, built, and deployed on Cloudflare Workers",
      "Dynamic line items with real-time quantity, discount, GST & charges math",
      "Side-by-side live quotation preview and PDF generation workflow",
    ],
    highlights: [
      "Took the product from concept to live deployment independently using Next.js and Tailwind CSS, hosted on Cloudflare Workers.",
      "Implemented business and customer profile management with dynamic product and service line-item rows.",
      "Engineered real-time calculations for quantities, unit pricing, discounts, GST, and additional charges.",
      "Built an instant live quotation preview paired with a clean PDF generation workflow for immediate client sharing.",
    ],
    impact:
      "Demonstrates full end-to-end independent ownership — from UI/UX design and calculation logic to live production deployment.",
  },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Andhra University",
    period: "2025 – Pursuing",
  },
  {
    degree: "Bachelor of Science (B.Sc.)",
    institution: "Andhra University",
    period: "2019",
  },
];

export const NAV_LINKS = [
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#education", label: "Education", id: "education" },
  { href: "#contact", label: "Contact", id: "contact" },
];
