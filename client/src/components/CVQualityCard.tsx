import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileCheck } from "lucide-react";

export type AILikelihood = "low" | "medium" | "high";

interface CVQualityCardProps {
  spellingMistakes: boolean;
  employmentGaps: boolean;
  employmentGapDetails?: string;
  aiLikelihood: AILikelihood;
  requiresSponsorship: boolean;
}

export default function CVQualityCard({ 
  spellingMistakes, 
  employmentGaps, 
  employmentGapDetails,
  aiLikelihood,
  requiresSponsorship
}: CVQualityCardProps) {
  const getAIColor = (level: AILikelihood) => {
    switch (level) {
      case "low":
        return "bg-green-500";
      case "medium":
        return "bg-amber-500";
      case "high":
        return "bg-red-500";
    }
  };

  const getAILabel = (level: AILikelihood) => {
    switch (level) {
      case "low":
        return "Low - Likely Human";
      case "medium":
        return "Medium - Uncertain";
      case "high":
        return "High - Likely AI";
    }
  };

  return (
    <Card className="p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-6">
        <FileCheck className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">CV Quality & Syntax Breakdown</h3>
      </div>
      
      <div className="space-y-0">
        <div className="flex items-center justify-between py-3 border-b border-border">
          <span className="text-sm font-medium">Spelling Mistakes</span>
          <Badge 
            variant={spellingMistakes ? "destructive" : "secondary"}
            className="rounded-full"
            data-testid="badge-spelling"
          >
            {spellingMistakes ? "Yes" : "No"}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between py-3 border-b border-border">
          <span className="text-sm font-medium">Employment Gaps</span>
          <div className="flex items-center gap-2">
            {employmentGapDetails && (
              <span className="text-xs text-muted-foreground mr-2">{employmentGapDetails}</span>
            )}
            <Badge 
              variant={employmentGaps ? "destructive" : "secondary"}
              className="rounded-full"
              data-testid="badge-gaps"
            >
              {employmentGaps ? "Yes" : "No"}
            </Badge>
          </div>
        </div>
        
        <div className="flex items-center justify-between py-3 border-b border-border">
          <span className="text-sm font-medium">AI-Generated Likelihood</span>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground" data-testid="text-ai-likelihood">
              {getAILabel(aiLikelihood)}
            </span>
            <div className={`h-8 w-8 rounded-full ${getAIColor(aiLikelihood)}`} />
          </div>
        </div>

        <div className="flex items-center justify-between py-3">
          <span className="text-sm font-medium">Requires Sponsorship</span>
          <Badge 
            variant={requiresSponsorship ? "destructive" : "secondary"}
            className="rounded-full"
            data-testid="badge-sponsorship"
          >
            {requiresSponsorship ? "Yes" : "No"}
          </Badge>
        </div>
      </div>
    </Card>
  );
}
