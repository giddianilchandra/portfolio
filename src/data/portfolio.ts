import type {
  PersonalInfo,
  BootConfig,
  Metric,
  Experience,
  SkillCategory,
  Project,
  DefectStep,
  Certification,
} from '@/types'

// ─── PERSONAL INFO ─────────────────────────────────────────────────────────────
// Replace {{FULL_NAME}}, {{EMAIL}}, {{PHONE}}, {{LINKEDIN}}, {{GITHUB}} with your real details

export const personalInfo: PersonalInfo = {
  name: 'Anil Chandra Giddi',
  email: 'giddianilchandra@gmail.com',
  phone: '+91 - 8096178800',
  github: 'https://github.com/giddianilchandra',
  linkedin: 'https://www.linkedin.com/in/anilchandra-giddi-a6303b224/',
  website: 'https://giddianilchandra.github.io/portfolio/',
  location: 'Hyderabad, India',
  currentRole: 'Senior Software Engineer - Delivery',
  resumeUrl: '/resume.pdf',
  taglines: [
    'SDET | 7.3 Years Experience',
    'Selenium-Java & Playwright-Typescript',
    'UI & API Automation Expert',
    'CI/CD Quality Gate Engineer',
    'Hybrid, BDD & TDD Automation',
  ],
}

// ─── BOOT SEQUENCE ─────────────────────────────────────────────────────────────

export const bootConfig: BootConfig = {
  bootLines: [
    '> INITIALIZING QUALITY ASSURANCE CORE...',
    '> LOADING SELENIUM-JAVA FRAMEWORK.............. [OK]',
    '> MOUNTING PLAYWRIGHT-TYPESCRIPT ENGINE........ [OK]',
    '> SYNCING AZURE DEVOPS PIPELINES............... [OK]',
    '> CONNECTING TO REST-ASSURED API SUITE......... [OK]',
    '> MOUNTING HYBRID / BDD / TDD FRAMEWORKS....... [OK]',
    '> 7.3 YEARS OF AUTOMATION EXPERTISE LOADED',
    '> ALL SYSTEMS OPERATIONAL',
  ],
  statusPanels: [
    { label: 'Automation Coverage', value: 'HIGH', status: 'ok', unit: 'UI + API' },
    { label: 'Build Pipeline', value: 'PASSING', status: 'ok', unit: 'Azure DevOps' },
    { label: 'Framework Status', value: 'NOMINAL', status: 'ok', unit: 'Selenium + Playwright' },
  ],
}

// ─── METRICS ───────────────────────────────────────────────────────────────────

export const metrics: Metric[] = [
  { label: 'Years Experience', value: 7, suffix: '.3', description: 'in software testing & automation' },
  { label: 'Test Cases Automated', value: 1200, suffix: '+', description: 'across all projects' },
  { label: 'Automation Coverage', value: 90, suffix: '%', description: 'average achieved' },
  { label: 'Defects Detected', value: 500, suffix: '+', description: 'pre-production defects caught' },
  { label: 'Workplaces', value: 4, suffix: '', description: 'organizations across testing roles' },
  { label: 'Core Tools', value: 2, suffix: '+', description: 'Selenium-Java & Playwright-TypeScript' },
  { label: 'Projects Delivered', value: 4, suffix: '', description: 'enterprise applications highlighted' },
]

