import { WorkforceService, ProjectStage, FAQItem, TeamMember } from '../types';

export const CORPORATE_INFO = {
  companyName: 'Averon Workforce Inc.',
  tagline: 'Connecting Talent. Coordinating Opportunities. Building a Global Workforce.',
  subTagline:
    'Averon Workforce Inc. is committed to connecting independent professionals with structured project opportunities through organized recruitment, workforce coordination, and professional project management.',
  businessCategory:
    'Workforce Services, Online Freelance Recruitment, Project Coordination and Workforce Management',
  officialGeneralEmail: 'info.averonworkforce.inc@gmail.com',
  officialRecruitmentEmail: 'recruitment.averonworkforce@mail.com',
  mission:
    'To connect independent professionals with meaningful project opportunities through structured recruitment, effective coordination, and responsible workforce management.',
  vision:
    'To develop an internationally connected workforce environment recognized for professionalism, operational efficiency, and sustainable opportunities.',
  disclaimerNote:
    'Averon Workforce Inc. operates as a workforce services and freelance project coordination company. The company does not guarantee employment, fixed project volumes, or predetermined earnings. Project assignments depend on active client requirements, candidate qualifications, and operational suitability.',
  images: {
    logoRound: '/logo_round.png',
    logo: '/logo_round.png',
    logoInsignia: '/logo_round.png',
    averpayLogo: '/averpay_logo.png',
    hero: '/src/assets/images/hero_workforce_talent_1794113234088.jpg',
    collaboration: '/src/assets/images/freelance_collaborator_portrait_1794113236095.jpg',
    boardroom: '/src/assets/images/remote_collaboration_candid_1794113235411.jpg',
    averpayDesk: '/src/assets/images/averpay_transparent_desk_1794113235822.jpg',
    servicesCoordination: '/src/assets/images/services_workforce_coordination_1794779791886.jpg',
    projectsReview: '/src/assets/images/projects_brief_review_1794779792365.jpg',
    joinOnboarding: '/src/assets/images/join_workforce_onboarding_1794779793825.jpg',
    contactLounge: '/src/assets/images/contact_workspace_interior_1794779860960.jpg',
  },
};

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Henry Bridge',
    role: 'Chief Executive Officer (CEO)',
    bio: 'Leads executive corporate strategy, operational governance, client enterprise relationships, and the overall international workforce direction for Averon Workforce Inc.',
    image: '/team/henry_bridge_ceo.jpg',
    badge: 'Executive Leadership',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Director of Talent & Freelance Recruitment',
    bio: 'Oversees global candidate sourcing, credentials verification frameworks, and onboarding experiences for independent freelance specialists.',
    image: '/team/operations_director.png',
    badge: 'Talent & Recruitment',
  },
  {
    name: 'David Vance',
    role: 'Head of Project Coordination & Operations',
    bio: 'Supervises distributed team workflows, milestone delivery benchmarks, client brief alignment, and operational project supervision.',
    image: '/team/workforce_coordinator.jpg',
    badge: 'Workforce Operations',
  },
  {
    name: 'Marcus Reid',
    role: 'Head of Platform Systems & AverPay Integration',
    bio: 'Coordinates secure disbursement architecture, milestone settlement pipelines, and platform governance between Averon and AverPay.',
    image: '/team/technical_director.jpg',
    badge: 'Platform & Infrastructure',
  },
];

