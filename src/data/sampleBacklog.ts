import type { BacklogItem } from '../types/po'

export const SAMPLE_BACKLOG: BacklogItem[] = [
  {
    id: 'bl-001',
    title: 'Single Sign-On (SSO) Integration',
    description: 'Integrate with corporate identity provider for seamless authentication across all modules.',
    estimatedPoints: 13,
    tags: ['security', 'authentication', 'enterprise'],
  },
  {
    id: 'bl-002',
    title: 'Real-time Dashboard Refresh',
    description: 'Push live data updates to executive dashboard without manual refresh.',
    estimatedPoints: 8,
    tags: ['ux', 'performance', 'real-time'],
  },
  {
    id: 'bl-003',
    title: 'Bulk User Import via CSV',
    description: 'Allow admins to onboard multiple users at once through a CSV upload with validation.',
    estimatedPoints: 5,
    tags: ['admin', 'onboarding'],
  },
  {
    id: 'bl-004',
    title: 'GDPR Data Deletion Workflow',
    description: 'Implement right-to-erasure process for EU user data with audit trail and legal hold.',
    estimatedPoints: 13,
    tags: ['compliance', 'gdpr', 'legal'],
  },
  {
    id: 'bl-005',
    title: 'Mobile Push Notifications',
    description: 'Send targeted push notifications to mobile users for key workflow events.',
    estimatedPoints: 8,
    tags: ['mobile', 'engagement'],
  },
  {
    id: 'bl-006',
    title: 'Advanced Search with Filters',
    description: 'Full-text search with dynamic filters, saved searches, and export capability.',
    estimatedPoints: 8,
    tags: ['search', 'ux', 'productivity'],
  },
  {
    id: 'bl-007',
    title: 'API Rate Limiting',
    description: 'Protect public API endpoints with configurable rate limiting per client/tier.',
    estimatedPoints: 5,
    tags: ['api', 'security', 'infrastructure'],
  },
  {
    id: 'bl-008',
    title: 'Dark Mode Theme',
    description: 'Add dark mode support across the web application with user preference persistence.',
    estimatedPoints: 3,
    tags: ['ui', 'ux', 'accessibility'],
  },
  {
    id: 'bl-009',
    title: 'Automated Compliance Report',
    description: 'Weekly automated PDF report for compliance officer covering all regulated transactions.',
    estimatedPoints: 8,
    tags: ['compliance', 'reporting', 'automation'],
  },
  {
    id: 'bl-010',
    title: 'Two-Factor Authentication',
    description: 'Add TOTP-based 2FA option for user accounts, required for admin-level roles.',
    estimatedPoints: 5,
    tags: ['security', 'authentication'],
  },
]

export const PO_SYSTEM_PROMPT = `You are an expert Product Owner and agile coach with deep experience in enterprise software delivery.

You will receive a product backlog. Your task is to:
1. Prioritize each item using MoSCoW (Must Have / Should Have / Could Have / Won't Have This Sprint)
2. Provide a brief rationale for each prioritization decision (1 sentence)
3. Create a 2-week sprint plan with a team capacity of 40 story points

Consider:
- Business value and strategic alignment
- Technical dependencies and risk
- Security and compliance items get elevated priority
- Quick wins (low effort, high value) should be in Must Have when reasonable
- Large items (>10 points) that aren't critical can be deferred

Output as JSON with this structure:
{
  "prioritizedItems": [
    { "id": "bl-xxx", "priority": "must|should|could|wont", "rationale": "..." }
  ],
  "sprintPlan": {
    "sprintGoal": "...",
    "capacity": 40,
    "selectedItemIds": ["bl-xxx", ...],
    "keyRisks": ["...", "..."]
  }
}`
