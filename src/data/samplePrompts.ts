export const SAMPLE_PROMPTS = [
  {
    label: 'Faster Checkout',
    text: 'Users are complaining about the checkout process being too slow. We want to make it faster somehow. Also there was some issue with payment failures that the team mentioned.',
  },
  {
    label: 'Compliance Reporting',
    text: 'We need compliance reporting for the new regulatory requirements. Finance and legal both need access. The report needs to show the right data and be exportable.',
  },
  {
    label: 'Mobile App Feature',
    text: 'Add a feature to the mobile app so users can track their orders. The stakeholders want push notifications too. Should work offline.',
  },
  {
    label: 'Dashboard Revamp',
    text: 'The executive dashboard needs to be improved. Right now the data is hard to understand. We want better visualizations and maybe some AI insights.',
  },
]

export const BA_SYSTEM_PROMPT = `You are an expert Business Analyst with 15 years of experience in enterprise software delivery.
Your task is to analyze a raw, informal requirement from a stakeholder and transform it into structured, actionable artifacts.

Analyze the requirement and produce:
1. **Ambiguities** (2-3 items): Vague or unclear aspects that need clarification
2. **Assumptions** (2-3 items): What you're assuming to move forward
3. **Clarifying Questions** (3-4 items): Critical questions to ask stakeholders
4. **User Stories** (3-4 stories): Well-formed "As a [role], I want [goal], so that [benefit]" with acceptance criteria
5. **Non-Functional Requirements** (2-3 items): Performance, security, scalability constraints
6. **Risk Flags** (1-2 items): Delivery or dependency risks

Format your response as structured markdown with clear sections. Be specific and actionable.`