export const CORE_SERVICES: WorkforceService[] = [
  {
    id: 'freelance-recruitment',
    number: '01',
    title: 'Online Freelance Recruitment',
    shortSummary:
      'Structured identification, screening, and qualification of independent talent across multiple professional disciplines.',
    description:
      'We conduct systematic online recruitment campaigns to attract qualified freelance specialists. Every applicant undergoes rigorous profile review, identity verification, and background assessment to ensure readiness for complex, distributed project environments.',
    deliverables: [
      'Multi-channel candidate identification and screening',
      'Professional credential and experience validation',
      'Standardized skill matrix mapping',
      'Compliance and operational readiness assessment',
    ],
  },
  {
    id: 'workforce-sourcing',
    number: '02',
    title: 'Workforce Sourcing & Coordination',
    shortSummary:
      'Strategic sourcing and agile allocation of specialized freelance personnel tailored to enterprise project specifications.',
    description:
      'Averon coordinates distributed freelance teams, ensuring rapid deployment and seamless integration into operational workflows. We maintain organized talent pools ready to mobilize when project scopes are defined.',
    deliverables: [
      'Demand forecasting and talent pool alignment',
      'Cross-border team coordination and scheduling',
      'Availability tracking and assignment balancing',
      'Communication channel provisioning',
    ],
  },
  {
    id: 'opportunity-management',
    number: '03',
    title: 'Project Opportunity Management',
    shortSummary:
      'Systematic intake, breakdown, and scoping of incoming client project opportunities for member execution.',
    description:
      'We review client deliverables, milestones, and technical parameters to format opportunities into well-defined, actionable project briefs with clear deliverables, timelines, and acceptance criteria.',
    deliverables: [
      'Project scope intake and technical review',
      'Milestone breakdown and deliverable specification',
      'Complexity assessment and resource matching',
      'Operational guidelines and compliance directives',
    ],
  },
  {
    id: 'member-onboarding',
    number: '04',
    title: 'Freelance Member Onboarding',
    shortSummary:
      'Comprehensive administrative onboarding, communication protocols, and procedural preparation for approved members.',
    description:
      'Once approved through administrative vetting, new members are introduced to Averon operational standards, quality benchmarks, reporting workflows, and given credential setup for the official AverPay platform.',
    deliverables: [
      'Administrative registration and documentation',
      'Workforce guidelines and quality standard alignment',
      'Account initialization and platform orientation',
      'AverPay payment profile setup guidance',
    ],
  },
  {
    id: 'supervision-coordination',
    number: '05',
    title: 'Project Supervision & Performance Coordination',
    shortSummary:
      'Active operational monitoring, milestone coordination, and quality oversight throughout project lifecycles.',
    description:
      'Designated project coordinators supervise task execution, providing guidance, addressing blockers, monitoring deadlines, and facilitating constructive collaboration between independent members and project leads.',
    deliverables: [
      'Dedicated project coordination and check-ins',
      'Mid-cycle milestone status verifications',
      'Quality assurance checks and defect remediation',
      'Structured dispute and obstacle resolution',
    ],
  },
  {
    id: 'workforce-administration',
    number: '06',
    title: 'Workforce Administration',
    shortSummary:
      'Centralized administrative record-keeping, agreement management, and operational compliance support.',
    description:
      'Our administrative division manages contract documentation, adherence to freelance service agreements, member record maintenance, and ensures clear organizational governance across all active engagements.',
    deliverables: [
      'Standardized freelance service agreements',
      'Confidentiality and IP protection management',
      'Member status and credential record-keeping',
      'Administrative communication and support ticketing',
    ],
  },
  {
    id: 'payment-coordination',
    number: '07',
    title: 'Payment Coordination via AverPay',
    shortSummary:
      'Organized settlement verification and payment scheduling through the official AverPay member platform.',
    description:
      'Averon certifies milestone completion and dispatches verified disbursement authorizations to AverPay, our designated payment platform, ensuring transparent, reliable, and auditable financial coordination for completed work.',
    deliverables: [
      'Milestone sign-off and approval auditing',
      'Disbursement notification to AverPay platform',
      'Payment schedule reconciliation',
      'Billing record synchronization and member support',
    ],
  },
];

