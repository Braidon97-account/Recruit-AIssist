import { Button } from "@/components/ui/button";
import CandidateResultCard, { type CandidateResult } from "@/components/CandidateResultCard";
import { CheckCircle2 } from "lucide-react";

interface ResultsDashboardProps {
  results: CandidateResult[];
  hasJobSpec: boolean;
  onStartNew: () => void;
}

export default function ResultsDashboard({ results, hasJobSpec, onStartNew }: ResultsDashboardProps) {
  // Sort results by score (highest first)
  const sortedResults = [...results].sort((a, b) => b.score - a.score);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Workflow Steps */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="flex items-center gap-2 opacity-50">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <span className="font-medium">1. Upload & Setup</span>
        </div>
        <div className="h-px w-16 bg-border" />
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <span className="font-medium">2. Review Results</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold mb-2">
          Analysis Complete
        </h2>
        <p className="text-lg text-muted-foreground">
          {sortedResults.length} {sortedResults.length === 1 ? 'candidate' : 'candidates'} analyzed and ranked by competency score
          {hasJobSpec && ' with job specification matching'}
        </p>
      </div>

      {/* Results Cards */}
      <div className="space-y-6 mb-12">
        {sortedResults.map((result, index) => (
          <CandidateResultCard
            key={`${result.fileName}-${index}`}
            result={result}
            rank={index + 1}
          />
        ))}
      </div>

      {/* Action Button */}
      <div className="flex justify-center">
        <Button
          onClick={onStartNew}
          variant="outline"
          className="h-12 min-w-64"
          data-testid="button-start-new"
        >
          Start New Review
        </Button>
      </div>
    </div>
  );
}
