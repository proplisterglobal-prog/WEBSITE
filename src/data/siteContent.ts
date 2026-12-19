export interface PhoneContact {
  label: string;
  display: string;
  raw: string;
  tel: string;
}

export const BRAND_CONFIG = {
  name: 'Proplister Global',
  tagline: 'Your Project. Our Mandate. One Unified Sales Strategy.',
  secondaryTagline: 'Unlock Your Dreams with Us',
  industry: 'Real Estate Mandate & Sales Management',
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'proplisterglobal@gmail.com',
  phones: [
    {
      label: 'Primary Desk',
      display: '+91 79890 71337',
      raw: '917989071337',
      tel: '+917989071337',
    },
    {
      label: 'Advisory Line',
      display: '+91 98480 56788',
      raw: '919848056788',
      tel: '+919848056788',
    },
  ] as PhoneContact[],
  whatsappNumber:
    import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') || '917989071337',
  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim() || '',
} as const;

export function buildWhatsAppUrl(message: string, number?: string): string {
  const target = (number || BRAND_CONFIG.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${BRAND_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Mandate Model', href: '#mandate-model' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#enquiry' },
];

export type MandateSelection =
  | 'Sole Mandate Partnership'
  | 'General Mandate Partnership'
  | 'Exploratory Discussion';

export interface MandateModel {
  id: 'sole' | 'general';
  title: MandateSelection;
  subtitle: string;
  exclusivityLabel: string;
  summary: string;
  responsibilities: string[];
  developerFit: string;
}

export const MANDATE_MODELS: MandateModel[] = [
  {
    id: 'sole',
    title: 'Sole Mandate Partnership',
    subtitle: 'Dedicated, exclusive sales ownership from strategy through closure',
    exclusivityLabel: 'Exclusive Representation',
    summary:
      'Under a sole mandate, Proplister Global acts as the developer’s single authorized sales partner for the project. Every marketing touchpoint, buyer conversation, site visit, pricing discussion, and booking record runs through one unified team.',
    responsibilities: [
      'Complete ownership of project positioning, messaging, and go-to-market planning',
      'Dedicated on-site sales desk and controlled brand representation',
      'Unified buyer acquisition, lead qualification, and follow-up discipline',
      'Price-sheet governance and negotiation alignment with developer policy',
      'End-to-end booking coordination, documentation handoff, and MIS reporting',
      'Coordinated channel oversight under developer-approved terms',
    ],
    developerFit:
      'Suited for developers launching flagship or mid-to-large residential developments who want zero price dilution, consistent brand storytelling, and one accountable sales partner.',
  },
  {
    id: 'general',
    title: 'General Mandate Partnership',
    subtitle: 'Structured non-exclusive mandate aligned with your sales ecosystem',
    exclusivityLabel: 'Non-Exclusive Representation',
    summary:
      'Under a general mandate, Proplister Global works alongside the developer’s internal sales team or other authorized representatives under a defined commercial agreement, contributing structured buyer acquisition and disciplined execution.',
    responsibilities: [
      'Targeted buyer outreach aligned with approved project communication',
      'Qualification and profiling of genuine residential buyers prior to site visits',
      'Coordinated site visit scheduling and on-site presentation support',
      'Negotiation facilitation within developer-sanctioned price bands',
      'Transparent pipeline tracking and booking coordination',
      'Strict adherence to project confidentiality and pricing guidelines',
    ],
    developerFit:
      'Suited for developers with an existing internal sales desk or ongoing inventory who seek an accountable, mandate-governed partner to expand qualified buyer reach.',
  },
];

export interface MandateScenario {
  id: string;
  label: string;
  question: string;
  recommended: 'sole' | 'general';
  rationale: string;
}

export const MANDATE_SCENARIOS: MandateScenario[] = [
  {
    id: 'new-launch',
    label: 'New Launch / Pre-Launch',
    question: 'Launching a new residential development',
    recommended: 'sole',
    rationale:
      'A Sole Mandate Partnership gives your launch a single narrative, controlled phasing, a dedicated sales desk, and unified buyer follow-up from day one.',
  },
  {
    id: 'ongoing-velocity',
    label: 'Ongoing Project Needing Velocity',
    question: 'Already running an internal sales team on live inventory',
    recommended: 'general',
    rationale:
      'A General Mandate Partnership integrates smoothly alongside your existing sales desk to add qualified buyer outreach and structured pipeline reporting without disrupting operations.',
  },
  {
    id: 'price-control',
    label: 'Single-Point Price Control',
    question: 'Preventing fragmented quotes and broker dilution',
    recommended: 'sole',
    rationale:
      'A Sole Mandate Partnership centralizes every quote, negotiation, and booking record under developer-approved pricing governance—eliminating inconsistent market messaging.',
  },
];

export interface ComparisonRow {
  dimension: string;
  sole: string;
  general: string;
}

export const MANDATE_COMPARISON: ComparisonRow[] = [
  {
    dimension: 'Exclusivity',
    sole: 'Exclusive project sales rights governed by a formally executed sole mandate agreement.',
    general: 'Non-exclusive mandate operating alongside internal teams or authorized partners.',
  },
  {
    dimension: 'Brand & Marketing Control',
    sole: 'Centralized oversight of positioning, collateral direction, and market messaging.',
    general: 'Campaigns and outreach strictly follow developer-approved brand guidelines.',
  },
  {
    dimension: 'On-Site Sales Governance',
    sole: 'Dedicated on-site sales desk managing walk-ins, follow-ups, and closing cadence.',
    general: 'Coordinated representation for Proplister Global-sourced buyer interactions.',
  },
  {
    dimension: 'Pricing Discipline',
    sole: 'Single-channel quote governance that protects price integrity across the project.',
    general: 'Full compliance with official developer price sheets and approval workflows.',
  },
  {
    dimension: 'Reporting & Accountability',
    sole: 'Comprehensive project-wide MIS, inventory velocity, and buyer-funnel reviews.',
    general: 'Structured reporting on sourced enquiries, site visits, and active negotiations.',
  },
  {
    dimension: 'Ideal Developer Stage',
    sole: 'Pre-launch, new launch, or turnaround inventory needing unified ownership.',
    general: 'Ongoing projects seeking structured supplemental sales velocity.',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  expandedDetail: string;
  iconName:
    | 'compass'
    | 'layers'
    | 'megaphone'
    | 'users'
    | 'building'
    | 'file-signature'
    | 'line-chart';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'assessment',
    title: 'Project Assessment & Market Research',
    description:
      'Objective evaluation of location fundamentals, surrounding residential supply, buyer demographics, and product competitiveness before sales execution begins.',
    deliverables: [
      'Micro-market & competing inventory study',
      'Target buyer profile definition',
      'Pricing band & phasing inputs',
    ],
    expandedDetail:
      'Before launch capital is committed, we benchmark nearby absorption patterns, unit sizes, amenities, and payment structures so developer leadership can calibrate inventory release with clarity.',
    iconName: 'compass',
  },
  {
    id: 'positioning',
    title: 'Strategic Project Positioning',
    description:
      'Shaping how the development is presented in the market so its architecture, specifications, and value proposition resonate with the right residential buyer.',
    deliverables: [
      'Core narrative & value proposition',
      'Communication guidelines & tone',
      'Sales collateral direction',
    ],
    expandedDetail:
      'We translate architectural intent into clear, credible buyer messaging—aligning brochures, pitch decks, and on-site scripts into one consistent story across every channel.',
    iconName: 'layers',
  },
  {
    id: 'marketing',
    title: 'Project Marketing & Lead Generation',
    description:
      'Disciplined, project-specific acquisition programmes designed to attract qualified residential enquiries rather than high-volume, low-intent traffic.',
    deliverables: [
      'Structured launch & sustained campaigns',
      'Digital & direct buyer outreach coordination',
      'Enquiry quality tracking',
    ],
    expandedDetail:
      'Every campaign operates under developer-approved brand guidelines with transparent enquiry tagging, ensuring marketing spend prioritizes serious homebuyers matched to the project.',
    iconName: 'megaphone',
  },
  {
    id: 'buyer-management',
    title: 'Buyer Management',
    description:
      'Consistent, transparent buyer communication from initial enquiry through decision-making, protecting the developer’s brand reputation at every touchpoint.',
    deliverables: [
      'Requirement & budget qualification',
      'Systematic follow-up cadence',
      'CRM-led enquiry lifecycle records',
    ],
    expandedDetail:
      'Each enquiry is logged, profiled for purchase readiness, and guided through a structured follow-up schedule so high-intent buyers never fall through the cracks.',
    iconName: 'users',
  },
  {
    id: 'site-visits',
    title: 'Site Visits & Sales Coordination',
    description:
      'Organized on-site experiences led by trained project specialists who understand architectural plans, unit configurations, and commercial terms.',
    deliverables: [
      'Scheduled, pre-briefed site walkthroughs',
      'Inventory & configuration guidance',
      'Post-visit objection resolution',
    ],
    expandedDetail:
      'Buyers receive informed walkthroughs covering floor plans, orientation, specifications, and delivery timelines, followed by disciplined post-visit follow-ups.',
    iconName: 'building',
  },
  {
    id: 'negotiations',
    title: 'Negotiations & Booking Coordination',
    description:
      'Structured commercial discussions conducted within developer-approved frameworks, ensuring clean terms, accurate documentation, and timely closures.',
    deliverables: [
      'Approval-led commercial negotiations',
      'Cost-sheet & unit blocking coordination',
      'Booking dossier handover',
    ],
    expandedDetail:
      'No unauthorized commitments or ad-hoc discounts. Every cost sheet, unit block, and booking confirmation follows written developer approval workflows for smooth legal handover.',
    iconName: 'file-signature',
  },
  {
    id: 'reporting',
    title: 'Sales Monitoring & Reporting',
    description:
      'Clear executive visibility into enquiry inflows, site visit conversions, inventory movement, and market feedback for informed developer decisions.',
    deliverables: [
      'Periodic pipeline & velocity MIS',
      'Buyer feedback & pricing insights',
      'Milestone review meetings',
    ],
    expandedDetail:
      'Leadership receives concise, factual MIS snapshots tracking enquiry quality, visit-to-booking progression, and recurring buyer feedback to fine-tune execution.',
    iconName: 'line-chart',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  shortTitle: string;
  objective: string;
  activities: string[];
  outcome: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Project Evaluation',
    shortTitle: 'Project Evaluation',
    objective:
      'Assess the project’s readiness, micro-market positioning, inventory mix, and commercial objectives alongside the developer.',
    activities: [
      'Review project specifications, approvals, and inventory breakdown',
      'Evaluate comparable residential supply and buyer expectations',
      'Identify optimal mandate structure and execution requirements',
    ],
    outcome: 'Shared commercial clarity on project strengths, positioning, and mandate scope.',
  },
  {
    number: '02',
    title: 'Mandate Agreement',
    shortTitle: 'Mandate Agreement',
    objective:
      'Formalize responsibilities, exclusivity terms, pricing governance, reporting cadence, and commercial protocols in writing.',
    activities: [
      'Define sole or general mandate scope and territory',
      'Establish price-sheet authority and approval workflows',
      'Align reporting schedule and confidentiality standards',
    ],
    outcome: 'Executed mandate agreement with clear governance and mutual accountability.',
  },
  {
    number: '03',
    title: 'Sales Strategy',
    shortTitle: 'Sales Strategy',
    objective:
      'Build an actionable go-to-market plan covering target buyer segments, messaging, launch sequencing, and sales desk readiness.',
    activities: [
      'Finalize project positioning narrative and talking points',
      'Structure phase-wise inventory release priorities',
      'Prepare sales desk SOPs, FAQs, and CRM pipelines',
    ],
    outcome: 'Documented sales playbook ready for disciplined market deployment.',
  },
  {
    number: '04',
    title: 'Marketing & Buyer Acquisition',
    shortTitle: 'Marketing & Acquisition',
    objective:
      'Activate controlled marketing and direct outreach initiatives that consistently generate relevant residential buyer enquiries.',
    activities: [
      'Deploy developer-approved project communication',
      'Run targeted acquisition channels for qualified buyer pools',
      'Monitor enquiry relevance and refine outreach messaging',
    ],
    outcome: 'Steady inflow of aligned prospective buyers without brand dilution.',
  },
  {
    number: '05',
    title: 'Lead Qualification & Site Visits',
    shortTitle: 'Qualification & Visits',
    objective:
      'Screen every enquiry for intent, timeline, and budget fit before coordinating thorough, well-briefed on-site walkthroughs.',
    activities: [
      'Verify buyer preferences, financing readiness, and purchase timeline',
      'Schedule and host structured project site visits',
      'Capture post-visit feedback and next-step commitments',
    ],
    outcome: 'Higher-quality site visits and structured progression toward unit selection.',
  },
  {
    number: '06',
    title: 'Negotiation & Booking',
    shortTitle: 'Negotiation & Booking',
    objective:
      'Guide shortlisted buyers through transparent commercial discussions, unit selection, and formal booking procedures.',
    activities: [
      'Present approved cost sheets and payment schedules',
      'Facilitate negotiations strictly within developer guidelines',
      'Coordinate booking forms, token confirmations, and unit locking',
    ],
    outcome: 'Clean, compliant bookings with complete buyer clarity and documentation.',
  },
  {
    number: '07',
    title: 'Transaction & Post-Sales Coordination',
    shortTitle: 'Transaction & Handover',
    objective:
      'Ensure a seamless transition from confirmed booking to the developer’s legal, accounts, and customer relations teams.',
    activities: [
      'Hand over verified buyer dossiers and booking documentation',
      'Support milestone follow-ups through agreement execution',
      'Conduct post-booking review and feed learnings into MIS',
    ],
    outcome: 'Reliable transaction closure and an organized buyer handover experience.',
  },
];

export interface BenefitItem {
  title: string;
  description: string;
  iconName: 'target' | 'shield' | 'layers' | 'eye' | 'compass' | 'check-circle';
}

export const BENEFITS: BenefitItem[] = [
  {
    title: 'Single-Point Coordination',
    description:
      'Replace fragmented broker follow-ups with one accountable partner coordinating strategy, enquiries, site visits, and booking communication.',
    iconName: 'target',
  },
  {
    title: 'Controlled Project Representation',
    description:
      'Every presentation, quotation, and buyer interaction reflects your project’s official positioning—preventing conflicting information in the market.',
    iconName: 'shield',
  },
  {
    title: 'Structured Buyer Management',
    description:
      'Enquiries are logged, qualified, and nurtured through a repeatable process so serious buyers receive timely and professional attention.',
    iconName: 'layers',
  },
  {
    title: 'Transparent Sales Operations',
    description:
      'Clear MIS updates, documented buyer feedback, and approval-led pricing give developer leadership full visibility into active sales progress.',
    iconName: 'eye',
  },
  {
    title: 'Market-Oriented Strategy',
    description:
      'Positioning, outreach, and sales conversations remain anchored in real micro-market demand and buyer expectations.',
    iconName: 'compass',
  },
  {
    title: 'Accountability and Execution',
    description:
      'We operate strictly on mandate terms designed around measurable sales discipline—owning day-to-day execution from enquiry to booking handover.',
    iconName: 'check-circle',
  },
];

export const PROJECT_TYPES = [
  'Residential Apartments',
  'Luxury High-Rise Residences',
  'Gated Community Villas',
  'Residential Plotted Development',
  'Mixed-Use Residential Project',
] as const;

export const INVENTORY_RANGES = [
  'Under 25 Units',
  '25 – 75 Units',
  '76 – 150 Units',
  '151 – 300 Units',
  '300+ Units',
] as const;

export const MANDATE_OPTIONS: MandateSelection[] = [
  'Sole Mandate Partnership',
  'General Mandate Partnership',
  'Exploratory Discussion',
];