export const OPERATIONAL_STAGES: ProjectStage[] = [
  {
    number: 1,
    name: 'Stage 1',
    title: 'Opportunity Sourcing',
    description:
      'Averon identifies, evaluates, and negotiates potential project opportunities and enterprise workforce requirements across global commercial sectors.',
    operationalDetails: [
      'Engagement with corporate clients and commercial partners',
      'Comprehensive feasibility and resource-requirement analysis',
      'Preliminary scope verification and risk assessment',
    ],
  },
  {
    number: 2,
    name: 'Stage 2',
    title: 'Project Assessment',
    description:
      'Available opportunities are rigorously assessed according to their technical requirements, timeline constraints, operational complexity, and suitability for our freelance talent base.',
    operationalDetails: [
      'Definition of exact milestones and deliverable specifications',
      'Quality assurance metric formulation',
      'Establishment of operational budget and compensation schedules',
    ],
  },
  {
    number: 3,
    name: 'Stage 3',
    title: 'Recruitment & Member Selection',
    description:
      'Freelance members are evaluated against specific project requirements. Candidate profiles, verified skills, and past performance are matched to project parameters.',
    operationalDetails: [
      'Targeted matching based on verified qualification criteria',
      'Availability confirmation and scheduling alignment',
      'Direct coordination with qualified candidates',
    ],
  },
  {
    number: 4,
    name: 'Stage 4',
    title: 'Project Assignment',
    description:
      'Eligible members receive formal project assignment documentation outlining work specifications, milestone deadlines, standards, and administrative guidelines.',
    operationalDetails: [
      'Formal assignment briefing documentation',
      'Assignment of dedicated workforce supervisor',
      'Access provisioning to necessary project resources',
    ],
  },
  {
    number: 5,
    name: 'Stage 5',
    title: 'Supervision & Coordination',
    description:
      'Assigned projects are coordinated through Averon workforce management structure, including designated supervisors to ensure smooth execution.',
    operationalDetails: [
      'Regular milestone reviews and progress reporting',
      'Proactive roadblock identification and technical support',
      'Cross-functional alignment and adherence to schedules',
    ],
  },
  {
    number: 6,
    name: 'Stage 6',
    title: 'Project Review',
    description:
      'Project submissions and final deliverables undergo structured quality verification against the project requirements and client specifications.',
    operationalDetails: [
      'Comprehensive review by quality assurance coordinators',
      'Clarification or revision cycles if required',
      'Formal certification of successful project completion',
    ],
  },
  {
    number: 7,
    name: 'Stage 7',
    title: 'Payment Processing via AverPay',
    description:
      'Upon formal certification, member payments are authorized and coordinated through AverPay in accordance with applicable payment terms and approval procedures.',
    operationalDetails: [
      'Electronic approval transmission to AverPay platform',
      'Issuance of member disbursement notification',
      'Final transaction recording and record archival',
    ],
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is Averon Workforce Inc.?',
    answer:
      'Averon Workforce Inc. is a professional workforce services and online freelance recruitment company. We connect qualified independent professionals with structured project opportunities through organized recruitment, workforce coordination, and comprehensive project management.',
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'What does the company do?',
    answer:
      'Averon Workforce Inc. specializes in sourcing project opportunities, recruiting skilled freelance talent, coordinating task assignments, supervising project activities, and maintaining an organized, professional environment for its members. The company oversees the entire project lifecycle from initial intake to final review.',
  },
  {
    id: 'faq-3',
    category: 'Recruitment',
    question: 'How does freelance recruitment work?',
    answer:
      'Prospective members submit an online application detailing their professional background, relevant experience, and primary disciplines. Applications are reviewed by our recruitment coordinators (contacted via recruitment.averonworkforce@mail.com). Candidates meeting our operational standards receive administrative approval and are welcomed into our talent network.',
  },
  {
    id: 'faq-4',
    category: 'Projects',
    question: 'How are projects obtained by Averon?',
    answer:
      'Averon engages directly with commercial enterprises and project partners to source structured operational, technical, research, and creative assignments. Each project is carefully evaluated for feasibility, deliverable clarity, and alignment with our workforce capabilities.',
  },
  {
    id: 'faq-5',
    category: 'Projects',
    question: 'How are members assigned to projects?',
    answer:
      'Project assignments are made based on member availability, verified skill sets, past performance, and specific project requirements. Eligible members receive a formal briefing document containing clear milestones, deliverables, and guidelines before starting work.',
  },
  {
    id: 'faq-6',
    category: 'Projects',
    question: 'Is project availability guaranteed?',
    answer:
      'No. Averon Workforce Inc. does not guarantee employment, fixed project volumes, or continuous earnings. Projects are distributed based on active client demand, project suitability, and member qualifications.',
  },
  {
    id: 'faq-7',
    category: 'Projects',
    question: 'How are projects reviewed and approved?',
    answer:
      'Every deliverable is reviewed by designated project supervisors against the specific criteria established in the project assignment brief. If revisions are required, clear feedback is provided. Once all quality benchmarks are fulfilled, a formal completion sign-off is issued.',
  },
  {
    id: 'faq-8',
    category: 'AverPay & Payments',
    question: 'How do members receive payments?',
    answer:
      'Approved project payments are coordinated directly through AverPay, the official payment platform of Averon Workforce Inc. Following project completion sign-off, authorization is dispatched to AverPay, which coordinates payment disbursement and provides member payment notifications.',
  },
  {
    id: 'faq-9',
    category: 'AverPay & Payments',
    question: 'What is AverPay and what is its relationship with Averon Workforce Inc.?',
    answer:
      'AverPay is the official payment platform created and operated exclusively for freelancers working with Averon Workforce Inc. While Averon Workforce Inc. manages corporate communications, recruitment, project assignments, quality reviews, and administration, AverPay serves as our integrated payment system handling member disbursement records and settlement notifications for approved contractors.',
  },
  {
    id: 'faq-10',
    category: 'Recruitment',
    question: 'How do I apply to join the Averon workforce?',
    answer:
      'You can apply directly through the "Join Our Workforce" page on this official website. Complete the application form with your professional background and relevant experience. Our recruitment administration will assess your profile and reach out regarding your application status.',
  },
  {
    id: 'faq-11',
    category: 'Administration',
    question: 'How do I contact the administration?',
    answer:
      'For general, corporate, and support inquiries, you can reach our official administration team at info.averonworkforce.inc@gmail.com, or through our Contact page. For existing members experiencing AverPay account inquiries, assistance is also available through the same official channel.',
  },
];

