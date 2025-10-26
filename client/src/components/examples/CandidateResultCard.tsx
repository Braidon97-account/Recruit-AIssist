import CandidateResultCard, { type CandidateResult } from '../CandidateResultCard';

const mockResult: CandidateResult = {
  fileName: "john_doe_cv.pdf",
  jobRole: "Senior Business Analyst",
  score: 85,
  jobMatchGrade: "A",
  summary: "The candidate is a senior business analyst with 8+ years of experience in financial services and healthcare domains. They demonstrate strong expertise in requirements gathering, stakeholder management, and process optimization.",
  email: "john.doe@email.com",
  phone: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
  noticePeriod: "2 weeks",
  salary: "$120,000 - $140,000",
  skills: [
    {
      skill: "Agile Scrum",
      background: "A framework for managing product development with iterative sprints, daily standups, and continuous feedback loops.",
      question: "Can you describe your experience working in an Agile environment?",
      modelAnswer: "Should mention ceremonies attended, sprint duration, role in planning, handling of user stories."
    },
    {
      skill: "SQL & Data Analysis",
      background: "Structured Query Language for database querying, combined with analytical skills to extract insights.",
      question: "Walk me through a time when you used SQL to solve a business problem.",
      modelAnswer: "Look for specific examples of joins, aggregations, performance optimization."
    }
  ],
  characterFit: "The candidate appears detail-oriented and analytical, with a systematic approach to problem-solving evident throughout their CV.",
  boldClaims: [
    "Claim: 'Delivered 300% ROI on all projects.' Needs verification on metric calculation.",
    "Claim: 'Reduced processing time by 95%.' Ask for specific metrics and timeframes."
  ],
  cvQuality: {
    spellingMistakes: false,
    employmentGaps: true,
    employmentGapDetails: "6 months in 2021",
    aiLikelihood: "low",
    requiresSponsorship: false
  }
};

export default function CandidateResultCardExample() {
  return (
    <div className="p-8">
      <CandidateResultCard result={mockResult} rank={1} />
    </div>
  );
}