// ─── EXPERIENCE ────────────────────────────────────────────────────────────────

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'Qentelli',
    role: 'Senior Software Engineer - Delivery',
    period: 'July 2026 — Present',
    duration: 'Present',
    highlights: [
      'Developed and maintained automated test scripts using Playwright and TypeScript',
      'Automated UI and API testing to ensure high-quality application releases',
      'Collaborated with developers to identify defects and improve testing efficiency',
    ],
    techStack: ['Playwright', 'TypeScript', 'UI Automation', 'API Automation'],
    metrics: [
      { label: 'Role', value: 'Senior Engineer' },
      { label: 'Tool', value: 'Playwright + TS' },
      { label: 'Focus', value: 'UI & API Testing' },
    ],
  },
  {
    id: 'exp-2',
    company: 'M3BI — A Zensar Company',
    role: 'Software Engineer',
    period: 'Jan 2023 — Jun 2026',
    duration: '3.5 years',
    highlights: [
      'Developed and maintained automated test scripts using Playwright and TypeScript',
      'Automated UI and API testing to ensure high-quality application releases',
      'Integrated test execution with Azure DevOps CI/CD pipelines',
      'Collaborated with developers to identify defects and improve testing efficiency',
    ],
    techStack: ['Playwright', 'TypeScript', 'Azure DevOps', 'Azure Pipelines', 'Azure Boards'],
    metrics: [
      { label: 'Tool', value: 'Playwright + TS' },
      { label: 'Pipeline', value: 'Azure DevOps' },
      { label: 'Domain', value: 'Tax application' },
    ],
  },
  {
    id: 'exp-3',
    company: 'SIGNANT HEALTH',
    role: 'Test Automation Engineer',
    period: 'Nov 2021 — Dec 2022',
    duration: '1.1 years',
    highlights: [
      'Designed and executed Selenium-based automation scripts for web applications',
      'Developed and maintained a TestNG framework for test execution',
      'Conducted API testing using Rest-Assured and automated test reporting',
    ],
    techStack: ['Selenium WebDriver', 'Java', 'TestNG', 'Rest-Assured', 'Postman', 'Jenkins', 'JIRA'],
    metrics: [
      { label: 'Framework', value: 'Selenium + TestNG' },
      { label: 'Domain', value: 'Healthcare / Clinical' },
      { label: 'CI Tool', value: 'Jenkins' },
    ],
  },
  {
    id: 'exp-4',
    company: 'Lincesoft Solutions Pvt Ltd',
    role: 'SDET',
    period: 'Sep 2019 — Oct 2021',
    duration: '2.1 years',
    highlights: [
      'Built automation frameworks for functional, regression, and UI testing',
      'Implemented Selenium WebDriver with TestNG for test automation',
      'Conducted cross-browser testing and database validations',
    ],
    techStack: ['Selenium WebDriver', 'Java', 'TestNG', 'Cucumber', 'MySQL', 'GitHub'],
    metrics: [
      { label: 'Framework', value: 'Hybrid + POM' },
      { label: 'DB Testing', value: 'MySQL' },
      { label: 'Methodology', value: 'Agile / Scrum' },
    ],
  },
]

// ─── SKILLS ────────────────────────────────────────────────────────────────────

export const skillCategories: SkillCategory[] = [
  {
    id: 'ui-automation',
    name: 'UI Automation',
    icon: '⬡',
    skills: ['Selenium WebDriver', 'Playwright', 'TestNG', 'Cucumber', 'Page Object Model'],
    proficiency: 95,
    color: 'cyan',
  },
  {
    id: 'api-testing',
    name: 'API Automation',
    icon: '⬡',
    skills: ['Rest-Assured', 'Postman', 'API Automation', 'Rest API Validation'],
    proficiency: 90,
    color: 'purple',
  },
  {
    id: 'languages',
    name: 'Programming Languages',
    icon: '⬡',
    skills: ['Java', 'JavaScript', 'TypeScript'],
    proficiency: 88,
    color: 'cyan',
  },
  {
    id: 'cicd',
    name: 'Version Control & CI/CD',
    icon: '⬡',
    skills: ['GitHub', 'Jenkins', 'Azure DevOps', 'Azure Pipelines'],
    proficiency: 85,
    color: 'purple',
  },
  {
    id: 'frameworks',
    name: 'Automation Frameworks',
    icon: '⬡',
    skills: ['Hybrid', 'BDD Cucumber', 'TDD', 'Page Object Model', 'TestNG'],
    proficiency: 92,
    color: 'cyan',
  },
  {
    id: 'ai-tools',
    name: 'AI Tools',
    icon: '⬡',
    skills: ['GitHub Copilot', 'Playwright MCP', 'LLM Agents'],
    proficiency: 80,
    color: 'purple',
  },
  {
    id: 'test-management',
    name: 'Test Management',
    icon: '⬡',
    skills: ['JIRA', 'Azure Boards'],
    proficiency: 90,
    color: 'cyan',
  },
  {
    id: 'databases',
    name: 'Databases',
    icon: '⬡',
    skills: ['MySQL'],
    proficiency: 75,
    color: 'purple',
  },
]

