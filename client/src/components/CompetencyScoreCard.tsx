import { Card } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

interface CompetencyScoreCardProps {
  score: number;
}

export default function CompetencyScoreCard({ score }: CompetencyScoreCardProps) {
  return (
    <Card className="p-12 rounded-2xl text-center bg-gradient-to-br from-card to-card/50">
      <div className="flex items-center justify-center gap-2 mb-4">
        <TrendingUp className="h-5 w-5 text-primary" />
        <p className="text-sm uppercase tracking-wide font-medium text-muted-foreground">
          Overall Competency Score
        </p>
      </div>
      <div className="flex items-baseline justify-center gap-2">
        <span className="text-6xl font-bold text-foreground font-mono" data-testid="text-score">
          {score}
        </span>
        <span className="text-3xl text-muted-foreground font-mono">/100</span>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Based on job role alignment and experience
      </p>
    </Card>
  );
}
