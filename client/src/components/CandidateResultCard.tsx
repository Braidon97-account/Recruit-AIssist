import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, FileText, Mail, Phone, Calendar, DollarSign, Target } from "lucide-react";
import SkillsMatrix, { type SkillRow } from "@/components/SkillsMatrix";
import BoldClaimsCard from "@/components/BoldClaimsCard";
import CVQualityCard, { type AILikelihood } from "@/components/CVQualityCard";

export type JobMatchGrade = "A*" | "A" | "B" | "C" | "D" | "E" | "F";

export interface CandidateResult {
  fileName: string;
  jobRole: string;
  score: number;
  jobMatchGrade?: JobMatchGrade;
  summary: string;
  email?: string;
  phone?: string[];
  noticePeriod?: string;
  salary?: string;
  skills: SkillRow[];
  boldClaims: string[];
  cvQuality: {
    spellingMistakes: boolean;
    employmentGaps: boolean;
    employmentGapDetails?: string;
    aiLikelihood: AILikelihood;
    requiresSponsorship: boolean;
  };
}

interface CandidateResultCardProps {
  result: CandidateResult;
  rank: number;
}

export default function CandidateResultCard({ result, rank }: CandidateResultCardProps) {
  const [isExpanded, setIsExpanded] = useState(rank === 1);

  const getAIBadgeVariant = (level: AILikelihood) => {
    switch (level) {
      case "low":
        return "secondary";
      case "medium":
        return "default";
      case "high":
        return "destructive";
    }
  };

  const getAIBadgeText = (level: AILikelihood) => {
    switch (level) {
      case "low":
        return "Low AI Risk";
      case "medium":
        return "Medium AI Risk";
      case "high":
        return "High AI Risk";
    }
  };

  const getJobMatchColor = (grade: JobMatchGrade) => {
    switch (grade) {
      case "A*":
      case "A":
        return "text-green-600 dark:text-green-400";
      case "B":
        return "text-blue-600 dark:text-blue-400";
      case "C":
        return "text-amber-600 dark:text-amber-400";
      case "D":
      case "E":
      case "F":
        return "text-red-600 dark:text-red-400";
    }
  };

  return (
    <Card className="rounded-xl overflow-hidden">
      {/* Header - Always Visible */}
      <div
        className="p-6 cursor-pointer hover-elevate active-elevate-2"
        onClick={() => setIsExpanded(!isExpanded)}
        data-testid={`candidate-card-${rank}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Badge variant="secondary" className="rounded-full">
                #{rank}
              </Badge>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold" data-testid={`text-filename-${rank}`}>
                  {result.fileName}
                </h3>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Target Role: {result.jobRole}
            </p>
            
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {result.cvQuality.spellingMistakes && (
                <Badge variant="destructive" className="text-xs">
                  Spelling Errors
                </Badge>
              )}
              <Badge variant={getAIBadgeVariant(result.cvQuality.aiLikelihood)} className="text-xs">
                {getAIBadgeText(result.cvQuality.aiLikelihood)}
              </Badge>
              {result.cvQuality.requiresSponsorship && (
                <Badge variant="destructive" className="text-xs">
                  Requires Sponsorship
                </Badge>
              )}
            </div>

            {/* Scores */}
            <div className="flex items-center gap-8">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground font-mono" data-testid={`text-score-${rank}`}>
                  {result.score}
                </span>
                <span className="text-lg text-muted-foreground font-mono">/100</span>
                <span className="text-sm text-muted-foreground">Competency</span>
              </div>

              {result.jobMatchGrade && (
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-muted-foreground" />
                  <div className="flex items-baseline gap-2">
                    <span className={`text-3xl font-bold font-mono ${getJobMatchColor(result.jobMatchGrade)}`} data-testid={`text-job-match-${rank}`}>
                      {result.jobMatchGrade}
                    </span>
                    <span className="text-sm text-muted-foreground">Job Match</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="flex-shrink-0">
            {isExpanded ? (
              <ChevronUp className="h-6 w-6 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-6 w-6 text-muted-foreground" />
            )}
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-6 pb-6 space-y-8 border-t border-border pt-6">
          {/* Summary with Contact Details */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Candidate Summary</h4>
            <p className="text-base leading-relaxed text-foreground mb-4">
              {result.summary}
            </p>
            
            {/* Contact Information Grid */}
            {(result.email || result.phone || result.noticePeriod || result.salary) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 p-4 bg-muted/30 rounded-lg">
                {result.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm" data-testid="text-email">{result.email}</span>
                  </div>
                )}
                {result.phone && result.phone.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm" data-testid="text-phone">{result.phone.join(', ')}</span>
                  </div>
                )}
                {result.noticePeriod && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm" data-testid="text-notice">Notice: {result.noticePeriod}</span>
                  </div>
                )}
                {result.salary && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm" data-testid="text-salary">{result.salary}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Skills Matrix */}
          <div>
            <SkillsMatrix skills={result.skills} />
          </div>

          {/* Bold Claims */}
          <div>
            <BoldClaimsCard claims={result.boldClaims} />
          </div>

          {/* CV Quality */}
          <div>
            <CVQualityCard {...result.cvQuality} />
          </div>
        </div>
      )}
    </Card>
  );
}