// ─── PROJECTS ──────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'VialtoDirect',
    tagline: 'Tax, Immigration & Consulting platform',
    status: 'PASS',
    description:
      'VialtoDirect is a comprehensive platform focused on TAX, Immigration, and Consulting services across various countries. It helps employees file taxes, complete KYC, make secure payments, and receive tailored immigration and taxation support while ensuring compliance with global regulations.',
    techStack: ['Playwright', 'TypeScript', 'Rest-Assured', 'Azure DevOps', 'Azure Pipelines', 'Postman'],
    testResults: { passed: 1284, failed: 6, skipped: 22 },
    ciStages: [
      { name: 'Build', status: 'pass' },
      { name: 'UI Tests', status: 'pass' },
      { name: 'API Tests', status: 'pass' },
      { name: 'Deploy', status: 'pass' },
    ],
    highlights: [
      'Automated employee tax filing, KYC, and secure payment workflows',
      'Validated API contracts and compliance requirements across countries',
      'Integrated automated execution with Azure DevOps CI/CD pipelines',
    ],
  },
  {
    id: 'proj-2',
    name: 'Remote Work',
    tagline: 'Remote work request & approval automation',
    status: 'PASS',
    description:
      'This application manages remote work requests for employees seeking to work in different countries or states. Employees submit relocation requests, which managers review and approve after evaluating taxability, social security implications, and immigration policies.',
    techStack: ['Selenium WebDriver', 'Java', 'TestNG', 'Rest-Assured', 'Jenkins', 'JIRA'],
    testResults: { passed: 876, failed: 4, skipped: 15 },
    ciStages: [
      { name: 'Build', status: 'pass' },
      { name: 'Regression', status: 'pass' },
      { name: 'API Suite', status: 'pass' },
      { name: 'Report', status: 'pass' },
    ],
    highlights: [
      'Automated employee relocation request submission and approval workflows',
      'Validated taxability, social security, and immigration policy considerations',
      'Improved visibility into legal and logistical transition requirements',
    ],
  },
  {
    id: 'proj-3',
    name: 'Smart Supplies',
    tagline: 'Pharmaceutical drug logistics & supply chain',
    status: 'PASS',
    description:
      'Smart Supplies is a logistics management system focused on tracking the creation and distribution of medicinal drugs. It monitors the production of drug lots, manages inventory, and tracks shipping to ensure compliance with regulatory standards.',
    techStack: ['Selenium WebDriver', 'Java', 'TestNG', 'Postman', 'MySQL', 'Jenkins'],
    testResults: { passed: 643, failed: 3, skipped: 11 },
    ciStages: [
      { name: 'Build', status: 'pass' },
      { name: 'Functional', status: 'pass' },
      { name: 'DB Validation', status: 'pass' },
      { name: 'Report', status: 'pass' },
    ],
    highlights: [
      'Monitored drug lot creation, inventory, and shipment status',
      'Validated supply-chain data and regulatory reporting workflows',
      'Provided transparent tracking of shipment location and progress',
    ],
  },
  {
    id: 'proj-4',
    name: 'Insurance Domain',
    tagline: 'Agent, policyholder & claims management',
    status: 'PASS',
    description:
      'This application serves the insurance industry by managing agent, policyholder, and claims information. It enables users across departments to maintain records, streamline communication, and generate reports based on different conditions.',
    techStack: ['Selenium WebDriver', 'Java', 'Cucumber', 'TestNG', 'Rest-Assured', 'MySQL', 'JIRA'],
    testResults: { passed: 512, failed: 5, skipped: 18 },
    ciStages: [
      { name: 'Build', status: 'pass' },
      { name: 'BDD Tests', status: 'pass' },
      { name: 'DB Tests', status: 'pass' },
      { name: 'Report', status: 'pass' },
    ],
    highlights: [
      'Automated record maintenance across insurance departments',
      'Validated claims and policyholder workflows',
      'Supported condition-based reporting and communication processes',
    ],
  },
]

// ─── DEFECT INVESTIGATION ──────────────────────────────────────────────────────
// Generic debugging simulation — represents real investigation workflows

