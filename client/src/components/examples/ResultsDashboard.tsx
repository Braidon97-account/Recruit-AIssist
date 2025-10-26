import ResultsDashboard from '../../pages/ResultsDashboard';
import { type CandidateResult } from '../CandidateResultCard';
import { type SkillRow } from '../SkillsMatrix';

const mockSkills: SkillRow[] = [
  {
    skill: "Agile Scrum",
    background: "A framework for managing product development with iterative sprints, daily standups, and continuous feedback loops.",
    question: "Can you describe your experience working in an Agile environment?",
    modelAnswer: "Should mention ceremonies attended, sprint duration, role in planning."
  },
  {
    skill: "SQL & Data Analysis",
    background: "Structured Query Language for database querying.",
    question: "Walk me through a time when you used SQL to solve a business problem.",
    modelAnswer: "Look for specific examples of joins and aggregations."
  }
];

const mockResults: CandidateResult[] = [
  {
    fileName: "sarah_johnson_cv.pdf",
    jobRole: "Senior Business Analyst",
    score: 92,
    jobMatchGrade: "A*",
    summary: "Exceptional senior business analyst with 10+ years of experience in enterprise software and digital transformation. Proven track record of leading complex projects and delivering measurable business value.",
    email: "sarah.johnson@email.com",
    phone: ["+1 (555) 234-5678"],
    noticePeriod: "4 weeks",
    salary: "$130,000 - $150,000",
    skills: mockSkills,
    boldClaims: ["Claim: 'Led digital transformation saving $5M annually.' Verify project scope and actual savings."],
    cvQuality: { spellingMistakes: false, employmentGaps: false, aiLikelihood: "low", requiresSponsorship: false }
  },
  {
    fileName: "michael_chen_cv.pdf",
    jobRole: "Senior Business Analyst",
    score: 78,
    jobMatchGrade: "B",
    summary: "Mid-level business analyst with 5 years of experience primarily in healthcare. Good technical skills but limited experience in leadership roles.",
    email: "m.chen@example.com",
    phone: ["+1 (555) 345-6789", "+1 (555) 111-2222"],
    noticePeriod: "2 weeks",
    skills: mockSkills,
    boldClaims: ["Claim: 'Single-handedly redesigned entire analytics platform.' Needs clarification on team involvement."],
    cvQuality: { spellingMistakes: false, employmentGaps: true, employmentGapDetails: "8 months in 2022", aiLikelihood: "medium", requiresSponsorship: true }
  },
  {
    fileName: "emily_rodriguez_cv.pdf",
    jobRole: "Senior Business Analyst",
    score: 65,
    jobMatchGrade: "D",
    summary: "Junior business analyst with 3 years of experience. Shows potential but lacks the depth required for senior role. Strong academic background.",
    email: "emily.r@mail.com",
    noticePeriod: "Immediate",
    salary: "$70,000 - $85,000",
    skills: mockSkills,
    boldClaims: ["Claim: '500% improvement in efficiency.' Metric seems exaggerated, requires validation."],
    cvQuality: { spellingMistakes: true, employmentGaps: false, aiLikelihood: "high", requiresSponsorship: false }
  }
];

export default function ResultsDashboardExample() {
  return <ResultsDashboard results={mockResults} hasJobSpec={true} onStartNew={() => console.log('Starting new review')} />;
}
