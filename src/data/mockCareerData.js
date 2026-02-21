export const mockCareers = [
  {
    id: 'ai-product-manager',
    title: 'AI Product Manager',
    compatibilityScore: 91,
    summary:
      'Leads AI-enabled products by aligning model capabilities with user needs, business goals, and ethical constraints.',
    requiredSkills: ['Product Strategy', 'Data Literacy', 'Prompt Engineering', 'Stakeholder Management', 'Experimentation'],
    skillGaps: [
      { skill: 'Prompt Engineering', current: 58, target: 85 },
      { skill: 'Data Literacy', current: 64, target: 88 },
      { skill: 'Model Evaluation', current: 42, target: 80 }
    ],
    salaryInsights: {
      usMedian: '$152,000',
      topPercentile: '$215,000+',
      entryRange: '$110,000 - $132,000'
    },
    growthOutlook: 'High growth through 2030 due to enterprise AI adoption and model-enabled product expansion.',
    roadmap: [
      'Complete an AI product strategy specialization.',
      'Build two portfolio case studies using LLM-based workflows.',
      'Contribute to cross-functional experiments with measurable KPIs.',
      'Prepare for PM + AI system design interviews.'
    ],
    actionSteps: [
      'Ship one user-facing AI feature in the next quarter.',
      'Create an evaluation rubric for model quality and safety.',
      'Join a local AI product community and present one case study.'
    ]
  },
  {
    id: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    compatibilityScore: 87,
    summary:
      'Designs and deploys scalable machine learning systems for prediction, personalization, and automation.',
    requiredSkills: ['Python', 'Model Training', 'MLOps', 'Data Pipelines', 'Cloud Infrastructure'],
    skillGaps: [
      { skill: 'MLOps', current: 45, target: 84 },
      { skill: 'Distributed Training', current: 41, target: 78 },
      { skill: 'Feature Engineering', current: 62, target: 86 }
    ],
    salaryInsights: {
      usMedian: '$168,000',
      topPercentile: '$245,000+',
      entryRange: '$120,000 - $145,000'
    },
    growthOutlook: 'Very strong demand across SaaS, healthcare, fintech, and autonomous systems.',
    roadmap: [
      'Strengthen advanced Python and statistics fundamentals.',
      'Implement an end-to-end ML pipeline project with monitoring.',
      'Learn deployment workflows with Docker and cloud services.',
      'Practice coding + ML system design interview loops.'
    ],
    actionSteps: [
      'Publish two reproducible ML projects on GitHub.',
      'Add model monitoring and drift alerts to a portfolio project.',
      'Earn a cloud ML practitioner certification.'
    ]
  },
  {
    id: 'ux-research-strategist',
    title: 'UX Research Strategist',
    compatibilityScore: 78,
    summary:
      'Leverages mixed-method user research to guide product strategy, journey optimization, and experience decisions.',
    requiredSkills: ['Research Methods', 'Interview Design', 'Quant Analysis', 'Insight Communication', 'Journey Mapping'],
    skillGaps: [
      { skill: 'Quant Analysis', current: 51, target: 77 },
      { skill: 'Stakeholder Storytelling', current: 60, target: 82 },
      { skill: 'Research Ops', current: 47, target: 73 }
    ],
    salaryInsights: {
      usMedian: '$121,000',
      topPercentile: '$165,000+',
      entryRange: '$82,000 - $102,000'
    },
    growthOutlook: 'Stable growth as product teams prioritize evidence-based decision making.',
    roadmap: [
      'Master qualitative and quantitative synthesis workflows.',
      'Build a portfolio of 3 case studies with measurable impact.',
      'Develop advanced facilitation and stakeholder influence skills.',
      'Learn AI-assisted user insight tooling.'
    ],
    actionSteps: [
      'Run one end-to-end discovery project from brief to recommendation.',
      'Create a reusable participant recruiting and research ops kit.',
      'Develop dashboard templates to communicate findings.'
    ]
  }
];

export const careerComparisons = [
  {
    metric: 'Median US Salary',
    'AI Product Manager': '$152K',
    'Machine Learning Engineer': '$168K',
    'UX Research Strategist': '$121K'
  },
  {
    metric: 'Work Style',
    'AI Product Manager': 'Cross-functional leadership',
    'Machine Learning Engineer': 'Engineering + experimentation',
    'UX Research Strategist': 'Research + strategy storytelling'
  },
  {
    metric: 'Growth Outlook',
    'AI Product Manager': 'High',
    'Machine Learning Engineer': 'Very High',
    'UX Research Strategist': 'Moderate-High'
  }
];