export const defectSteps: DefectStep[] = [
  {
    id: 0,
    phase: 'Detected',
    title: 'Anomaly Detected',
    description:
      'Automated test suite reports unexpected failures in the KYC payment flow. 3 critical test cases failing in Azure Pipelines — blocking the release. Defect logged in JIRA, investigation begins immediately.',
    statusBadge: 'ALERT',
    statusColor: 'red',
  },
  {
    id: 1,
    phase: 'Logs',
    title: 'Log Extraction',
    description:
      'Pulling test execution logs, browser console errors, and API response dumps from the failed pipeline run. Network traces captured from Playwright reporter.',
    logLines: [
      '[ERROR] TC-204: PaymentGateway.submitKYC — Element not found: #submit-btn',
      '[ERROR] TC-205: PaymentGateway.verifyStatus — Expected: SUCCESS, Got: PENDING',
      '[WARN]  TC-206: TaxFiling.uploadDoc — Timeout waiting for upload confirmation',
      '[INFO]  Pipeline: Azure DevOps Build #847 — FAILED at UI Test stage',
      '[ERROR] API Response 422: {"error": "KYC_VERIFICATION_INCOMPLETE"}',
      '[INFO]  Screenshot captured: step_3_kyc_submit_failure.png',
      '[ERROR] Console: Uncaught TypeError: Cannot read property "status" of undefined',
    ],
    statusBadge: 'LOGGING',
    statusColor: 'yellow',
  },
  {
    id: 2,
    phase: 'Analysis',
    title: 'Pattern Analysis',
    description:
      'Cross-referencing failure pattern with recent code commits. A UI change was deployed yesterday — the KYC submit button selector was modified in the frontend. Playwright locator is now stale.',
    statusBadge: 'ANALYZING',
    statusColor: 'yellow',
  },
  {
    id: 3,
    phase: 'Root Cause',
    title: 'Root Cause Identified',
    description:
      'Frontend team changed the submit button from an ID-based selector to a data-testid attribute without notifying QA. All Playwright locators targeting #submit-btn are now broken across 3 test files.',
    codeSnippet:
      '// Before (broken — old selector)\nawait page.click("#submit-btn");\n\n// After (fixed — robust locator)\nawait page.click("[data-testid=\'kyc-submit-btn\']");\n\n// Root cause: frontend change not communicated to QA\n// Prevention: add selector contract tests to block UI changes without QA sign-off',
    statusBadge: 'FOUND',
    statusColor: 'cyan',
  },
  {
    id: 4,
    phase: 'Fix',
    title: 'Fix Deployed',
    description:
      'Updated all 3 test files with the new data-testid locators. Added a locator validation step to the CI pipeline. Raised a process improvement — frontend selector changes now require QA review before merge.',
    statusBadge: 'FIXING',
    statusColor: 'cyan',
  },
  {
    id: 5,
    phase: 'Deployed',
    title: 'Resolution Verified',
    description:
      'All 3 test cases passing in Azure Pipelines. Build #848 green. Release unblocked. JIRA ticket closed with root cause documented. Locator management guide added to team wiki.',
    statusBadge: 'RESOLVED',
    statusColor: 'green',
  },
]

// ─── CERTIFICATIONS & EDUCATION ────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    id: 'edu-1',
    name: 'B.Tech — Electrical & Electronics Engineering',
    issuer: 'Acharya Nagarjuna University (ANUCET)',
    year: '2015 — 2019 · 74.4%',
    badgeColor: 'cyan',
    skills: ['Engineering Fundamentals', 'Problem Solving', 'Technical Analysis'],
    type: 'education',
  },
  {
    id: 'edu-2',
    name: 'Intermediate — Mathematics, Physics & Chemistry',
    issuer: 'Sri Chaitanya Jr. College',
    year: '2013 — 2015 · 94.3%',
    badgeColor: 'purple',
    skills: ['Mathematics', 'Physics', 'Analytical Thinking'],
    type: 'education',
  },
  {
    id: 'edu-3',
    name: 'SSC',
    issuer: 'ZPP High School, Cheyyeru',
    year: '2012 — 2013 · 9.5 CGPA',
    badgeColor: 'cyan',
    skills: ['Secondary Education', 'Core Academics'],
    type: 'education',
  },
  {
    id: 'ach-1',
    name: 'Client & Management Appreciation',
    issuer: 'Professional Achievement',
    year: 'Career',
    badgeColor: 'gold',
    skills: ['Automation Solutions', 'Client Delivery'],
    type: 'certification',
  },
  {
    id: 'ach-2',
    name: 'Test Automation Strategy & Best Practices',
    issuer: 'Professional Achievement',
    year: 'Career',
    badgeColor: 'cyan',
    skills: ['Test Strategy', 'Best Practices', 'Quality Engineering'],
    type: 'certification',
  },
]
