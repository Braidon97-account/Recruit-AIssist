import SkillsMatrix, { type SkillRow } from '../SkillsMatrix';

const mockSkills: SkillRow[] = [
  {
    skill: "Agile Scrum",
    background: "A framework for managing product development with iterative sprints, daily standups, and continuous feedback loops.",
    question: "Can you describe your experience working in an Agile environment and how you handled sprint planning?",
    modelAnswer: "Should mention ceremonies attended, sprint duration, role in planning, handling of user stories, and experience with backlog refinement."
  },
  {
    skill: "SQL & Data Analysis",
    background: "Structured Query Language for database querying, combined with analytical skills to extract insights from complex datasets.",
    question: "Walk me through a time when you used SQL to solve a business problem.",
    modelAnswer: "Look for specific examples of joins, aggregations, performance optimization, and how the analysis drove business decisions."
  },
  {
    skill: "Stakeholder Management",
    background: "The ability to identify, engage, and manage relationships with project stakeholders across different organizational levels.",
    question: "How do you handle conflicting requirements from multiple stakeholders?",
    modelAnswer: "Should discuss prioritization frameworks, communication strategies, documentation of trade-offs, and escalation processes."
  },
  {
    skill: "Requirements Elicitation",
    background: "Techniques for gathering, documenting, and validating business and technical requirements through interviews, workshops, and analysis.",
    question: "What methods do you use to gather requirements from non-technical stakeholders?",
    modelAnswer: "Expect mention of interviews, workshops, user stories, use cases, prototyping, and validation techniques."
  }
];

export default function SkillsMatrixExample() {
  return <SkillsMatrix skills={mockSkills} />;
}