export const LEGAL_CONTENT = {
  privacyPolicy: {
    lastUpdated: 'November 2026',
    sections: [
      {
        title: '1. Information We Collect',
        content:
          'Averon Workforce Inc. collects information provided during application and communication. This includes your full name, email address, country of residence, professional background, curriculum vitae details, and correspondence records. We collect only information reasonably necessary for evaluating candidate suitability and maintaining administrative records.',
      },
      {
        title: '2. Purpose of Data Processing',
        content:
          'Information collected is processed solely for freelance recruitment, profile verification, project assignment coordination, administrative record-keeping, and communication regarding workforce activities. We do not sell, rent, or commercialize your personal information to third parties.',
      },
      {
        title: '3. Data Sharing & Security',
        content:
          'Application details are transmitted securely to our designated recruitment administrative personnel via recruitment.averonworkforce@mail.com and corporate administration. For approved members, necessary identification data is shared with AverPay solely for payment verification and account administration purposes. We employ technical and administrative safeguards to protect your data.',
      },
      {
        title: '4. Data Retention & Your Rights',
        content:
          'We retain applicant records for as long as necessary to fulfill evaluation and compliance obligations. You have the right to request access to, correction of, or deletion of your personal data by contacting our official administrative office at info.averonworkforce.inc@gmail.com.',
      },
    ],
  },
  termsConditions: {
    lastUpdated: 'November 2026',
    sections: [
      {
        title: '1. Nature of the Service',
        content:
          'Averon Workforce Inc. provides workforce services, online freelance recruitment, and project coordination. Submission of an application or acceptance into the talent network does not constitute an employer-employee relationship, employment contract, or a guarantee of assignments.',
      },
      {
        title: '2. Independent Contractor Status',
        content:
          'All approved members operate as independent freelance contractors. Members are solely responsible for compliance with their local tax obligations, social security contributions, insurance, and statutory requirements applicable in their country of residence.',
      },
      {
        title: '3. Intellectual Property & Confidentiality',
        content:
          'Project briefs, client data, technical specifications, and proprietary methods provided during assignments remain strictly confidential. All deliverables produced under project assignments are subject to work-for-hire provisions and full intellectual property assignment to Averon Workforce Inc. or its designated clients.',
      },
      {
        title: '4. AverPay Platform Integration',
        content:
          'Disbursements for verified completed milestones are administered exclusively through AverPay, Averon Workforce Inc.\'s dedicated contractor payment platform. Members agree to comply with AverPay verification protocols. Averon Workforce Inc. reserves the right to withhold payment authorization pending resolution of disputed or non-compliant project deliverables.',
      },
    ],
  },
  recruitmentDisclaimer: {
    title: 'Recruitment & Application Disclaimer',
    text:
      'Averon Workforce Inc. is an equal-opportunity workforce services coordinator. Application submission is entirely voluntary. Acceptance into the Averon freelance network is contingent upon administrative profile review and verification. Please report any unauthorized correspondence or suspicious recruitment contact immediately to recruitment.averonworkforce@mail.com.',
  },
  cookiePolicy: {
    title: 'Cookie & Tracking Notice',
    text:
      'This website uses essential session cookies and technical storage necessary for secure site navigation, form state retention, and accessibility preferences. We do not deploy third-party advertising tracking cookies or intrusive behavioral telemetry.',
  },
};
