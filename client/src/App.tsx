import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import LoginPage from "@/pages/LoginPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import InputSetup from "@/pages/InputSetup";
import ResultsDashboard from "@/pages/ResultsDashboard";
import AccountManagement from "@/pages/AccountManagement";
import LoadingModal from "@/components/LoadingModal";
import { type CandidateResult, type JobMatchGrade } from "@/components/CandidateResultCard";
import { type SkillRow } from "@/components/SkillsMatrix";

type AppView = "login" | "forgot-password" | "reset-password" | "input" | "results" | "account";

// todo: remove mock functionality
const generateMockResult = (fileName: string, jobRole: string, hasJobSpec: boolean): CandidateResult => {
  // Generate semi-random score between 50-95
  const score = Math.floor(Math.random() * 45) + 50;
  
  // Generate job match grade if job spec is provided
  let jobMatchGrade: JobMatchGrade | undefined = undefined;
  if (hasJobSpec) {
    const grades: JobMatchGrade[] = ["A*", "A", "B", "C", "D", "E", "F"];
    // Higher scores tend to get better grades
    if (score >= 85) {
      jobMatchGrade = grades[Math.floor(Math.random() * 2)]; // A* or A
    } else if (score >= 75) {
      jobMatchGrade = grades[1 + Math.floor(Math.random() * 2)]; // A or B
    } else if (score >= 65) {
      jobMatchGrade = grades[2 + Math.floor(Math.random() * 2)]; // B or C
    } else if (score >= 55) {
      jobMatchGrade = grades[3 + Math.floor(Math.random() * 2)]; // C or D
    } else {
      jobMatchGrade = grades[4 + Math.floor(Math.random() * 3)]; // D, E, or F
    }
  }
  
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
    }
  ];

  const summaries = [
    "The candidate is a senior professional with extensive experience in their field. They demonstrate strong expertise in requirements gathering, stakeholder management, and process optimization. Their background includes leading cross-functional teams and delivering complex enterprise projects with proven ROI outcomes.",
    "This candidate shows solid mid-level experience with a focus on technical execution. They have good analytical skills and have worked on multiple successful projects. Some leadership experience is evident, though they may benefit from more senior stakeholder exposure.",
    "An early-career professional with promising potential. The candidate has foundational skills and shows enthusiasm for learning. They would be well-suited for junior to mid-level positions with growth opportunities."
  ];

  const boldClaimsOptions = [
    [
      "Claim: 'Delivered 300% ROI on all projects.' Needs verification on metric calculation methodology and baseline comparisons.",
      "Claim: 'Reduced processing time by 95% through process optimization.' Ask for specific metrics, timeframes, and validation."
    ],
    [
      "Claim: 'Single-handedly transformed the entire department.' Requires clarification on team involvement and scope.",
      "Claim: 'Led 50+ projects simultaneously.' Need to understand definition of 'led' and project complexity."
    ],
    [
      "Claim: 'Achieved 500% efficiency improvement.' Metric requires detailed breakdown and validation methodology."
    ]
  ];

  const scoreIndex = score >= 80 ? 0 : score >= 65 ? 1 : 2;

  // Generate mock contact details (some candidates may not have all fields)
  const hasEmail = Math.random() > 0.1; // 90% have email
  const hasPhone = Math.random() > 0.2; // 80% have phone
  const hasNoticePeriod = Math.random() > 0.3; // 70% have notice period
  const hasSalary = Math.random() > 0.4; // 60% have salary

  const emails = ["candidate@email.com", "professional@mail.com", "contact@example.com"];
  const phones = ["+1 (555) 123-4567", "+1 (555) 987-6543", "+1 (555) 456-7890"];
  const noticePeriods = ["Immediate", "1 week", "2 weeks", "4 weeks", "3 months"];
  const salaries = ["$80,000 - $100,000", "$100,000 - $120,000", "$120,000 - $140,000", "$70,000 - $90,000"];

  return {
    fileName,
    jobRole,
    score,
    jobMatchGrade,
    summary: summaries[scoreIndex],
    email: hasEmail ? emails[Math.floor(Math.random() * emails.length)] : undefined,
    phone: hasPhone ? (Math.random() > 0.5 ? [phones[0]] : [phones[0], phones[1]]) : undefined,
    noticePeriod: hasNoticePeriod ? noticePeriods[Math.floor(Math.random() * noticePeriods.length)] : undefined,
    salary: hasSalary ? salaries[Math.floor(Math.random() * salaries.length)] : undefined,
    skills: mockSkills,
    boldClaims: boldClaimsOptions[scoreIndex],
    cvQuality: {
      spellingMistakes: score < 70,
      employmentGaps: score < 80,
      employmentGapDetails: score < 80 ? "6-8 months gap identified" : undefined,
      aiLikelihood: score >= 80 ? "low" : score >= 65 ? "medium" : "high",
      requiresSponsorship: Math.random() > 0.7 // 30% require sponsorship
    }
  };
};

function App() {
  const [currentView, setCurrentView] = useState<AppView>("login");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<CandidateResult[]>([]);
  const [hasJobSpec, setHasJobSpec] = useState(false);

  const handleLogin = () => {
    console.log("User logged in");
    setCurrentView("input");
  };

  const handleForgotPassword = () => {
    console.log("Navigating to forgot password");
    setCurrentView("forgot-password");
  };

  const handleBackToLogin = () => {
    console.log("Navigating back to login");
    setCurrentView("login");
  };

  const handleResetComplete = () => {
    console.log("Password reset complete, redirecting to login");
    setCurrentView("login");
  };

  const handleLogout = () => {
    console.log("User logged out");
    setResults([]);
    setHasJobSpec(false);
    setCurrentView("login");
  };

  const handleAccountManagement = () => {
    console.log("Navigating to account management");
    setCurrentView("account");
  };

  const handleRunReview = (files: File[], jobRole: string, jobSpec: File | null) => {
    console.log("Running AI review for:", { fileCount: files.length, jobRole, hasJobSpec: !!jobSpec });
    setIsLoading(true);
    setHasJobSpec(!!jobSpec);
    
    // Simulate API call and generate mock results
    setTimeout(() => {
      const mockResults = files.map(file => generateMockResult(file.name, jobRole, !!jobSpec));
      setResults(mockResults);
      setIsLoading(false);
      setCurrentView("results");
    }, 2500);
  };

  const handleStartNew = () => {
    console.log("Starting new review");
    setResults([]);
    setHasJobSpec(false);
    setCurrentView("input");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {currentView === "login" ? (
          <LoginPage onLogin={handleLogin} onForgotPassword={handleForgotPassword} />
        ) : currentView === "forgot-password" ? (
          <ForgotPasswordPage onBackToLogin={handleBackToLogin} />
        ) : currentView === "reset-password" ? (
          <ResetPasswordPage onResetComplete={handleResetComplete} />
        ) : (
          <div className="min-h-screen bg-background flex flex-col">
            <Header onLogout={handleLogout} onAccountManagement={handleAccountManagement} />
            <main className="flex-1">
              {currentView === "input" && (
                <InputSetup onRunReview={handleRunReview} />
              )}
              {currentView === "results" && (
                <ResultsDashboard 
                  results={results} 
                  hasJobSpec={hasJobSpec} 
                  onStartNew={handleStartNew}
                />
              )}
              {currentView === "account" && (
                <AccountManagement />
              )}
            </main>
          </div>
        )}
        <LoadingModal isOpen={isLoading} />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
